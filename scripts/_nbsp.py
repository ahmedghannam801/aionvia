import io

# 1. The helper.
p = 'shared/aiLanguages.ts'
s = io.open(p, encoding='utf-8').read()
anchor = '''/**
 * The language an answer must be written in.'''
addition = '''/**
 * A number, held together.
 *
 * The browser's own bidirectional algorithm splits a number written as groups
 * of digits at the spaces between them: in Arabic-Indic digits the groups are
 * then laid out in reverse, so +٢٠ ١٠٢ ٧٠٥ ٣٨٧٦ is drawn as +٣٨٧٦ ٧٠٥ ١٠٢ ٢٠
 * even inside an element that declares itself left to right. A non-breaking
 * space is not a plain separator to that algorithm, so the number stays one
 * run and keeps the order it was written in.
 *
 * Used only for display of contact fields: the stored value is untouched, and
 * the PDF draws the same order without it.
 */
export function keepNumberTogether(text: string): string {
  return text.replace(/ /g, '\\u00A0');
}

'''
assert anchor in s
s = s.replace(anchor, addition + anchor, 1)
io.open(p, 'w', encoding='utf-8').write(s)

# 2. The CV paper.
p2 = 'src/components/cv/templates/CvTemplateRenderer.tsx'
t = io.open(p2, encoding='utf-8').read()
t = t.replace(
    "import { hasArabicLetters } from '../../../../shared/aiLanguages';",
    "import { hasArabicLetters, keepNumberTogether } from '../../../../shared/aiLanguages';",
    1,
)
old = """          <span dir={hasArabicLetters(value) ? 'auto' : 'ltr'}>{value}</span>"""
new = """          <span dir={hasArabicLetters(value) ? 'auto' : 'ltr'}>
            {hasArabicLetters(value) ? value : keepNumberTogether(value)}
          </span>"""
assert old in t
t = t.replace(old, new, 1)
io.open(p2, 'w', encoding='utf-8').write(t)

# 3. The profile header.
p3 = 'src/components/views/ProfileView.tsx'
u = io.open(p3, encoding='utf-8').read()
u = u.replace(
    "<span dir=\"ltr\">{profile.email}</span>",
    "<span dir=\"ltr\">{keepNumberTogether(profile.email)}</span>",
    1,
)
u = u.replace(
    "<span dir=\"ltr\">{profile.phone}</span>",
    "<span dir=\"ltr\">{keepNumberTogether(profile.phone)}</span>",
    1,
)
assert 'keepNumberTogether(profile.phone)' in u
# import
import re
m = re.search(r"^import .*from '\.\./\.\./shared/[^']*';$", u, re.M)
assert m, 'no shared import found'
u = u[: m.end()] + "\nimport { keepNumberTogether } from '../../../shared/aiLanguages';" + u[m.end() :]
io.open(p3, 'w', encoding='utf-8').write(u)
print('ok')
