import { DocumentData, TemplateConfig } from '../types/document';

export function cloneTemplateDefaultData(template: TemplateConfig): DocumentData {
  const d = template.defaultData;
  return {
    templateSlug: template.slug,
    kind: template.kind,
    logoDataUrl: null,
    title: d.title,
    reference: d.reference,
    issueDate: d.issueDate,
    dueDateOrValidity: d.dueDateOrValidity,
    deliveryDate: d.deliveryDate,
    linkedReference: d.linkedReference,
    projectOrSite: d.projectOrSite,
    deliveryAddress: d.deliveryAddress,
    business: { ...d.business },
    client: { ...d.client },
    items: d.items.map((item) => ({ ...item })),
    additionalCharges: d.additionalCharges,
    additionalChargesLabel: d.additionalChargesLabel,
    discount: d.discount,
    paymentDetails: d.paymentDetails,
    notes: d.notes,
    terms: d.terms,
    signatoryLeftLabel: d.signatoryLeftLabel,
    signatoryRightLabel: d.signatoryRightLabel,
    receipt: { ...d.receipt },
  };
}

export function sanitizeFilename(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9-_]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export async function dataUrlToUint8Array(dataUrl: string): Promise<{
  bytes: Uint8Array;
  mime: string;
  width: number;
  height: number;
} | null> {
  if (!dataUrl || !dataUrl.startsWith('data:image/')) return null;
  try {
    const [header, base64] = dataUrl.split(',');
    const mimeMatch = header.match(/data:(image\/[a-zA-Z0-9+.-]+);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }

    const dimensions = await new Promise<{ width: number; height: number }>((resolve) => {
      const img = new Image();
      img.onload = () => resolve({ width: img.naturalWidth || 160, height: img.naturalHeight || 80 });
      img.onerror = () => resolve({ width: 160, height: 80 });
      img.src = dataUrl;
    });

    return { bytes, mime, ...dimensions };
  } catch {
    return null;
  }
}

export function formatDisplayDate(isoOrString: string): string {
  if (!isoOrString) return '—';
  const parsed = new Date(isoOrString);
  if (Number.isNaN(parsed.getTime())) return isoOrString;
  const day = String(parsed.getDate()).padStart(2, '0');
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const year = parsed.getFullYear();
  return `${day}/${month}/${year}`;
}
