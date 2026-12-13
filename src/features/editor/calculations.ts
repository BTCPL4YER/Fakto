import { DocumentData, DocumentTotals, StandardLineItem, TemplateConfig } from '../../types/document';

export function computeMaterialAmount(item: StandardLineItem): number {
  const qty = Number(item.quantity) || 0;
  const unitPrice = Number(item.unitPrice) || 0;
  return Math.round(qty * unitPrice);
}

export function computeLaborAmount(item: StandardLineItem, hasLaborColumn: boolean): number {
  if (!hasLaborColumn) return 0;
  return Math.round(Number(item.laborCost) || 0);
}

export function computeLineTotal(item: StandardLineItem, template: TemplateConfig): number {
  if (template.kind === 'fiche_depenses') {
    return Math.round(Number(item.unitPrice) || 0);
  }
  const material = computeMaterialAmount(item);
  const labor = computeLaborAmount(item, template.hasLaborColumn);
  return material + labor;
}

export function computeStockClosing(item: StandardLineItem): number {
  const open = Number(item.openingStock) || 0;
  const entries = Number(item.entries) || 0;
  const exits = Number(item.exits) || 0;
  return open + entries - exits;
}

export function computeDeliveryRemaining(item: StandardLineItem): number {
  const ordered = Number(item.orderedQty) || 0;
  const delivered = Number(item.deliveredQty) || 0;
  return Math.max(0, ordered - delivered);
}

export function computeDocumentTotals(data: DocumentData, template: TemplateConfig): DocumentTotals {
  let materialsSubtotal = 0;
  let laborSubtotal = 0;
  let totalOrderedQty = 0;
  let totalDeliveredQty = 0;
  let totalRemainingQty = 0;
  let totalClosingStock = 0;

  for (const item of data.items) {
    if (template.kind === 'fiche_depenses') {
      materialsSubtotal += Math.round(Number(item.unitPrice) || 0);
    } else if (template.kind === 'bon_livraison') {
      const ordered = Number(item.orderedQty) || 0;
      const delivered = Number(item.deliveredQty) || 0;
      totalOrderedQty += ordered;
      totalDeliveredQty += delivered;
      totalRemainingQty += Math.max(0, ordered - delivered);
    } else if (template.kind === 'fiche_stock') {
      totalClosingStock += computeStockClosing(item);
    } else {
      materialsSubtotal += computeMaterialAmount(item);
      laborSubtotal += computeLaborAmount(item, template.hasLaborColumn);
    }
  }

  const subtotal = materialsSubtotal + laborSubtotal;
  const additionalCharges = template.hasAdditionalCharges ? Math.round(Number(data.additionalCharges) || 0) : 0;
  const discount = template.hasAdditionalCharges ? Math.round(Number(data.discount) || 0) : 0;
  const finalTotal = Math.max(0, subtotal + additionalCharges - discount);

  const totalContract = Number(data.receipt.totalContractAmount) || 0;
  const received = Number(data.receipt.amountReceived) || 0;
  const receiptRemainingBalance = Math.max(0, totalContract - received);

  return {
    materialsSubtotal,
    laborSubtotal,
    subtotal,
    additionalCharges,
    discount,
    finalTotal,
    totalOrderedQty,
    totalDeliveredQty,
    totalRemainingQty,
    totalClosingStock,
    receiptRemainingBalance,
  };
}
