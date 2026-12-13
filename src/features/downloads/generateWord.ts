import {
  AlignmentType,
  BorderStyle,
  Document,
  ImageRun,
  ITableCellBorders,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  WidthType,
} from 'docx';
import { DocumentData, TemplateConfig } from '../../types/document';
import {
  computeDeliveryRemaining,
  computeDocumentTotals,
  computeLaborAmount,
  computeLineTotal,
  computeStockClosing,
} from '../editor/calculations';
import { formatFCFA } from '../../utils/formatCurrency';
import { dataUrlToUint8Array, formatDisplayDate } from '../../utils/documentHelpers';

const NAVY = '0F1E36';
const FOREST = '14532D';
const LAPIS = '1E3A8A';
const MUTED = '42526B';
const BORDER_HEX = 'D8D1C5';
const LIGHT_BG = 'F9F7F3';

const thinBorders: ITableCellBorders = {
  top: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
  bottom: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
  left: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
  right: { style: BorderStyle.SINGLE, size: 4, color: BORDER_HEX },
};

const noBorders: ITableCellBorders = {
  top: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  bottom: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  left: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
  right: { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' },
};

function p(
  text: string,
  options: {
    bold?: boolean;
    italics?: boolean;
    size?: number;
    color?: string;
    align?: (typeof AlignmentType)[keyof typeof AlignmentType];
    spaceBefore?: number;
    spaceAfter?: number;
  } = {}
): Paragraph {
  return new Paragraph({
    alignment: options.align ?? AlignmentType.LEFT,
    spacing: {
      before: options.spaceBefore ?? 0,
      after: options.spaceAfter ?? 60,
    },
    children: [
      new TextRun({
        text,
        bold: options.bold ?? false,
        italics: options.italics ?? false,
        size: options.size ?? 20,
        color: options.color ?? NAVY,
        font: 'Calibri',
      }),
    ],
  });
}

function cell(
  children: Paragraph[],
  options: {
    shading?: string;
    widthPct?: number;
    borders?: ITableCellBorders;
    colSpan?: number;
  } = {}
): TableCell {
  return new TableCell({
    columnSpan: options.colSpan,
    width: options.widthPct ? { size: options.widthPct, type: WidthType.PERCENTAGE } : undefined,
    shading: options.shading ? { type: ShadingType.CLEAR, fill: options.shading } : undefined,
    borders: options.borders ?? thinBorders,
    margins: { top: 90, bottom: 90, left: 120, right: 120 },
    children,
  });
}

function headerCell(text: string, fillHex = NAVY, align: (typeof AlignmentType)[keyof typeof AlignmentType] = AlignmentType.LEFT): TableCell {
  return cell(
    [p(text, { bold: true, size: 18, color: 'FFFFFF', align, spaceAfter: 0 })],
    { shading: fillHex }
  );
}

export async function generateWordBlob(data: DocumentData, template: TemplateConfig): Promise<Blob> {
  const totals = computeDocumentTotals(data, template);
  const accentHex = template.kind === 'devis' ? FOREST : template.kind === 'bon_commande' ? LAPIS : NAVY;
  const logoParsed = data.logoDataUrl ? await dataUrlToUint8Array(data.logoDataUrl) : null;

  const docChildren: (Paragraph | Table)[] = [];

  // Optional Proforma Banner
  if (template.kind === 'facture_proforma') {
    docChildren.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              cell(
                [
                  p(
                    'DOCUMENT PROFORMA · OFFRE COMMERCIALE PRÉPARATOIRE — NE TIENT PAS LIEU DE FACTURE DÉFINITIVE',
                    { bold: true, size: 17, color: LAPIS, align: AlignmentType.CENTER, spaceAfter: 0 }
                  ),
                ],
                { shading: 'EEF2FF' }
              ),
            ],
          }),
        ],
      }),
      p('', { spaceAfter: 80 })
    );
  }

  // Header Block (Emitter + Logo on Left | Document Title + Ref on Right)
  const emitterParagraphs: Paragraph[] = [];
  if (logoParsed) {
    const maxW = 110;
    const ratio = logoParsed.height / (logoParsed.width || 1);
    const imgType = logoParsed.mime.includes('jpeg') || logoParsed.mime.includes('jpg') ? 'jpg' : 'png';
    emitterParagraphs.push(
      new Paragraph({
        spacing: { after: 80 },
        children: [
          new ImageRun({
            data: logoParsed.bytes,
            transformation: { width: maxW, height: Math.max(28, Math.round(maxW * ratio)) },
            type: imgType,
          }),
        ],
      })
    );
  }
  emitterParagraphs.push(
    p(data.business.name || 'Entreprise', { bold: true, size: 24, color: NAVY, spaceAfter: 30 }),
    ...(data.business.nineaOrRc ? [p(data.business.nineaOrRc, { size: 17, color: MUTED, spaceAfter: 20 })] : []),
    p(data.business.address, { size: 18, color: MUTED, spaceAfter: 20 }),
    p([data.business.phone, data.business.email].filter(Boolean).join(' · '), { size: 18, color: MUTED, spaceAfter: 0 })
  );

  const metaParagraphs: Paragraph[] = [
    p(data.title || template.defaultTitle, { bold: true, size: 28, color: accentHex, align: AlignmentType.RIGHT, spaceAfter: 40 }),
    p(`Référence : ${data.reference}`, { bold: true, size: 19, color: NAVY, align: AlignmentType.RIGHT, spaceAfter: 20 }),
    p(`Date d'émission : ${formatDisplayDate(data.issueDate)}`, { size: 18, color: MUTED, align: AlignmentType.RIGHT, spaceAfter: 20 }),
    ...(data.dueDateOrValidity
      ? [
          p(
            `${template.kind === 'devis' || template.kind === 'facture_proforma' ? 'Validité' : 'Échéance / Période'} : ${formatDisplayDate(data.dueDateOrValidity)}`,
            { size: 18, color: MUTED, align: AlignmentType.RIGHT, spaceAfter: 20 }
          ),
        ]
      : []),
    ...(data.deliveryDate
      ? [p(`Livraison / Délai : ${formatDisplayDate(data.deliveryDate)}`, { size: 18, color: accentHex, align: AlignmentType.RIGHT, spaceAfter: 0 })]
      : []),
  ];

  docChildren.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            cell(emitterParagraphs, { widthPct: 55, borders: noBorders }),
            cell(metaParagraphs, { widthPct: 45, borders: noBorders }),
          ],
        }),
      ],
    }),
    p('', { spaceAfter: 100 })
  );

  // Specialized Receipt (Reçu) Layout
  if (template.kind === 'recu') {
    const r = data.receipt;
    docChildren.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              cell([
                p('MONTANT REÇU (BON POUR QUITTANCE)', { bold: true, size: 17, color: 'D1FAE5', spaceAfter: 20 }),
                p(`Mode de règlement : ${r.paymentMethod}`, { size: 19, color: 'FFFFFF', spaceAfter: 0 }),
              ], { shading: NAVY, widthPct: 60 }),
              cell([
                p(formatFCFA(r.amountReceived), { bold: true, size: 30, color: 'FFFFFF', align: AlignmentType.RIGHT, spaceAfter: 0 }),
              ], { shading: NAVY, widthPct: 40 }),
            ],
          }),
        ],
      }),
      p('', { spaceAfter: 100 }),
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              cell([p('Reçu de', { bold: true, size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 32, shading: LIGHT_BG }),
              cell([p(r.receivedFrom || data.client.name, { bold: true, size: 20, spaceAfter: 0 })], { widthPct: 68 }),
            ],
          }),
          new TableRow({
            children: [
              cell([p('Motif du paiement', { bold: true, size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 32, shading: LIGHT_BG }),
              cell([p(r.purpose, { size: 19, spaceAfter: 0 })], { widthPct: 68 }),
            ],
          }),
          new TableRow({
            children: [
              cell([p('Lieu & Date', { bold: true, size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 32, shading: LIGHT_BG }),
              cell([p(`${r.location || 'Dakar'}, le ${formatDisplayDate(data.issueDate)}`, { size: 19, spaceAfter: 0 })], { widthPct: 68 }),
            ],
          }),
          ...(r.totalContractAmount > 0
            ? [
                new TableRow({
                  children: [
                    cell([p('Montant total / Reste à payer', { bold: true, size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 32, shading: LIGHT_BG }),
                    cell([
                      p(
                        `Total : ${formatFCFA(r.totalContractAmount)}   ·   Versé : ${formatFCFA(r.amountReceived)}   ·   Reste : ${formatFCFA(totals.receiptRemainingBalance)}`,
                        { bold: true, size: 19, spaceAfter: 0 }
                      ),
                    ], { widthPct: 68 }),
                  ],
                }),
              ]
            : []),
        ],
      })
    );
  } else {
    // Counterparty + Site Block
    docChildren.push(
      new Table({
        width: { size: 100, type: WidthType.PERCENTAGE },
        rows: [
          new TableRow({
            children: [
              cell(
                [
                  p(template.counterpartyLabel.toUpperCase(), { bold: true, size: 16, color: MUTED, spaceAfter: 30 }),
                  p(data.client.name || '—', { bold: true, size: 21, spaceAfter: 20 }),
                  ...(data.client.address ? [p(data.client.address, { size: 18, color: MUTED, spaceAfter: 20 })] : []),
                  p([data.client.phone, data.client.email].filter(Boolean).join(' · '), { size: 18, color: MUTED, spaceAfter: 0 }),
                ],
                { widthPct: 50, shading: LIGHT_BG }
              ),
              cell(
                [
                  p('OBJET / CHANTIER / LIVRAISON', { bold: true, size: 16, color: MUTED, spaceAfter: 30 }),
                  p(data.projectOrSite || '—', { bold: true, size: 20, spaceAfter: 20 }),
                  ...(data.deliveryAddress ? [p(`Adresse : ${data.deliveryAddress}`, { size: 18, color: MUTED, spaceAfter: 20 })] : []),
                  ...(data.linkedReference ? [p(`Réf. liée : ${data.linkedReference}`, { size: 18, color: MUTED, spaceAfter: 0 })] : []),
                ],
                { widthPct: 50 }
              ),
            ],
          }),
        ],
      }),
      p('', { spaceAfter: 100 })
    );

    // Distinct Table per DocumentKind
    if (template.kind === 'bon_livraison') {
      const rows: TableRow[] = [
        new TableRow({
          children: [
            headerCell('N°', accentHex, AlignmentType.CENTER),
            headerCell('Désignation', accentHex),
            headerCell('U', accentHex, AlignmentType.CENTER),
            headerCell('Qté Cmd.', accentHex, AlignmentType.RIGHT),
            headerCell('Qté Livrée', accentHex, AlignmentType.RIGHT),
            headerCell('Reste', accentHex, AlignmentType.RIGHT),
            headerCell('Observations', accentHex),
          ],
        }),
        ...data.items.map((item, idx) => {
          const ordered = Number(item.orderedQty) || 0;
          const delivered = Number(item.deliveredQty) || 0;
          const rem = computeDeliveryRemaining(item);
          const shade = idx % 2 === 1 ? LIGHT_BG : undefined;
          return new TableRow({
            children: [
              cell([p(String(idx + 1).padStart(2, '0'), { align: AlignmentType.CENTER, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.designation, { bold: true, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.unit, { align: AlignmentType.CENTER, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(String(ordered), { align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(String(delivered), { bold: true, align: AlignmentType.RIGHT, size: 18, color: FOREST, spaceAfter: 0 })], { shading: shade }),
              cell([p(String(rem), { align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.remark || (rem === 0 ? 'Conforme' : 'Reliquat'), { size: 17, color: MUTED, spaceAfter: 0 })], { shading: shade }),
            ],
          });
        }),
      ];
      docChildren.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
    } else if (template.kind === 'fiche_stock') {
      const rows: TableRow[] = [
        new TableRow({
          children: [
            headerCell('Réf.', accentHex),
            headerCell('Désignation article', accentHex),
            headerCell('U', accentHex, AlignmentType.CENTER),
            headerCell('Initial', accentHex, AlignmentType.RIGHT),
            headerCell('Entrées', accentHex, AlignmentType.RIGHT),
            headerCell('Sorties', accentHex, AlignmentType.RIGHT),
            headerCell('Stock final', accentHex, AlignmentType.RIGHT),
            headerCell('État', accentHex, AlignmentType.CENTER),
          ],
        }),
        ...data.items.map((item, idx) => {
          const closing = computeStockClosing(item);
          const threshold = Number(item.alertThreshold) || 0;
          const shade = idx % 2 === 1 ? LIGHT_BG : undefined;
          return new TableRow({
            children: [
              cell([p(item.reference || `ART-${idx + 1}`, { size: 17, color: MUTED, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.designation, { bold: true, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.unit, { align: AlignmentType.CENTER, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(String(item.openingStock ?? 0), { align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(`+${item.entries ?? 0}`, { align: AlignmentType.RIGHT, size: 18, color: FOREST, spaceAfter: 0 })], { shading: shade }),
              cell([p(`-${item.exits ?? 0}`, { align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(String(closing), { bold: true, align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(closing <= threshold ? `Commander (≤${threshold})` : 'Disponible', { align: AlignmentType.CENTER, size: 17, spaceAfter: 0 })], { shading: shade }),
            ],
          });
        }),
      ];
      docChildren.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
    } else if (template.kind === 'fiche_depenses') {
      const rows: TableRow[] = [
        new TableRow({
          children: [
            headerCell('Date', accentHex),
            headerCell('Catégorie', accentHex),
            headerCell('Description', accentHex),
            headerCell('Mode', accentHex),
            headerCell('Justificatif', accentHex),
            headerCell('Montant', accentHex, AlignmentType.RIGHT),
          ],
        }),
        ...data.items.map((item, idx) => {
          const shade = idx % 2 === 1 ? LIGHT_BG : undefined;
          return new TableRow({
            children: [
              cell([p(formatDisplayDate(item.expenseDate || data.issueDate), { size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.expenseCategory || 'Divers', { bold: true, size: 18, color: LAPIS, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.designation, { size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.expenseMethod || 'Espèces', { size: 18, spaceAfter: 0 })], { shading: shade }),
              cell([p(item.receiptRef || '—', { size: 17, color: MUTED, spaceAfter: 0 })], { shading: shade }),
              cell([p(formatFCFA(item.unitPrice), { bold: true, align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }),
            ],
          });
        }),
      ];
      docChildren.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
    } else {
      // Standard & Construction / Métré / Liste Matériaux / Facture / Devis / Bon de commande
      const isMetre = template.kind === 'metre_travaux';
      const isListe = template.kind === 'liste_materiaux';
      const headerCells: TableCell[] = [
        headerCell('N°', accentHex, AlignmentType.CENTER),
        headerCell(isMetre ? 'Corps d’état / Désignation' : 'Désignation', accentHex),
      ];
      if (isMetre) headerCells.push(headerCell('Dimensions', accentHex));
      if (template.hasUnitColumn) headerCells.push(headerCell('U', accentHex, AlignmentType.CENTER));
      headerCells.push(headerCell('Qté', accentHex, AlignmentType.RIGHT));
      headerCells.push(headerCell('Prix unitaire', accentHex, AlignmentType.RIGHT));
      if (template.hasLaborColumn) headerCells.push(headerCell("Main-d'œuvre", accentHex, AlignmentType.RIGHT));
      headerCells.push(headerCell('Montant', accentHex, AlignmentType.RIGHT));
      if (isListe) headerCells.push(headerCell('Remarque', accentHex));

      const rows: TableRow[] = [
        new TableRow({ children: headerCells }),
        ...data.items.map((item, idx) => {
          const shade = idx % 2 === 1 ? LIGHT_BG : undefined;
          const rowCells: TableCell[] = [
            cell([p(String(idx + 1).padStart(2, '0'), { align: AlignmentType.CENTER, size: 18, spaceAfter: 0 })], { shading: shade }),
            cell([p(item.designation, { bold: true, size: 18, spaceAfter: 0 })], { shading: shade }),
          ];
          if (isMetre) {
            rowCells.push(cell([p(item.dimensionsNote || '—', { size: 17, color: MUTED, spaceAfter: 0 })], { shading: shade }));
          }
          if (template.hasUnitColumn) {
            rowCells.push(cell([p(item.unit, { align: AlignmentType.CENTER, size: 18, spaceAfter: 0 })], { shading: shade }));
          }
          rowCells.push(cell([p(String(item.quantity), { align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }));
          rowCells.push(cell([p(formatFCFA(item.unitPrice), { align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade }));
          if (template.hasLaborColumn) {
            rowCells.push(
              cell([p(formatFCFA(computeLaborAmount(item, true)), { align: AlignmentType.RIGHT, size: 18, color: MUTED, spaceAfter: 0 })], { shading: shade })
            );
          }
          rowCells.push(
            cell([p(formatFCFA(computeLineTotal(item, template)), { bold: true, align: AlignmentType.RIGHT, size: 18, spaceAfter: 0 })], { shading: shade })
          );
          if (isListe) {
            rowCells.push(cell([p(item.remark || '—', { size: 17, color: MUTED, spaceAfter: 0 })], { shading: shade }));
          }
          return new TableRow({ children: rowCells });
        }),
      ];

      docChildren.push(new Table({ width: { size: 100, type: WidthType.PERCENTAGE }, rows }));
    }

    docChildren.push(p('', { spaceAfter: 100 }));

    // Totals Section
    if (template.kind === 'bon_livraison') {
      docChildren.push(
        p(
          `Récapitulatif quantités — Commandé : ${totals.totalOrderedQty} · Livré : ${totals.totalDeliveredQty} · Reste à livrer : ${totals.totalRemainingQty}`,
          { bold: true, size: 19, color: NAVY, spaceAfter: 100 }
        )
      );
    } else if (template.kind === 'fiche_stock') {
      docChildren.push(
        p(`Total unités en clôture d'inventaire : ${totals.totalClosingStock}`, { bold: true, size: 20, color: NAVY, spaceAfter: 100 })
      );
    } else {
      const summaryRows: TableRow[] = [];
      if (template.kind !== 'fiche_depenses') {
        summaryRows.push(
          new TableRow({
            children: [
              cell([p(template.hasLaborColumn ? 'Sous-total matériaux / fournitures' : 'Sous-total HT', { size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 60 }),
              cell([p(formatFCFA(totals.materialsSubtotal), { bold: true, align: AlignmentType.RIGHT, size: 19, spaceAfter: 0 })], { widthPct: 40 }),
            ],
          })
        );
      }
      if (template.hasLaborColumn) {
        summaryRows.push(
          new TableRow({
            children: [
              cell([p("Total main-d'œuvre", { size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 60 }),
              cell([p(formatFCFA(totals.laborSubtotal), { bold: true, align: AlignmentType.RIGHT, size: 19, spaceAfter: 0 })], { widthPct: 40 }),
            ],
          })
        );
      }
      if (totals.additionalCharges > 0) {
        summaryRows.push(
          new TableRow({
            children: [
              cell([p(data.additionalChargesLabel || 'Frais additionnels', { size: 18, color: MUTED, spaceAfter: 0 })], { widthPct: 60 }),
              cell([p(formatFCFA(totals.additionalCharges), { bold: true, align: AlignmentType.RIGHT, size: 19, spaceAfter: 0 })], { widthPct: 40 }),
            ],
          })
        );
      }
      if (totals.discount > 0) {
        summaryRows.push(
          new TableRow({
            children: [
              cell([p('Remise accordée', { size: 18, color: FOREST, spaceAfter: 0 })], { widthPct: 60 }),
              cell([p(`-${formatFCFA(totals.discount)}`, { bold: true, align: AlignmentType.RIGHT, size: 19, color: FOREST, spaceAfter: 0 })], { widthPct: 40 }),
            ],
          })
        );
      }
      const totalLabel =
        template.kind === 'devis'
          ? 'TOTAL ESTIMÉ DU DEVIS'
          : template.kind === 'fiche_depenses'
          ? 'TOTAL DES DÉPENSES'
          : template.kind === 'facture_proforma'
          ? 'TOTAL PROFORMA'
          : 'NET À PAYER';

      summaryRows.push(
        new TableRow({
          children: [
            cell([p(totalLabel, { bold: true, size: 20, color: 'FFFFFF', spaceAfter: 0 })], { shading: accentHex, widthPct: 60 }),
            cell([p(formatFCFA(totals.finalTotal), { bold: true, align: AlignmentType.RIGHT, size: 22, color: 'FFFFFF', spaceAfter: 0 })], { shading: accentHex, widthPct: 40 }),
          ],
        })
      );

      docChildren.push(
        new Table({
          width: { size: 55, type: WidthType.PERCENTAGE },
          alignment: AlignmentType.RIGHT,
          rows: summaryRows,
        }),
        p('', { spaceAfter: 80 })
      );
    }
  }

  // Notes, Payment Details, Terms
  if (data.paymentDetails) {
    docChildren.push(p(`Modalités de règlement : ${data.paymentDetails}`, { size: 18, color: NAVY, spaceAfter: 50 }));
  }
  if (data.terms) {
    docChildren.push(p(`Conditions : ${data.terms}`, { size: 18, color: MUTED, spaceAfter: 50 }));
  }
  if (data.notes) {
    docChildren.push(p(`Notes : ${data.notes}`, { italics: true, size: 18, color: MUTED, spaceAfter: 100 }));
  }

  // Dual Signature Block
  docChildren.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [
        new TableRow({
          children: [
            cell(
              [
                p(data.signatoryLeftLabel || 'Émetteur', { bold: true, size: 18, spaceAfter: 240 }),
                p('Signature & cachet', { size: 16, color: MUTED, spaceAfter: 0 }),
              ],
              { widthPct: 50, borders: noBorders }
            ),
            cell(
              [
                p(data.signatoryRightLabel || 'Client', { bold: true, size: 18, align: AlignmentType.RIGHT, spaceAfter: 240 }),
                p(
                  template.kind === 'devis' ? 'Date & mention « Bon pour accord »' : 'Signature & cachet',
                  { size: 16, color: MUTED, align: AlignmentType.RIGHT, spaceAfter: 0 }
                ),
              ],
              { widthPct: 50, borders: noBorders }
            ),
          ],
        }),
      ],
    })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, right: 720, bottom: 720, left: 720 },
          },
        },
        children: docChildren,
      },
    ],
  });

  return Packer.toBlob(doc);
}
