/**
 * Format numeric amounts consistently in West African CFA franc (FCFA).
 */
export function formatNumberSpacing(value: number): string {
  const safe = Number.isFinite(value) ? Math.round(value) : 0;
  const sign = safe < 0 ? '-' : '';
  const absStr = Math.abs(safe).toString();
  const formatted = absStr.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  return `${sign}${formatted}`;
}

export function formatFCFA(value: number): string {
  return `${formatNumberSpacing(value)} FCFA`;
}

/**
 * ASCII-safe formatting specifically for jsPDF built-in Helvetica font
 * which does not reliably render non-breaking spaces (\u202F, \u00A0).
 */
export function formatFCFAForPdf(value: number): string {
  return `${formatNumberSpacing(value)} FCFA`;
}

/**
 * Normalize French characters unsupported by standard PDF Type1 Helvetica
 * (notably œ -> oe) so generated PDFs never display garbled glyphs.
 */
export function pdfSafeText(text: string): string {
  if (!text) return '';
  return text
    .replace(/œ/g, 'oe')
    .replace(/Œ/g, 'OE')
    .replace(/[\u202F\u00A0]/g, ' ')
    .replace(/—/g, '-')
    .replace(/–/g, '-')
    .replace(/’/g, "'")
    .replace(/«|»/g, '"');
}
