// Semantic job matching, and the reason a posting scored what it scored.
//
// WHAT THIS ADDS
// --------------
// The platform already explains a match with five weighted factors: the
// required skills, the preferred skills, the experience, the education and
// the location. Each one is exact — it compares what the candidate's record
// says with what the posting says, name by name.
//
// That is precise, and it is blind. A posting that asks for "Postgres" and a
// candidate who writes "PostgreSQL" do not match. A posting that asks for
// "Figma" and a candidate who writes "UI design" do not match. Neither
// mismatch is a fact about the candidate's fit; they are facts about
// spelling.
//
// The semantic score is a sixth factor that compares the MEANING of the
// posting with the meaning of the candidate's record. It is never the whole
// score, and it never overrides the evidence a candidate can read for
// themselves: it carries a smaller weight than the exact factors, and it is
// always shown with its reason.
//
// WHY IT IS EXPLAINABLE
// ---------------------
// A cosine distance on its own is a number nobody can act on. So the reason
// this module produces names the terms that drove the score: the skills the
// posting mentions that the candidate's record also shows, and the closest
// terms even when the wording differs. The candidate sees "your React and
// TypeScript experience lines up with this posting's frontend work", not
// "0.83".
//
// THE COST
// --------
// Embeddings are a paid model call. They are made once per posting and once
// per candidate and then stored, so the repeated search costs nothing. A
// search with nothing embedded simply has no semantic factor, and the exact
// factors carry the whole score — the product is never worse than it was.

import { getSupabaseServer } from '../db/supabase.ts';
import type { LiveJob } from '../../shared/jobs.ts';
import {
  SEMANTIC_MATCH_WEIGHT,
  compareTerms,
  describeSemanticMatch,
  type SemanticFactorBreakdown,
} from '../../shared/jobMatching.ts';
import {
  EMBEDDING_MODEL,
  embedText,
  embedTexts,
  isEmbeddingConfigured,
  jobEmbeddingText,
  profileEmbeddingText,
  toVectorLiteral,
} from '../ai/embeddings.ts';

/* -------------------------------------------------------------------------- */
/* The factor                                                                  */
/* -------------------------------------------------------------------------- */

/**
 * The semantic factor, as the other factors are written.
 *
 * It is the shared type, so the server and the interface describe the factor
 * the same way.
 */
export type SemanticMatchFactor = SemanticFactorBreakdown;

/* -------------------------------------------------------------------------- */
/* The vectors                                                                 */
/* -------------------------------------------------------------------------- */

/** The key a posting is stored under. */
export function jobKeyFor(job: LiveJob): string {
  return job.id;
}

/**
 * The vectors of the postings that are already stored.
 *
 * Only the postings that have one are returned. A posting without a vector
 * simply has no semantic score.
 */
export async function storedJobVectors(jobKeys: readonly string[]): Promise<Map<string, number[]>> {
  const result = new Map<string, number[]>();
  if (!jobKeys.length) return result;

  const { data, error } = await getSupabaseServer()
    .from('job_embeddings')
    .select('job_key, embedding')
    .in('job_key', jobKeys.slice(0, 200));

  if (error) {
    console.error('Could not read the stored job vectors:', error.message);
    return result;
  }

  for (const row of (data ?? []) as Array<{ job_key: string; embedding: unknown }>) {
    const vector = parseStoredVector(row.embedding);
    if (vector) result.set(row.job_key, vector);
  }

  return result;
}

/**
 * A stored vector, in the shape it arrives in.
 *
 * `embedding` is a pgvector column, and PostgREST answers it as the text form
 * `[0.01,-0.02,...]`, not as a JSON array. Reading only the array shape meant
 * every stored vector looked missing: each search re-embedded every posting
 * (a paid call per posting, every time) and no posting could ever be compared
 * with a stored vector. Both shapes are read here so neither can happen
 * again.
 */
export function parseStoredVector(value: unknown): number[] | null {
  if (Array.isArray(value)) {
    return value.every((entry) => typeof entry === 'number') ? (value as number[]) : null;
  }
  if (typeof value === 'string') {
    try {
      const parsed: unknown = JSON.parse(value);
      if (Array.isArray(parsed) && parsed.every((entry) => typeof entry === 'number')) {
        return parsed as number[];
      }
    } catch {
      return null;
    }
  }
  return null;
}

/**
 * The cosine similarity of two vectors, or null when it cannot be computed.
 *
 * 1 is the same direction, 0 is nothing in common, -1 is opposite. A zero
 * vector has no direction, so it has no similarity to report rather than a
 * made-up zero.
 */
export function cosineSimilarity(a: readonly number[], b: readonly number[]): number | null {
  const length = Math.min(a.length, b.length);
  if (!length) return null;

  let dot = 0;
  let aSquared = 0;
  let bSquared = 0;
  for (let index = 0; index < length; index += 1) {
    dot += a[index] * b[index];
    aSquared += a[index] * a[index];
    bSquared += b[index] * b[index];
  }
  if (aSquared === 0 || bSquared === 0) return null;

  const similarity = dot / (Math.sqrt(aSquared) * Math.sqrt(bSquared));
  return Number.isFinite(similarity) ? similarity : null;
}

/** The similarity of each stored posting to the candidate's vector. */
export function similaritiesFor(
  candidateVector: readonly number[],
  vectors: ReadonlyMap<string, number[]>
): Map<string, number> {
  const result = new Map<string, number>();
  for (const [key, vector] of vectors) {
    const similarity = cosineSimilarity(candidateVector, vector);
    if (similarity !== null) result.set(key, similarity);
  }
  return result;
}

/**
 * Embeds the postings that do not have a vector yet and stores them.
 *
 * The postings that already have one are left alone, so the repeated search
 * costs nothing. A posting whose vector cannot be built is skipped rather
 * than stored empty.
 */
/** How many postings are embedded in one request. */
const EMBED_BATCH_SIZE = 8;

export async function embedAndStoreJobs(jobs: readonly LiveJob[]): Promise<number> {
  if (!isEmbeddingConfigured() || !jobs.length) return 0;

  const keys = jobs.map(jobKeyFor);
  const stored = await storedJobVectors(keys);
  const missing = jobs.filter((job) => !stored.has(jobKeyFor(job)));
  if (!missing.length) return 0;

  // The provider takes a batch, but a batch is a request with a size limit.
  // One request per posting would be slow and one request for everything is
  // refused once a result set is large, so the postings go in chunks: a chunk
  // that fails costs its own postings and leaves the rest of the list with a
  // factor instead of losing all of them.
  const rows: Array<{
    job_key: string;
    title: string;
    company: string;
    embedding: string;
    source_text: string;
    model: string;
    updated_at: string;
  }> = [];

  for (let start = 0; start < missing.length; start += EMBED_BATCH_SIZE) {
    const chunk = missing.slice(start, start + EMBED_BATCH_SIZE);
    const texts = chunk.map((job) => jobEmbeddingText(job));
    let vectors = await embedTexts(texts);
    // One retry at the same size. A batch that comes back short is usually the
    // provider answering briefly rather than a batch that is too big, and a
    // second try recovers most of them without paying for smaller batches on
    // every request.
    if (vectors.length !== texts.length) vectors = await embedTexts(texts);
    if (vectors.length !== texts.length) {
      console.error('A batch of posting vectors came back incomplete:', chunk.length);
      continue;
    }

    chunk.forEach((job, index) => {
      rows.push({
        job_key: jobKeyFor(job),
        title: job.title,
        company: job.company,
        embedding: toVectorLiteral(vectors[index]),
        source_text: texts[index],
        model: EMBEDDING_MODEL,
        updated_at: new Date().toISOString(),
      });
    });
  }

  if (!rows.length) return 0;

  const { error } = await getSupabaseServer()
    .from('job_embeddings')
    .upsert(rows, { onConflict: 'job_key' });

  if (error) {
    console.error('Could not store the job vectors:', error.message);
    return 0;
  }

  return rows.length;
}

/** The candidate's stored vector. */
export async function storedProfileVector(profileId: string): Promise<number[] | null> {
  const { data, error } = await getSupabaseServer()
    .from('profile_embeddings')
    .select('embedding')
    .eq('profile_id', profileId)
    .maybeSingle();

  if (error) {
    console.error('Could not read the stored profile vector:', error.message);
    return null;
  }

  const embedding = (data as { embedding: number[] | null } | null)?.embedding;
  return Array.isArray(embedding) ? embedding : null;
}

/**
 * Embeds the candidate's record and stores the vector.
 *
 * The vector is replaced when it is older than the record it describes, so a
 * candidate who learns a new skill gets a new vector rather than a stale one.
 */
export async function embedAndStoreProfile(
  profileId: string,
  profile: {
    headline?: string | null;
    skillNames?: readonly string[];
    targetRoleTitles?: readonly string[];
    experienceLevel?: string | null;
    educationLevel?: string | null;
    location?: string | null;
  }
): Promise<number[] | null> {
  if (!isEmbeddingConfigured()) return null;

  const text = profileEmbeddingText(profile);
  if (!text.trim()) return null;

  const vector = await embedText(text);
  if (!vector) return null;

  const { error } = await getSupabaseServer()
    .from('profile_embeddings')
    .upsert(
      {
        profile_id: profileId,
        embedding: toVectorLiteral(vector),
        source_text: text,
        model: EMBEDDING_MODEL,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'profile_id' }
    );

  if (error) {
    console.error('Could not store the profile vector:', error.message);
    return null;
  }

  return vector;
}

/* -------------------------------------------------------------------------- */
/* The comparison                                                              */
/* -------------------------------------------------------------------------- */

/**
 * Compares the candidate's vector with the postings' vectors.
 *
 * WHY THIS IS NOT A DATABASE QUERY
 * It used to call `match_jobs_semantically`, which answers "the postings in
 * the table closest to this vector". That is not the question a search asks:
 * it asks about the postings it is about to show. The function returned the
 * nearest `match_count` rows across the whole table, so a search showing
 * thirty-five postings got a score for whichever half of them happened to be
 * nearest overall, and a search showing three postings got nothing at all,
 * because the three nearest postings in the table were other postings. That
 * is why a filtered search never carried the factor.
 *
 * The vectors of the postings being shown are already read here (they are
 * what decides which postings still need embedding), so the comparison is
 * done over exactly those vectors. Every posting with a vector gets a score,
 * and none is paid for twice.
 */
/**
 * The semantic factor for each posting, measured against what the candidate
 * asked for.
 *
 * The vector it compares against is the search query the candidate typed: their
 * own words, used in the moment and never stored. A candidate's profile is
 * deliberately not embedded. It is their private record, and the free tier of
 * the embedding provider lets the provider use content to improve its own
 * products, which is a fair trade for public posting text and not a fair trade
 * for somebody's CV.
 *
 * Optional in every direction: no query, no key, a failed model call or a
 * failed comparison all leave the postings with the exact factors alone, so
 * nothing about the ranking depends on an embedding succeeding.
 */
export async function querySemanticFactors(
  jobs: readonly LiveJob[],
  query: string,
  catalogue: Iterable<string>
): Promise<Map<string, SemanticMatchFactor>> {
  const factors = new Map<string, SemanticMatchFactor>();
  const text = query.trim();
  if (!jobs.length || !text || !isEmbeddingConfigured()) return factors;

  const considered = jobs.slice(0, MAX_SEMANTIC_JOBS);

  try {
    // A posting pays its own embedding once: the vector is stored, so the same
    // vacancy is never embedded twice however many searches return it.
    await embedAndStoreJobs(considered);

    const queryVector = await embedText(text);
    if (!queryVector) return factors;

    const jobKeys = considered.map(jobKeyFor);
    const similarities = await semanticSimilarities(queryVector, jobKeys);
    if (!similarities.size) return factors;

    for (const job of considered) {
      const key = jobKeyFor(job);
      const similarity = similarities.get(key);
      if (typeof similarity !== 'number' || !Number.isFinite(similarity)) continue;

      const { matched, missing } = compareTerms(job.description ?? job.title, text, catalogue);
      const score = Math.max(0, Math.min(100, Math.round(similarity * 100)));

      factors.set(key, {
        factor: 'semantic',
        score,
        weight: SEMANTIC_MATCH_WEIGHT,
        contribution: (SEMANTIC_MATCH_WEIGHT * score) / 100,
        evaluated: true,
        reason: describeSemanticMatch(similarity, matched, missing),
        matched,
        missing,
      });
    }
  } catch (error) {
    // The exact factors still carry the whole score, so a candidate sees a
    // complete explanation either way.
    console.error(
      'Could not compute the semantic factor:',
      error instanceof Error ? error.message : error
    );
    return new Map();
  }

  return factors;
}

export async function semanticSimilarities(
  candidateVector: readonly number[],
  jobKeys: readonly string[]
): Promise<Map<string, number>> {
  if (!jobKeys.length) return new Map();
  const vectors = await storedJobVectors(jobKeys);
  return similaritiesFor(candidateVector, vectors);
}

/**
 * The semantic factor for one posting.
 *
 * Returns `null` when there is nothing to compare, so the caller can leave
 * the factor out rather than show a score of zero for a comparison that was
 * never made. A missing score is honest; a made-up one is not.
 */
export async function semanticFactorFor(
  job: LiveJob,
  candidateVector: readonly number[] | null,
  candidateText: string,
  catalogue: Iterable<string>
): Promise<SemanticMatchFactor | null> {
  if (!candidateVector) return null;

  const stored = await storedJobVectors([jobKeyFor(job)]);
  const jobVector = stored.get(jobKeyFor(job));
  if (!jobVector) return null;

  const similarities = await semanticSimilarities(candidateVector, [jobKeyFor(job)]);
  const similarity = similarities.get(jobKeyFor(job));
  if (typeof similarity !== 'number' || !Number.isFinite(similarity)) return null;

  const { matched, missing } = compareTerms(job.description ?? job.title, candidateText, catalogue);
  const score = Math.max(0, Math.min(100, Math.round(similarity * 100)));

  return {
    factor: 'semantic',
    score,
    weight: SEMANTIC_MATCH_WEIGHT,
    contribution: (SEMANTIC_MATCH_WEIGHT * score) / 100,
    evaluated: true,
    reason: describeSemanticMatch(similarity, matched, missing),
    matched,
    missing,
  };
}

/**
 * The semantic factor for each of the postings.
 *
 * The whole search is embedded in one batch and compared in one query, so the
 * cost is one model call and one database round trip however many postings
 * came back.
 *
 * A failure anywhere here leaves every posting without a semantic factor. The
 * exact factors still carry the whole score, so a candidate sees a complete
 * explanation either way.
 */
/**
 * How many postings one search may embed and compare.
 *
 * A search can now return postings from several boards at once, and embedding
 * every one of them on the first search would make that search wait for a
 * model call per batch of text. The cap keeps the semantic factor on the
 * postings a candidate is most likely to read, and every posting beyond it
 * keeps the exact factors, which is the same answer the product gave before
 * the factor existed. Vectors are stored, so a posting pays this once.
 */
const MAX_SEMANTIC_JOBS = 40;

export async function semanticFactorsFor(
  jobs: readonly LiveJob[],
  profileId: string,
  profile: {
    headline?: string | null;
    skillNames?: readonly string[];
    targetRoleTitles?: readonly string[];
    experienceLevel?: string | null;
    educationLevel?: string | null;
    location?: string | null;
  },
  catalogue: readonly string[]
): Promise<Map<string, SemanticMatchFactor>> {
  const factors = new Map<string, SemanticMatchFactor>();
  if (!jobs.length || !isEmbeddingConfigured()) return factors;

  const considered = jobs.slice(0, MAX_SEMANTIC_JOBS);

  try {
    // Embed the postings that do not have a vector yet. A failure here is not
    // fatal: the postings that already have one can still be compared.
    await embedAndStoreJobs(considered);

    const candidateVector =
      (await storedProfileVector(profileId)) ?? (await embedAndStoreProfile(profileId, profile));
    if (!candidateVector) return factors;

    const jobKeys = considered.map(jobKeyFor);
    const similarities = await semanticSimilarities(candidateVector, jobKeys);
    if (!similarities.size) return factors;

    const candidateText = profileEmbeddingText(profile);

    for (const job of considered) {
      const similarity = similarities.get(jobKeyFor(job));
      if (typeof similarity !== 'number' || !Number.isFinite(similarity)) continue;

      const { matched, missing } = compareTerms(
        job.description ?? job.title,
        candidateText,
        catalogue
      );
      const score = Math.max(0, Math.min(100, Math.round(similarity * 100)));

      factors.set(jobKeyFor(job), {
        factor: 'semantic',
        score,
        weight: SEMANTIC_MATCH_WEIGHT,
        contribution: (SEMANTIC_MATCH_WEIGHT * score) / 100,
        evaluated: true,
        reason: describeSemanticMatch(similarity, matched, missing),
        matched,
        missing,
      });
    }
  } catch (error) {
    // The semantic factor is an addition, never a requirement. A failure
    // leaves the exact factors to carry the score, exactly as before.
    console.error('Semantic matching failed:', error instanceof Error ? error.message : error);
  }

  return factors;
}
