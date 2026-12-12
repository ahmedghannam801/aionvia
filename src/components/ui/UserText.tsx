/**
 * Text the candidate wrote, placed inside a page that may read the other way.
 *
 * WHY THIS EXISTS
 * The interface is right to left in Arabic, so the paragraphs around this text
 * inherit a right-to-left base direction. An English sentence written by the
 * candidate inside one of those paragraphs is laid out left to right, which is
 * correct, but the full stop at its end has no direction of its own, so it
 * takes the paragraph's and lands at the far LEFT of the line. On the page it
 * reads as a stray dot before the first word, and a reader that pulls the text
 * out reports the same thing: ".Completed 120-hour AI for Business program".
 *
 * `dir="auto"` decides the direction from the first strong character of the
 * text itself and isolates it from the paragraph around it, so the stop stays
 * where the writer put it: at the end of the sentence, whichever way the page
 * reads. It is the same rule the PDF export applies to a paragraph with no
 * Arabic in it, so the paper and the file agree.
 *
 * Use this for anything the candidate typed — a summary, a bullet, a
 * description, a note. Do not use it for interface copy: that is already
 * translated, and its direction belongs to the interface.
 */

import React from 'react';

type UserTextProps = {
  children: React.ReactNode;
  /** The element to draw. Defaults to a span so it can sit inside any line. */
  as?: 'span' | 'p' | 'div' | 'li';
  className?: string;
  style?: React.CSSProperties;
};

export function UserText({ children, as: Tag = 'span', className, style }: UserTextProps) {
  return (
    <Tag dir="auto" className={className} style={style}>
      {children}
    </Tag>
  );
}
