import ExcelJS from 'exceljs';
import { DocumentData, TemplateConfig } from '../../types/document';
import { computeDocumentTotals } from '../editor/calculations';
import { formatDisplayDate } from '../../utils/documentHelpers';

const NAVY_ARGB = 'FF0F1E36';
const FOREST_ARGB = 'FF14532D';
const LIGHT_BG_ARGB = 'FFF9F7F3';
const BORDER_ARGB = 'FFD8D1C5';
const FCFA_FMT = '#,##0" FCFA"';

function applyThinBorder(cell: ExcelJS.Cell) {
  cell.border = {
    top: { style: 'thin', color: { argb: BORDER_ARGB } },
    bottom: { style: 'thin', color: { argb: BORDER_ARGB } },
    left: { style: 'thin', color: { argb: BORDER_ARGB } },
    right: { style: 'thin', color: { argb: BORDER_ARGB } },
  };
}

function colLetter(colNum: number): string {
  let s = '';
  let n = colNum;
  while (n > 0) {
    const mod = (n - 1) % 26;
    s = String.fromCharCode(65 + mod) + s;
    n = Math.floor((n - 1) / 26);
  }
  return s;
}

export async function generateExcelBlob(data: DocumentData, template: TemplateConfig): Promise<Blob> {
  const wb = new ExcelJS.Workbook();
  wb.creator = 'MDocs';
  wb.created = new Date();

  const ws = wb.addWorksheet(template.shortLabel.slice(0, 30), {
    pageSetup: { paperSize: 9, orientation: 'portrait', fitToPage: true, fitToWidth: 1, fitToHeight: 0 },
  });

  const accent = template.kind === 'devis' ? FOREST_ARGB : NAVY_ARGB;
  const totals = computeDocumentTotals(data, template);

  // Header Block
  ws.getCell('A1').value = data.business.name || 'Entreprise';
  ws.getCell('A1').font = { name: 'Calibri', size: 14, bold: true, color: { argb: NAVY_ARGB } };
  ws.getCell('A2').value = [data.business.address, data.business.phone, data.business.email].filter(Boolean).join(' · ');
  ws.getCell('A2').font = { name: 'Calibri', size: 10, color: { argb: 'FF42526B' } };
  if (data.business.nineaOrRc) {
    ws.getCell('A3').value = data.business.nineaOrRc;
    ws.getCell('A3').font = { name: 'Calibri', size: 9, color: { argb: 'FF42526B' } };
  }

  ws.getCell('A5').value = data.title || template.defaultTitle;
  ws.getCell('A5').font = { name: 'Calibri', size: 15, bold: true, color: { argb: accent } };

  ws.getCell('A6').value = `Référence : ${data.reference}`;
  ws.getCell('C6').value = `Date : ${formatDisplayDate(data.issueDate)}`;
  ws.getCell('A7').value = `${template.counterpartyLabel} : ${data.client.name}`;
  ws.getCell('C7').value = data.projectOrSite ? `Projet / Site : ${data.projectOrSite}` : '';

  if (template.kind === 'facture_proforma') {
    ws.getCell('A4').value = 'DOCUMENT PROFORMA — NE TIENT PAS LIEU DE FACTURE DÉFINITIVE';
    ws.getCell('A4').font = { name: 'Calibri', size: 10, bold: true, color: { argb: 'FF1E3A8A' } };
  }

  // Specialized Receipt Sheet
  if (template.kind === 'recu') {
    ws.columns = [
      { width: 28 },
      { width: 44 },
      { width: 22 },
    ];
    const r = data.receipt;
    const rowsData: [string, string | number, boolean?][] = [
      ['Reçu de', r.receivedFrom || data.client.name],
      ['Motif du paiement', r.purpose],
      ['Mode de règlement', r.paymentMethod],
      ['Lieu & Date', `${r.location || 'Dakar'}, le ${formatDisplayDate(data.issueDate)}`],
      ['Montant total dû', r.totalContractAmount, true],
      ['Montant reçu', r.amountReceived, true],
    ];

    let rowIdx = 9;
    rowsData.forEach(([label, val, isCurrency]) => {
      const row = ws.getRow(rowIdx);
      row.getCell(1).value = label;
      row.getCell(1).font = { bold: true, color: { argb: 'FF42526B' } };
      row.getCell(1).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: LIGHT_BG_ARGB } };
      row.getCell(2).value = val;
      if (isCurrency) row.getCell(2).numFmt = FCFA_FMT;
      applyThinBorder(row.getCell(1));
      applyThinBorder(row.getCell(2));
      rowIdx += 1;
    });

    const remRow = ws.getRow(rowIdx);
    remRow.getCell(1).value = 'Reste à payer';
    remRow.getCell(1).font = { bold: true, color: { argb: NAVY_ARGB } };
    remRow.getCell(2).value = { formula: `MAX(0, B${rowIdx - 2}-B${rowIdx - 1})`, result: totals.receiptRemainingBalance };
    remRow.getCell(2).numFmt = FCFA_FMT;
    remRow.getCell(2).font = { bold: true };
    applyThinBorder(remRow.getCell(1));
    applyThinBorder(remRow.getCell(2));

    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  const startRow = 9;

  // Delivery Note (Bon de livraison)
  if (template.kind === 'bon_livraison') {
    ws.columns = [
      { width: 7 },
      { width: 38 },
      { width: 12 },
      { width: 15 },
      { width: 15 },
      { width: 15 },
      { width: 28 },
    ];
    const headers = ['N°', 'Désignation', 'Unité (U)', 'Qté Cmd.', 'Qté Livrée', 'Reste à livrer', 'Observations'];
    const hRow = ws.getRow(startRow);
    headers.forEach((h, i) => {
      const c = hRow.getCell(i + 1);
      c.value = h;
      c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: accent } };
      applyThinBorder(c);
    });

    data.items.forEach((item, idx) => {
      const rIdx = startRow + 1 + idx;
      const row = ws.getRow(rIdx);
      const ordered = Number(item.orderedQty) || 0;
      const delivered = Number(item.deliveredQty) || 0;
      row.getCell(1).value = idx + 1;
      row.getCell(2).value = item.designation;
      row.getCell(3).value = item.unit;
      row.getCell(4).value = ordered;
      row.getCell(5).value = delivered;
      row.getCell(6).value = { formula: `MAX(0, D${rIdx}-E${rIdx})`, result: Math.max(0, ordered - delivered) };
      row.getCell(7).value = item.remark || '';
      for (let c = 1; c <= 7; c += 1) applyThinBorder(row.getCell(c));
    });

    const lastDataRow = startRow + data.items.length;
    const sumRow = ws.getRow(lastDataRow + 1);
    sumRow.getCell(2).value = 'TOTAUX';
    sumRow.getCell(2).font = { bold: true };
    if (data.items.length > 0) {
      sumRow.getCell(4).value = { formula: `SUM(D${startRow + 1}:D${lastDataRow})`, result: totals.totalOrderedQty };
      sumRow.getCell(5).value = { formula: `SUM(E${startRow + 1}:E${lastDataRow})`, result: totals.totalDeliveredQty };
      sumRow.getCell(6).value = { formula: `SUM(F${startRow + 1}:F${lastDataRow})`, result: totals.totalRemainingQty };
    }
    for (let c = 1; c <= 7; c += 1) {
      sumRow.getCell(c).font = { bold: true };
      applyThinBorder(sumRow.getCell(c));
    }

    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  // Stock Sheet (Fiche de stock)
  if (template.kind === 'fiche_stock') {
    ws.columns = [
      { width: 14 },
      { width: 38 },
      { width: 10 },
      { width: 14 },
      { width: 14 },
      { width: 14 },
      { width: 15 },
      { width: 14 },
      { width: 20 },
    ];
    const headers = ['Référence', 'Désignation article', 'U', 'Initial', 'Entrées', 'Sorties', 'Stock final', 'Seuil', 'État'];
    const hRow = ws.getRow(startRow);
    headers.forEach((h, i) => {
      const c = hRow.getCell(i + 1);
      c.value = h;
      c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: accent } };
      applyThinBorder(c);
    });

    data.items.forEach((item, idx) => {
      const rIdx = startRow + 1 + idx;
      const row = ws.getRow(rIdx);
      const open = Number(item.openingStock) || 0;
      const ent = Number(item.entries) || 0;
      const ex = Number(item.exits) || 0;
      const th = Number(item.alertThreshold) || 0;
      const closing = open + ent - ex;
      row.getCell(1).value = item.reference || `ART-${idx + 1}`;
      row.getCell(2).value = item.designation;
      row.getCell(3).value = item.unit;
      row.getCell(4).value = open;
      row.getCell(5).value = ent;
      row.getCell(6).value = ex;
      row.getCell(7).value = { formula: `D${rIdx}+E${rIdx}-F${rIdx}`, result: closing };
      row.getCell(7).font = { bold: true };
      row.getCell(8).value = th;
      row.getCell(9).value = {
        formula: `IF(G${rIdx}<=H${rIdx},"À commander","Disponible")`,
        result: closing <= th ? 'À commander' : 'Disponible',
      };
      for (let c = 1; c <= 9; c += 1) applyThinBorder(row.getCell(c));
    });

    const lastDataRow = startRow + data.items.length;
    const sumRow = ws.getRow(lastDataRow + 1);
    sumRow.getCell(2).value = 'TOTAL CLÔTURE';
    sumRow.getCell(2).font = { bold: true };
    if (data.items.length > 0) {
      sumRow.getCell(7).value = { formula: `SUM(G${startRow + 1}:G${lastDataRow})`, result: totals.totalClosingStock };
      sumRow.getCell(7).font = { bold: true };
    }
    for (let c = 1; c <= 9; c += 1) applyThinBorder(sumRow.getCell(c));

    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  // Expense Sheet (Fiche de dépenses)
  if (template.kind === 'fiche_depenses') {
    ws.columns = [
      { width: 14 },
      { width: 18 },
      { width: 38 },
      { width: 16 },
      { width: 16 },
      { width: 18 },
    ];
    const headers = ['Date', 'Catégorie', 'Description', 'Mode', 'Justificatif', 'Montant'];
    const hRow = ws.getRow(startRow);
    headers.forEach((h, i) => {
      const c = hRow.getCell(i + 1);
      c.value = h;
      c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
      c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: accent } };
      applyThinBorder(c);
    });

    data.items.forEach((item, idx) => {
      const rIdx = startRow + 1 + idx;
      const row = ws.getRow(rIdx);
      row.getCell(1).value = formatDisplayDate(item.expenseDate || data.issueDate);
      row.getCell(2).value = item.expenseCategory || 'Divers';
      row.getCell(3).value = item.designation;
      row.getCell(4).value = item.expenseMethod || 'Espèces';
      row.getCell(5).value = item.receiptRef || '';
      row.getCell(6).value = Number(item.unitPrice) || 0;
      row.getCell(6).numFmt = FCFA_FMT;
      for (let c = 1; c <= 6; c += 1) applyThinBorder(row.getCell(c));
    });

    const lastDataRow = startRow + data.items.length;
    const sumRow = ws.getRow(lastDataRow + 1);
    sumRow.getCell(5).value = 'TOTAL DÉPENSES';
    sumRow.getCell(5).font = { bold: true };
    sumRow.getCell(6).value =
      data.items.length > 0
        ? { formula: `SUM(F${startRow + 1}:F${lastDataRow})`, result: totals.finalTotal }
        : 0;
    sumRow.getCell(6).numFmt = FCFA_FMT;
    sumRow.getCell(6).font = { bold: true };
    applyThinBorder(sumRow.getCell(5));
    applyThinBorder(sumRow.getCell(6));

    const buf = await wb.xlsx.writeBuffer();
    return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
  }

  // Standard Financial, Quote, PO, Materials List, Métré des travaux
  const isMetre = template.kind === 'metre_travaux';
  const isListe = template.kind === 'liste_materiaux';

  const colDefs: { header: string; width: number; key: string }[] = [
    { header: 'N°', width: 7, key: 'num' },
    { header: isMetre ? 'Corps d’état / Désignation' : 'Désignation', width: 38, key: 'des' },
  ];
  if (isMetre) colDefs.push({ header: 'Dimensions / Détail', width: 22, key: 'dim' });
  if (template.hasUnitColumn) colDefs.push({ header: 'Unité (U)', width: 12, key: 'unit' });
  colDefs.push({ header: 'Quantité', width: 12, key: 'qty' });
  colDefs.push({ header: 'Prix unitaire', width: 17, key: 'pu' });
  if (template.hasLaborColumn) colDefs.push({ header: "Main-d'œuvre", width: 17, key: 'labor' });
  colDefs.push({ header: 'Montant', width: 19, key: 'total' });
  if (isListe) colDefs.push({ header: 'Remarque', width: 24, key: 'rem' });

  ws.columns = colDefs.map((d) => ({ width: d.width }));

  const idxOf = (key: string) => colDefs.findIndex((d) => d.key === key) + 1;
  const qtyCol = colLetter(idxOf('qty'));
  const puCol = colLetter(idxOf('pu'));
  const laborColNum = idxOf('labor');
  const laborCol = laborColNum > 0 ? colLetter(laborColNum) : '';
  const totalColNum = idxOf('total');
  const totalCol = colLetter(totalColNum);

  const hRow = ws.getRow(startRow);
  colDefs.forEach((d, i) => {
    const c = hRow.getCell(i + 1);
    c.value = d.header;
    c.font = { bold: true, color: { argb: 'FFFFFFFF' } };
    c.fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: accent } };
    applyThinBorder(c);
  });

  data.items.forEach((item, idx) => {
    const rIdx = startRow + 1 + idx;
    const row = ws.getRow(rIdx);
    row.getCell(idxOf('num')).value = idx + 1;
    row.getCell(idxOf('des')).value = item.designation;
    if (isMetre) row.getCell(idxOf('dim')).value = item.dimensionsNote || '';
    if (template.hasUnitColumn) row.getCell(idxOf('unit')).value = item.unit;

    const q = Number(item.quantity) || 0;
    const pu = Number(item.unitPrice) || 0;
    const lab = template.hasLaborColumn ? Number(item.laborCost) || 0 : 0;

    row.getCell(idxOf('qty')).value = q;
    row.getCell(idxOf('pu')).value = pu;
    row.getCell(idxOf('pu')).numFmt = FCFA_FMT;

    if (template.hasLaborColumn && laborColNum > 0) {
      row.getCell(laborColNum).value = lab;
      row.getCell(laborColNum).numFmt = FCFA_FMT;
    }

    const lineFormula =
      template.hasLaborColumn && laborCol
        ? `(${qtyCol}${rIdx}*${puCol}${rIdx})+${laborCol}${rIdx}`
        : `${qtyCol}${rIdx}*${puCol}${rIdx}`;
    row.getCell(totalColNum).value = { formula: lineFormula, result: q * pu + lab };
    row.getCell(totalColNum).numFmt = FCFA_FMT;
    row.getCell(totalColNum).font = { bold: true };

    if (isListe) row.getCell(idxOf('rem')).value = item.remark || '';

    for (let c = 1; c <= colDefs.length; c += 1) {
      applyThinBorder(row.getCell(c));
    }
  });

  const firstDataRow = startRow + 1;
  const lastDataRow = Math.max(firstDataRow, startRow + data.items.length);
  let sumCursor = lastDataRow + 2;
  const labelCol = Math.max(1, totalColNum - 1);

  const subtotalRowIdx = sumCursor;
  ws.getRow(subtotalRowIdx).getCell(labelCol).value = 'Sous-total lignes';
  ws.getRow(subtotalRowIdx).getCell(totalColNum).value =
    data.items.length > 0
      ? { formula: `SUM(${totalCol}${firstDataRow}:${totalCol}${lastDataRow})`, result: totals.subtotal }
      : 0;
  ws.getRow(subtotalRowIdx).getCell(totalColNum).numFmt = FCFA_FMT;
  applyThinBorder(ws.getRow(subtotalRowIdx).getCell(labelCol));
  applyThinBorder(ws.getRow(subtotalRowIdx).getCell(totalColNum));
  sumCursor += 1;

  if (template.hasLaborColumn && laborColNum > 0) {
    ws.getRow(sumCursor).getCell(labelCol).value = "Dont Total Main-d'œuvre";
    ws.getRow(sumCursor).getCell(totalColNum).value =
      data.items.length > 0
        ? { formula: `SUM(${laborCol}${firstDataRow}:${laborCol}${lastDataRow})`, result: totals.laborSubtotal }
        : 0;
    ws.getRow(sumCursor).getCell(totalColNum).numFmt = FCFA_FMT;
    applyThinBorder(ws.getRow(sumCursor).getCell(labelCol));
    applyThinBorder(ws.getRow(sumCursor).getCell(totalColNum));
    sumCursor += 1;
  }

  let chargesRowIdx: number | null = null;
  let discountRowIdx: number | null = null;

  if (template.hasAdditionalCharges) {
    chargesRowIdx = sumCursor;
    ws.getRow(chargesRowIdx).getCell(labelCol).value = data.additionalChargesLabel || 'Frais additionnels';
    ws.getRow(chargesRowIdx).getCell(totalColNum).value = totals.additionalCharges;
    ws.getRow(chargesRowIdx).getCell(totalColNum).numFmt = FCFA_FMT;
    applyThinBorder(ws.getRow(chargesRowIdx).getCell(labelCol));
    applyThinBorder(ws.getRow(chargesRowIdx).getCell(totalColNum));
    sumCursor += 1;

    discountRowIdx = sumCursor;
    ws.getRow(discountRowIdx).getCell(labelCol).value = 'Remise accordée';
    ws.getRow(discountRowIdx).getCell(totalColNum).value = totals.discount;
    ws.getRow(discountRowIdx).getCell(totalColNum).numFmt = FCFA_FMT;
    applyThinBorder(ws.getRow(discountRowIdx).getCell(labelCol));
    applyThinBorder(ws.getRow(discountRowIdx).getCell(totalColNum));
    sumCursor += 1;
  }

  const finalFormula =
    chargesRowIdx && discountRowIdx
      ? `MAX(0, ${totalCol}${subtotalRowIdx}+${totalCol}${chargesRowIdx}-${totalCol}${discountRowIdx})`
      : `${totalCol}${subtotalRowIdx}`;

  const finalRow = ws.getRow(sumCursor);
  finalRow.getCell(labelCol).value =
    template.kind === 'devis' ? 'TOTAL ESTIMÉ' : template.kind === 'facture_proforma' ? 'TOTAL PROFORMA' : 'NET À PAYER';
  finalRow.getCell(labelCol).font = { bold: true, color: { argb: 'FFFFFFFF' } };
  finalRow.getCell(labelCol).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: accent } };

  finalRow.getCell(totalColNum).value = { formula: finalFormula, result: totals.finalTotal };
  finalRow.getCell(totalColNum).numFmt = FCFA_FMT;
  finalRow.getCell(totalColNum).font = { bold: true, size: 12, color: { argb: 'FFFFFFFF' } };
  finalRow.getCell(totalColNum).fill = { type: 'pattern', pattern: 'solid', fgColor: { argb: accent } };
  applyThinBorder(finalRow.getCell(labelCol));
  applyThinBorder(finalRow.getCell(totalColNum));

  const buf = await wb.xlsx.writeBuffer();
  return new Blob([buf], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
