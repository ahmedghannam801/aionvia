/**
 * A count with its Arabic noun.
 *
 * Arabic changes the noun's form with the number: one has its own word, two a
 * dual, three to ten the plural, and eleven and up the accusative singular.
 * "9 مصدرًا" reads wrong to an Arabic reader in a way "9 sources" does not in
 * English, so the number decides the form here rather than every caller.
 *
 * One copy, shared by the public pages and the email templates: the two have
 * drifted apart before, and a count is exactly the kind of line that drifts
 * silently.
 */
export interface ArabicCounts {
  /** "دور واحد" — one, spelled out. */
  one: string;
  /** "دوران" — two. */
  dual: string;
  /** "أدوار" — the plural, used for three to ten. */
  plural: string;
  /** "دورًا" — the accusative singular, used from eleven up. */
  accusative: string;
}

export function arabicCount(count: number, forms: ArabicCounts): string {
  if (count === 1) return forms.one;
  if (count === 2) return forms.dual;
  if (count >= 3 && count <= 10) return `${count} ${forms.plural}`;
  return `${count} ${forms.accusative}`;
}
