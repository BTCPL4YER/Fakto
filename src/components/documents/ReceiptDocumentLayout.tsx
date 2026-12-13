import React from 'react';
import { DocumentData, DocumentTotals, TemplateConfig } from '../../types/document';
import { formatFCFA } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/documentHelpers';

interface Props {
  data: DocumentData;
  template: TemplateConfig;
  totals: DocumentTotals;
}

export const ReceiptDocumentLayout: React.FC<Props> = ({ data, totals }) => {
  const r = data.receipt;

  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Compact Voucher Frame */}
      <div className="border-2 border-[#0F1E36] p-5 sm:p-7 bg-[#FDFCF9]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#0F1E36]/20">
          <div className="flex items-center gap-3">
            {data.logoDataUrl && (
              <img
                src={data.logoDataUrl}
                alt={data.business.name}
                className="h-11 w-auto max-w-[100px] object-contain border border-[#E3DDD2] p-1 bg-white"
              />
            )}
            <div>
              <h2 className="text-[15px] font-bold text-[#0F1E36]">{data.business.name}</h2>
              <p className="text-[11px] text-[#42526B]">
                {data.business.address} · {data.business.phone}
              </p>
              {data.business.nineaOrRc && (
                <p className="text-[10px] font-mono text-[#42526B]">{data.business.nineaOrRc}</p>
              )}
            </div>
          </div>

          <div className="sm:text-right">
            <h1 className="text-[18px] font-bold tracking-[0.06em] uppercase text-[#0F1E36]">
              {data.title || 'REÇU DE PAIEMENT'}
            </h1>
            <p className="font-mono text-[12px] font-semibold text-[#14532D] mt-0.5">
              N° {data.reference}
            </p>
            <p className="text-[11px] text-[#42526B]">
              {r.location || 'Dakar'}, le {formatDisplayDate(data.issueDate)}
            </p>
          </div>
        </div>

        {/* Highlighted Amount Box */}
        <div className="my-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#0F1E36] text-white px-5 py-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.14em] text-white/75">
              Montant reçu (Bon pour quittance)
            </p>
            <p className="text-[12px] text-white/90 mt-0.5">
              Mode de règlement : <strong>{r.paymentMethod || 'Espèces'}</strong>
            </p>
          </div>
          <div className="text-left sm:text-right">
            <p className="font-mono text-[22px] font-bold tabular-nums tracking-tight">
              {formatFCFA(r.amountReceived)}
            </p>
          </div>
        </div>

        {/* Voucher Lines */}
        <div className="space-y-3 border border-[#E3DDD2] bg-white p-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 pb-2.5 border-b border-[#E3DDD2]">
            <span className="sm:col-span-4 text-[11px] uppercase tracking-[0.08em] text-[#42526B]">
              Reçu de
            </span>
            <span className="sm:col-span-8 text-[13px] font-semibold text-[#0F1E36]">
              {r.receivedFrom || data.client.name}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 pb-2.5 border-b border-[#E3DDD2]">
            <span className="sm:col-span-4 text-[11px] uppercase tracking-[0.08em] text-[#42526B]">
              Motif du paiement
            </span>
            <span className="sm:col-span-8 text-[12px] text-[#0F1E36]">
              {r.purpose || 'Règlement de facture / prestation'}
            </span>
          </div>

          {data.linkedReference && (
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-1 pb-2.5 border-b border-[#E3DDD2]">
              <span className="sm:col-span-4 text-[11px] uppercase tracking-[0.08em] text-[#42526B]">
                Document associé
              </span>
              <span className="sm:col-span-8 font-mono text-[12px] text-[#0F1E36]">
                {data.linkedReference}
              </span>
            </div>
          )}

          {/* Balance Tracking */}
          {r.totalContractAmount > 0 && (
            <div className="grid grid-cols-3 gap-3 pt-1">
              <div className="bg-[#F9F7F3] px-3 py-2 border border-[#E3DDD2]">
                <p className="text-[10px] text-[#42526B]">Montant total</p>
                <p className="font-mono font-semibold tabular-nums mt-0.5">
                  {formatFCFA(r.totalContractAmount)}
                </p>
              </div>
              <div className="bg-[#F9F7F3] px-3 py-2 border border-[#E3DDD2]">
                <p className="text-[10px] text-[#42526B]">Montant versé</p>
                <p className="font-mono font-semibold tabular-nums text-[#14532D] mt-0.5">
                  {formatFCFA(r.amountReceived)}
                </p>
              </div>
              <div className="bg-[#F9F7F3] px-3 py-2 border border-[#E3DDD2]">
                <p className="text-[10px] text-[#42526B]">Reste à payer</p>
                <p className="font-mono font-semibold tabular-nums text-[#9A3412] mt-0.5">
                  {formatFCFA(totals.receiptRemainingBalance)}
                </p>
              </div>
            </div>
          )}
        </div>

        {data.notes && (
          <p className="text-[11px] text-[#42526B] mt-4 italic">{data.notes}</p>
        )}

        <div className="grid grid-cols-2 gap-8 mt-6 pt-4 border-t border-[#E3DDD2] text-[11px]">
          <div>
            <p className="font-semibold">{data.signatoryLeftLabel || 'Signature du Payeur'}</p>
            <div className="h-10" />
          </div>
          <div className="text-right">
            <p className="font-semibold">{data.signatoryRightLabel || 'Cachet & Signature Caissier'}</p>
            <div className="h-10" />
          </div>
        </div>
      </div>
    </div>
  );
};
