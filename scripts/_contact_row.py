import io

p = 'src/lib/pdf/cvPdfRenderer.ts'
s = io.open(p, encoding='utf-8').read()

# --- 1. Replace the single-string contact text with the pieces it is made of.
old_def = """  const contactText = document.headerContact.join(' · ');"""
new_def = """  const contactText = document.headerContact.join(' · ');"""
assert old_def in s

# --- 2. Add the row painter just after the `text` helper.
anchor = """  const text = (
    value: string,
    style: PdfTextStyle,
    x: number,
    top: number,
    width: number,
    align: PdfAlign = 'start',
    gapBefore = 0
  ): number => {"""
assert anchor in s

helper = '''  /**
   * The contact line, drawn field by field.
   *
   * WHY NOT ONE PARAGRAPH
   * The line is an address, a phone number and a link. Joined into one
   * right-to-left paragraph, the phone number's own direction is decided by
   * the paragraph, and a number written as groups of digits — +20 102 705
   * 3876 — comes out with its groups in reverse: the last group first. A
   * wrong phone number on a CV is the worst thing on the page.
   *
   * So each field is drawn in its own direction: a field with no Arabic
   * letter in it is laid out left to right, exactly as the screen lays it out
   * with dir="ltr", and a field in Arabic is laid out in the page's direction.
   * The fields keep their reading order and the page keeps its alignment.
   *
   * When the row does not fit on one line, it falls back to the wrapped
   * paragraph it used to be, because a contact line that runs off the sheet is
   * worse than one whose numbers wrap.
   */
  const contactRow = (
    style: PdfTextStyle,
    x: number,
    top: number,
    width: number,
    align: PdfAlign = 'start',
    gapBefore = 0
  ): number => {
    if (document.headerContact.length === 0) return 0;
    const lineHeightOf = lineHeight(style);
    const pageRtl = document.direction === 'rtl';
    const fields = document.headerContact.map((value) => ({
      value,
      rtl: containsArabicScript(value),
    }));
    const separatorStyle: PdfTextStyle = { ...style, rtl: pageRtl };
    const separatorWidth = painter.measure(' · ', separatorStyle);
    const rowWidth = fields.reduce(
      (total, field) => total + painter.measure(field.value, { ...style, rtl: field.rtl }),
      0
    ) + separatorWidth * Math.max(0, fields.length - 1);

    if (rowWidth > width) {
      const painted = painter.paintParagraph(
        contactText,
        style,
        x,
        top + gapBefore,
        width,
        lineHeightOf,
        align
      );
      ops.push(...painted.ops);
      return painted.height;
    }

    const startX =
      align === 'center'
        ? x + (width - rowWidth) / 2
        : align === 'start'
          ? pageRtl
            ? x + width - rowWidth
            : x
          : pageRtl
            ? x
            : x + width - rowWidth;

    // In a right-to-left line the first field is the rightmost one, so the
    // pieces are placed from the left edge in the reverse of reading order.
    const pieces: Array<{ value: string; rtl: boolean; separator: boolean }> = [];
    fields.forEach((field, index) => {
      if (index > 0) pieces.push({ value: ' · ', rtl: pageRtl, separator: true });
      pieces.push({ value: field.value, rtl: field.rtl, separator: false });
    });
    if (pageRtl) pieces.reverse();

    let cursor = startX;
    for (const piece of pieces) {
      const pieceStyle: PdfTextStyle = piece.separator
        ? separatorStyle
        : { ...style, rtl: piece.rtl };
      const pieceWidth = painter.measure(piece.value, pieceStyle);
      const painted = painter.paintParagraph(
        piece.value,
        pieceStyle,
        cursor,
        top + gapBefore,
        pieceWidth + 2,
        lineHeightOf,
        'start'
      );
      ops.push(...painted.ops);
      cursor += pieceWidth;
    }
    return lineHeightOf;
  };

'''

s = s.replace(anchor, helper + anchor, 1)

# --- 3. Point every contact paint at the new row painter.
subs = [
    ("""        const contactPainted = painter.paintParagraph(
          contactText,
          { ...contactStyle, color: '#ffffff' },
          padding,
          innerY,
          inner,
          lineHeight(contactStyle),
          align
        );
        ops.push(...contactPainted.ops);
        innerY += contactPainted.height;""",
     """        innerY += contactRow(
          { ...contactStyle, color: '#ffffff' },
          padding,
          innerY,
          inner,
          align
        );"""),
    ("""        const painted = painter.paintParagraph(
          contactText,
          contactStyle,
          rightX,
          y,
          contactWidth,
          lineHeight(contactStyle),
          'end'
        );
        ops.push(...painted.ops);""",
     """        contactRow(contactStyle, rightX, y, contactWidth, 'end');"""),
]

for old, new in subs:
    assert old in s, old[:60]
    s = s.replace(old, new, 1)

# --- 4. The remaining call sites go through the shared `text` helper, which
#        paints a paragraph. Route the contact ones to the row painter.
import re

s = s.replace(
    "if (contactText) {\n        innerY += text(contactText, contactStyle, textX, innerY, textWidth, 'start');",
    "if (contactText) {\n        innerY += contactRow(contactStyle, textX, innerY, textWidth, 'start');",
    1,
)
s = s.replace(
    "if (contactText) y += text(contactText, contactStyle, margin, y, contentWidth);",
    "if (contactText) y += contactRow(contactStyle, margin, y, contentWidth);",
    1,
)
s = s.replace(
    "if (contactText) {\n        y += text(contactText, contactStyle, margin, y, contentWidth, align, px(7));",
    "if (contactText) {\n        y += contactRow(contactStyle, margin, y, contentWidth, align, px(7));",
    1,
)
s = s.replace(
    "if (contactText) {\n        y += text(contactText, contactStyle, margin, y, contentWidth, align, px(3));",
    "if (contactText) {\n        y += contactRow(contactStyle, margin, y, contentWidth, align, px(3));",
    1,
)
s = s.replace(
    "if (contactText) {\n          y += text(contactText, contactStyle, margin, y, contentWidth, 'start', px(6));",
    "if (contactText) {\n          y += contactRow(contactStyle, margin, y, contentWidth, 'start', px(6));",
    1,
)
s = s.replace(
    "if (contactText) {\n          y += text(contactText, contactStyle, margin, y, contentWidth, 'center', px(5));",
    "if (contactText) {\n          y += contactRow(contactStyle, margin, y, contentWidth, 'center', px(5));",
    1,
)

io.open(p, 'w', encoding='utf-8').write(s)
print('remaining text(contactText:', s.count('text(contactText'))
