import { DocumentData, DownloadFormat, TemplateConfig } from '../../types/document';
import { sanitizeFilename, triggerBlobDownload } from '../../utils/documentHelpers';
import { generateWordBlob } from './generateWord';
import { generateExcelBlob } from './generateExcel';
import { generatePdfBlob } from './generatePDF';

export async function downloadDocument(
  format: DownloadFormat,
  data: DocumentData,
  template: TemplateConfig
): Promise<void> {
  const baseName = sanitizeFilename(`${template.slug}-${data.reference || 'document'}`) || 'mdocs-document';

  if (format === 'docx') {
    const blob = await generateWordBlob(data, template);
    triggerBlobDownload(blob, `${baseName}.docx`);
    return;
  }

  if (format === 'xlsx') {
    const blob = await generateExcelBlob(data, template);
    triggerBlobDownload(blob, `${baseName}.xlsx`);
    return;
  }

  const blob = await generatePdfBlob(data, template);
  triggerBlobDownload(blob, `${baseName}.pdf`);
}
