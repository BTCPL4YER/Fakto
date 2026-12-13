import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { DocumentData, TemplateConfig } from '../../types/document';
import {
  computeDeliveryRemaining,
  computeDocumentTotals,
  computeLaborAmount,
  computeLineTotal,
  computeStockClosing,
} from '../editor/calculations';
import { formatFCFAForPdf, pdfSafeText } from '../../utils/formatCurrency';
import { dataUrlToUint8Array, formatDisplayDate } from '../../utils/documentHelpers';

const NAVY_RGB: [number, number, number] = [15, 30, 54];
const FOREST_RGB: [number, number, number] = [20, 83, 45];
const LAPIS_RGB: [number, number, number] = [30, 58, 138];
const MUTED_RGB: [number, number, number] = [66, 82, 107];
const LIGHT_BG_RGB: [number, number, number] = [249, 247, 243];
const BORDER_RGB: [number, number, number] = [227, 221, 210];

export async function generatePdfBlob(data: DocumentData, template: TemplateConfig): Promise<Blob> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const margin = 14;
  const contentW = pageW - margin * 2;
  const totals = computeDocumentTotals(data, template);

  const accentRgb: [number, number, number] =
    template.kind === 'devis' ? FOREST_RGB : template.kind === 'bon_commande' ? LAPIS_RGB : NAVY_RGB;

  let y = 14;

  // Proforma Top Banner
  if (template.kind === 'facture_proforma') {
    doc.setFillColor(238, 242, 255);
    doc.setDrawColor(...LAPIS_RGB);
    doc.rect(margin, y, contentW, 8, 'FD');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...LAPIS_RGB);
    doc.text(
      pdfSafeText('DOCUMENT PROFORMA - OFFRE COMMERCIALE PREPARATOIRE (NON COMPTABLE)'),
      pageW / 2,
      y + 5.2,
      { align: 'center' }
    );
    y += 12;
  }

  // Logo + Emitter Info (Left) & Document Title + Reference (Right)
  let logoOffsetX = 0;
  if (data.logoDataUrl) {
    const parsedLogo = await dataUrlToUint8Array(data.logoDataUrl);
    if (parsedLogo) {
      const targetH = 14;
      const targetW = Math.min(28, (parsedLogo.width / (parsedLogo.height || 1)) * targetH);
      const imgFmt = parsedLogo.mime.includes('jpeg') || parsedLogo.mime.includes('jpg') ? 'JPEG' : 'PNG';
      try {
        doc.addImage(data.logoDataUrl, imgFmt, margin, y, targetW, targetH);
        logoOffsetX = targetW + 4;
      } catch {
        logoOffsetX = 0;
      }
    }
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...NAVY_RGB);
  doc.text(pdfSafeText(data.business.name || 'Entreprise'), margin + logoOffsetX, y + 4.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED_RGB);
  let leftTextY = y + 9;
  if (data.business.nineaOrRc) {
    doc.text(pdfSafeText(data.business.nineaOrRc), margin + logoOffsetX, leftTextY);
    leftTextY += 4;
  }
  if (data.business.address) {
    doc.text(pdfSafeText(data.business.address), margin + logoOffsetX, leftTextY);
    leftTextY += 4;
  }
  const contactLine = [data.business.phone, data.business.email].filter(Boolean).join(' - ');
  if (contactLine) {
    doc.text(pdfSafeText(contactLine), margin + logoOffsetX, leftTextY);
    leftTextY += 4;
  }

  // Right Document Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(...accentRgb);
  doc.text(pdfSafeText(data.title || template.defaultTitle), pageW - margin, y + 5, { align: 'right' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...NAVY_RGB);
  doc.text(pdfSafeText(`Ref : ${data.reference}`), pageW - margin, y + 10.5, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...MUTED_RGB);
  doc.text(pdfSafeText(`Date : ${formatDisplayDate(data.issueDate)}`), pageW - margin, y + 15, { align: 'right' });
  let rightTextY = y + 19;
  if (data.dueDateOrValidity) {
    const label = template.kind === 'devis' || template.kind === 'facture_proforma' ? 'Validite' : 'Echeance';
    doc.text(pdfSafeText(`${label} : ${formatDisplayDate(data.dueDateOrValidity)}`), pageW - margin, rightTextY, { align: 'right' });
    rightTextY += 4;
  }
  if (data.deliveryDate) {
    doc.text(pdfSafeText(`Livraison : ${formatDisplayDate(data.deliveryDate)}`), pageW - margin, rightTextY, { align: 'right' });
    rightTextY += 4;
  }

  y = Math.max(leftTextY, rightTextY, y + 18) + 3;
  doc.setDrawColor(...accentRgb);
  doc.setLineWidth(0.5);
  doc.line(margin, y, pageW - margin, y);
  y += 6;

  // Specialized Receipt Layout
  if (template.kind === 'recu') {
    const r = data.receipt;
    doc.setFillColor(...NAVY_RGB);
    doc.rect(margin, y, contentW, 18, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(210, 230, 220);
    doc.text('MONTANT RECU (BON POUR QUITTANCE)', margin + 5, y + 6.5);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(255, 255, 255);
    doc.text(pdfSafeText(`Mode de reglement : ${r.paymentMethod}`), margin + 5, y + 13);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(16);
    doc.text(formatFCFAForPdf(r.amountReceived), pageW - margin - 5, y + 11.5, { align: 'right' });
    y += 23;

    const receiptRows: string[][] = [
      ['Recu de', pdfSafeText(r.receivedFrom || data.client.name)],
      ['Motif du paiement', pdfSafeText(r.purpose)],
      ['Lieu et Date', pdfSafeText(`${r.location || 'Dakar'}, le ${formatDisplayDate(data.issueDate)}`)],
    ];
    if (data.linkedReference) {
      receiptRows.push(['Document associe', pdfSafeText(data.linkedReference)]);
    }
    if (r.totalContractAmount > 0) {
      receiptRows.push(['Montant total / Reste a payer', `${formatFCFAForPdf(r.totalContractAmount)} / Reste : ${formatFCFAForPdf(totals.receiptRemainingBalance)}`]);
    }

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin },
      body: receiptRows,
      theme: 'grid',
      styles: { font: 'helvetica', fontSize: 9.5, cellPadding: 3.5, textColor: NAVY_RGB, lineColor: BORDER_RGB },
      columnStyles: {
        0: { cellWidth: 52, fontStyle: 'bold', fillColor: LIGHT_BG_RGB, textColor: MUTED_RGB },
        1: { cellWidth: contentW - 52 },
      },
    });

    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;
  } else {
    // Two-Column Counterparty & Project Box
    const boxW = (contentW - 4) / 2;
    doc.setFillColor(...LIGHT_BG_RGB);
    doc.setDrawColor(...BORDER_RGB);
    doc.rect(margin, y, boxW, 24, 'FD');
    doc.setFillColor(255, 255, 255);
    doc.rect(margin + boxW + 4, y, boxW, 24, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED_RGB);
    doc.text(pdfSafeText(template.counterpartyLabel.toUpperCase()), margin + 3, y + 4.5);
    doc.text('OBJET / SITE / REFERENCES', margin + boxW + 7, y + 4.5);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...NAVY_RGB);
    doc.text(pdfSafeText(data.client.name || '-'), margin + 3, y + 9.5, { maxWidth: boxW - 6 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...MUTED_RGB);
    doc.text(
      pdfSafeText([data.client.address, data.client.phone].filter(Boolean).join(' - ')),
      margin + 3,
      y + 15,
      { maxWidth: boxW - 6 }
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...NAVY_RGB);
    doc.text(pdfSafeText(data.projectOrSite || '-'), margin + boxW + 7, y + 9.5, { maxWidth: boxW - 6 });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(...MUTED_RGB);
    doc.text(
      pdfSafeText([data.deliveryAddress, data.linkedReference ? `Ref: ${data.linkedReference}` : ''].filter(Boolean).join(' - ')),
      margin + boxW + 7,
      y + 15,
      { maxWidth: boxW - 6 }
    );

    y += 29;

    // Build Table Head & Body tailored by DocumentKind
    let head: string[][] = [];
    let body: (string | number)[][] = [];
    let colStyles: Record<number, { halign?: 'left' | 'center' | 'right'; cellWidth?: number }> = {};

    if (template.kind === 'bon_livraison') {
      head = [['N', 'Designation', 'U', 'Qte Cmd.', 'Qte Livree', 'Reste', 'Observations']];
      body = data.items.map((item, idx) => {
        const ordered = Number(item.orderedQty) || 0;
        const delivered = Number(item.deliveredQty) || 0;
        const rem = computeDeliveryRemaining(item);
        return [
          String(idx + 1).padStart(2, '0'),
          pdfSafeText(item.designation),
          pdfSafeText(item.unit),
          ordered,
          delivered,
          rem,
          pdfSafeText(item.remark || (rem === 0 ? 'Conforme' : 'Reliquat')),
        ];
      });
      colStyles = {
        0: { halign: 'center', cellWidth: 10 },
        2: { halign: 'center', cellWidth: 14 },
        3: { halign: 'right', cellWidth: 20 },
        4: { halign: 'right', cellWidth: 20 },
        5: { halign: 'right', cellWidth: 16 },
        6: { cellWidth: 36 },
      };
    } else if (template.kind === 'fiche_stock') {
      head = [['Ref.', 'Designation', 'U', 'Initial', 'Entrees', 'Sorties', 'Stock final', 'Etat']];
      body = data.items.map((item, idx) => {
        const closing = computeStockClosing(item);
        const th = Number(item.alertThreshold) || 0;
        return [
          pdfSafeText(item.reference || `ART-${idx + 1}`),
          pdfSafeText(item.designation),
          pdfSafeText(item.unit),
          item.openingStock ?? 0,
          `+${item.entries ?? 0}`,
          `-${item.exits ?? 0}`,
          closing,
          closing <= th ? `Commander (<=${th})` : 'Disponible',
        ];
      });
      colStyles = {
        0: { cellWidth: 20 },
        2: { halign: 'center', cellWidth: 14 },
        3: { halign: 'right', cellWidth: 16 },
        4: { halign: 'right', cellWidth: 16 },
        5: { halign: 'right', cellWidth: 16 },
        6: { halign: 'right', cellWidth: 18 },
        7: { halign: 'center', cellWidth: 28 },
      };
    } else if (template.kind === 'fiche_depenses') {
      head = [['Date', 'Categorie', 'Description', 'Mode', 'Justificatif', 'Montant']];
      body = data.items.map((item) => [
        formatDisplayDate(item.expenseDate || data.issueDate),
        pdfSafeText(item.expenseCategory || 'Divers'),
        pdfSafeText(item.designation),
        pdfSafeText(item.expenseMethod || 'Especes'),
        pdfSafeText(item.receiptRef || '-'),
        formatFCFAForPdf(item.unitPrice),
      ]);
      colStyles = {
        0: { cellWidth: 22 },
        1: { cellWidth: 26 },
        3: { cellWidth: 24 },
        4: { cellWidth: 24 },
        5: { halign: 'right', cellWidth: 28 },
      };
    } else {
      const isMetre = template.kind === 'metre_travaux';
      const isListe = template.kind === 'liste_materiaux';
      const cols: string[] = ['N', isMetre ? 'Corps d\'etat / Designation' : 'Designation'];
      if (isMetre) cols.push('Dimensions');
      if (template.hasUnitColumn) cols.push('U');
      cols.push('Qte');
      cols.push('P.U.');
      if (template.hasLaborColumn) cols.push("Main-d'oeuvre");
      cols.push('Montant');
      if (isListe) cols.push('Remarque');
      head = [cols];

      body = data.items.map((item, idx) => {
        const row: (string | number)[] = [String(idx + 1).padStart(2, '0'), pdfSafeText(item.designation)];
        if (isMetre) row.push(pdfSafeText(item.dimensionsNote || '-'));
        if (template.hasUnitColumn) row.push(pdfSafeText(item.unit));
        row.push(item.quantity);
        row.push(formatFCFAForPdf(item.unitPrice));
        if (template.hasLaborColumn) row.push(formatFCFAForPdf(computeLaborAmount(item, true)));
        row.push(formatFCFAForPdf(computeLineTotal(item, template)));
        if (isListe) row.push(pdfSafeText(item.remark || '-'));
        return row;
      });

      // Column alignments
      let cIdx = 0;
      colStyles[cIdx++] = { halign: 'center', cellWidth: 9 };
      cIdx++; // designation flex
      if (isMetre) colStyles[cIdx++] = { cellWidth: 28 };
      if (template.hasUnitColumn) colStyles[cIdx++] = { halign: 'center', cellWidth: 14 };
      colStyles[cIdx++] = { halign: 'right', cellWidth: 14 };
      colStyles[cIdx++] = { halign: 'right', cellWidth: 26 };
      if (template.hasLaborColumn) colStyles[cIdx++] = { halign: 'right', cellWidth: 26 };
      colStyles[cIdx++] = { halign: 'right', cellWidth: 29 };
      if (isListe) colStyles[cIdx++] = { cellWidth: 28 };
    }

    autoTable(doc, {
      startY: y,
      margin: { left: margin, right: margin, bottom: 20 },
      head,
      body,
      theme: 'grid',
      headStyles: { fillColor: accentRgb, textColor: [255, 255, 255], fontStyle: 'bold', fontSize: 8.2 },
      styles: { font: 'helvetica', fontSize: 8.2, cellPadding: 2.6, textColor: NAVY_RGB, lineColor: BORDER_RGB, overflow: 'linebreak' },
      alternateRowStyles: { fillColor: LIGHT_BG_RGB },
      columnStyles: colStyles,
    });

    y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;

    // Ensure enough vertical room for totals & signatures
    if (y > pageH - 58) {
      doc.addPage();
      y = 18;
    }

    if (template.kind === 'bon_livraison') {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(...NAVY_RGB);
      doc.text(
        `Recapitulatif : Commande ${totals.totalOrderedQty}  |  Livre ${totals.totalDeliveredQty}  |  Reste ${totals.totalRemainingQty}`,
        margin,
        y + 4
      );
      y += 10;
    } else if (template.kind === 'fiche_stock') {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...NAVY_RGB);
      doc.text(`Total unites en cloture d'inventaire : ${totals.totalClosingStock}`, margin, y + 4);
      y += 10;
    } else {
      const sumRows: [string, string][] = [];
      if (template.kind !== 'fiche_depenses') {
        sumRows.push([
          template.hasLaborColumn ? 'Sous-total materiaux / fournitures' : 'Sous-total HT',
          formatFCFAForPdf(totals.materialsSubtotal),
        ]);
      }
      if (template.hasLaborColumn) {
        sumRows.push(["Total main-d'oeuvre", formatFCFAForPdf(totals.laborSubtotal)]);
      }
      if (totals.additionalCharges > 0) {
        sumRows.push([pdfSafeText(data.additionalChargesLabel || 'Frais annexes'), formatFCFAForPdf(totals.additionalCharges)]);
      }
      if (totals.discount > 0) {
        sumRows.push(['Remise accordee', `-${formatFCFAForPdf(totals.discount)}`]);
      }
      const totalLabel =
        template.kind === 'devis'
          ? 'TOTAL ESTIME'
          : template.kind === 'fiche_depenses'
          ? 'TOTAL DES DEPENSES'
          : template.kind === 'facture_proforma'
          ? 'TOTAL PROFORMA'
          : 'NET A PAYER';

      autoTable(doc, {
        startY: y,
        margin: { left: pageW - margin - 82, right: margin },
        body: [
          ...sumRows,
          [
            { content: totalLabel, styles: { fillColor: accentRgb, textColor: [255, 255, 255], fontStyle: 'bold' } },
            { content: formatFCFAForPdf(totals.finalTotal), styles: { fillColor: accentRgb, textColor: [255, 255, 255], fontStyle: 'bold', halign: 'right' } },
          ],
        ],
        theme: 'grid',
        styles: { font: 'helvetica', fontSize: 8.5, cellPadding: 2.5, textColor: NAVY_RGB, lineColor: BORDER_RGB },
        columnStyles: {
          0: { cellWidth: 48 },
          1: { cellWidth: 34, halign: 'right', fontStyle: 'bold' },
        },
      });

      y = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 6;
    }
  }

  // Notes & Payment Details
  if (y > pageH - 42) {
    doc.addPage();
    y = 18;
  }

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(...MUTED_RGB);
  if (data.paymentDetails) {
    doc.text(pdfSafeText(`Reglement : ${data.paymentDetails}`), margin, y, { maxWidth: contentW });
    y += 6;
  }
  if (data.terms) {
    doc.text(pdfSafeText(`Conditions : ${data.terms}`), margin, y, { maxWidth: contentW });
    y += 6;
  }
  if (data.notes) {
    doc.text(pdfSafeText(`Notes : ${data.notes}`), margin, y, { maxWidth: contentW });
    y += 8;
  }

  // Signatures
  if (y > pageH - 30) {
    doc.addPage();
    y = 18;
  }
  doc.setDrawColor(...BORDER_RGB);
  doc.line(margin, y, pageW - margin, y);
  y += 5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...NAVY_RGB);
  doc.text(pdfSafeText(data.signatoryLeftLabel || 'Emetteur'), margin, y);
  doc.text(pdfSafeText(data.signatoryRightLabel || 'Client'), pageW - margin, y, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...MUTED_RGB);
  doc.text('Signature & cachet', margin, y + 12);
  doc.text(
    template.kind === 'devis' ? 'Date et mention "Bon pour accord"' : 'Signature & cachet',
    pageW - margin,
    y + 12,
    { align: 'right' }
  );

  // Page numbering footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let pNum = 1; pNum <= totalPages; pNum += 1) {
    doc.setPage(pNum);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...MUTED_RGB);
    doc.text(
      pdfSafeText(`${data.business.name} - ${data.reference}`),
      margin,
      pageH - 8
    );
    doc.text(`Page ${pNum} / ${totalPages}`, pageW - margin, pageH - 8, { align: 'right' });
  }

  return doc.output('blob');
}
