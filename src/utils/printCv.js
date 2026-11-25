import { content } from '../content.js';

/**
 * Opens the print dialog, where the user picks "Save as PDF"; the print styles
 * (src/styles/_print.scss) turn the page into a clean A4 CV. The document title becomes the
 * suggested PDF file name.
 */
export function printCv() {
  const originalTitle = document.title;
  document.title = `${content.person.name} - CV`;
  window.addEventListener('afterprint', () => (document.title = originalTitle), { once: true });
  window.print();
}
