import React, { useMemo } from 'react';
import { DocumentData, TemplateConfig } from '../types/document';
import { computeDocumentTotals } from '../features/editor/calculations';
import { InvoiceDocumentLayout } from './documents/InvoiceDocumentLayout';
import { QuoteDocumentLayout } from './documents/QuoteDocumentLayout';
import { PurchaseOrderLayout } from './documents/PurchaseOrderLayout';
import { DeliveryNoteLayout } from './documents/DeliveryNoteLayout';
import { ReceiptDocumentLayout } from './documents/ReceiptDocumentLayout';
import { TechnicalScheduleLayout } from './documents/TechnicalScheduleLayout';
import { LedgerSheetLayout } from './documents/LedgerSheetLayout';

interface DocumentPreviewProps {
  data: DocumentData;
  template: TemplateConfig;
  className?: string;
}

export const DocumentPreview: React.FC<DocumentPreviewProps> = ({ data, template, className = '' }) => {
  const totals = useMemo(() => computeDocumentTotals(data, template), [data, template]);

  const renderLayout = () => {
    switch (template.kind) {
      case 'facture':
      case 'facture_proforma':
        return <InvoiceDocumentLayout data={data} template={template} totals={totals} />;
      case 'devis':
        return <QuoteDocumentLayout data={data} template={template} totals={totals} />;
      case 'bon_commande':
        return <PurchaseOrderLayout data={data} template={template} totals={totals} />;
      case 'bon_livraison':
        return <DeliveryNoteLayout data={data} template={template} totals={totals} />;
      case 'recu':
        return <ReceiptDocumentLayout data={data} template={template} totals={totals} />;
      case 'liste_materiaux':
      case 'metre_travaux':
        return <TechnicalScheduleLayout data={data} template={template} totals={totals} />;
      case 'fiche_stock':
      case 'fiche_depenses':
        return <LedgerSheetLayout data={data} template={template} totals={totals} />;
      default:
        return <InvoiceDocumentLayout data={data} template={template} totals={totals} />;
    }
  };

  return (
    <div
      className={`print-sheet bg-white border border-[#E3DDD2] shadow-[0_2px_20px_rgba(15,30,54,0.05)] p-5 sm:p-8 ${className}`}
    >
      {renderLayout()}
    </div>
  );
};
