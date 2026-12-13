import React from 'react';
import { DocumentData, DocumentTotals, TemplateConfig } from '../../types/document';
import { computeLaborAmount, computeLineTotal, computeMaterialAmount } from '../../features/editor/calculations';
import { formatFCFA } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/documentHelpers';

interface Props {
  data: DocumentData;
  template: TemplateConfig;
  totals: DocumentTotals;
}

export const InvoiceDocumentLayout: React.FC<Props> = ({ data, template, totals }) => {
  const isProforma = template.kind === 'facture_proforma';

  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Proforma Top Classification Banner */}
      {isProforma && (
        <div className="mb-5 border border-[#1E3A8A]/30 bg-[#1E3A8A]/5 px-4 py-2 text-center">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-[#1E3A8A]">
            Document Proforma · Offre commerciale préparatoire — Ne tient pas lieu de facture définitive
          </p>
        </div>
      )}

      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6 pb-6 border-b border-[#0F1E36]/15">
        <div className="flex items-start gap-4">
          {data.logoDataUrl && (
            <img
              src={data.logoDataUrl}
              alt={data.business.name}
              className="h-14 w-auto max-w-[120px] object-contain border border-[#E3DDD2] p-1 bg-white"
            />
          )}
          <div>
            <h2 className="text-[17px] font-bold tracking-tight text-[#0F1E36]">
              {data.business.name || 'Votre Entreprise'}
            </h2>
            {data.business.nineaOrRc && (
              <p className="text-[11px] font-mono text-[#42526B] mt-0.5">{data.business.nineaOrRc}</p>
            )}
            <p className="text-[11px] text-[#42526B] mt-1">{data.business.address}</p>
            <p className="text-[11px] text-[#42526B]">
              {[data.business.phone, data.business.email].filter(Boolean).join(' · ')}
            </p>
          </div>
        </div>

        <div className="sm:text-right shrink-0">
          <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#14532D]">
            {isProforma ? 'Offre Commerciale' : 'Pièce Comptable'}
          </p>
          <h1 className="text-[20px] font-bold tracking-tight text-[#0F1E36] mt-0.5">
            {data.title || template.defaultTitle}
          </h1>
          <div className="mt-2 inline-grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] text-left sm:text-right border border-[#E3DDD2] bg-[#F9F7F3] px-3 py-2">
            <span className="text-[#42526B]">Référence</span>
            <span className="font-mono font-semibold text-[#0F1E36]">{data.reference}</span>
            <span className="text-[#42526B]">Date d’émission</span>
            <span className="font-mono">{formatDisplayDate(data.issueDate)}</span>
            {data.dueDateOrValidity && (
              <>
                <span className="text-[#42526B]">{isProforma ? 'Validité' : 'Échéance'}</span>
                <span className="font-mono">{formatDisplayDate(data.dueDateOrValidity)}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Client & Project Block */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
        <div className="border border-[#E3DDD2] p-3.5 bg-[#FBF9F5]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#42526B]">
            {template.counterpartyLabel}
          </p>
          <p className="font-semibold text-[13px] text-[#0F1E36] mt-1">{data.client.name}</p>
          {data.client.address && <p className="text-[11px] text-[#42526B] mt-0.5">{data.client.address}</p>}
          {(data.client.phone || data.client.email) && (
            <p className="text-[11px] text-[#42526B] mt-0.5">
              {[data.client.phone, data.client.email].filter(Boolean).join(' · ')}
            </p>
          )}
          {data.client.nineaOrRc && (
            <p className="text-[10px] font-mono text-[#42526B] mt-1">{data.client.nineaOrRc}</p>
          )}
        </div>

        <div className="border border-[#E3DDD2] p-3.5 bg-white">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#42526B]">
            Objet & Références
          </p>
          {data.projectOrSite && (
            <p className="text-[12px] font-medium text-[#0F1E36] mt-1">{data.projectOrSite}</p>
          )}
          {data.linkedReference && (
            <p className="text-[11px] text-[#42526B] mt-1">
              Réf. liée : <span className="font-mono text-[#0F1E36]">{data.linkedReference}</span>
            </p>
          )}
          {data.deliveryDate && (
            <p className="text-[11px] text-[#42526B] mt-0.5">{data.deliveryDate}</p>
          )}
        </div>
      </div>

      {/* Itemized Table */}
      <div className="overflow-x-auto border border-[#0F1E36]/15">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#0F1E36] text-white text-left">
              <th className="py-2.5 px-2.5 font-semibold w-9 text-center">N°</th>
              <th className="py-2.5 px-3 font-semibold">Désignation</th>
              {template.hasUnitColumn && (
                <th className="py-2.5 px-2.5 font-semibold text-center w-16">U</th>
              )}
              <th className="py-2.5 px-2.5 font-semibold text-right w-16">Qté</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-24">P.U.</th>
              {template.hasLaborColumn && (
                <th className="py-2.5 px-2.5 font-semibold text-right w-24">Main-d’œuvre</th>
              )}
              <th className="py-2.5 px-3 font-semibold text-right w-28">Montant</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3DDD2]">
            {data.items.map((item, idx) => {
              const lineTotal = computeLineTotal(item, template);
              return (
                <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F9F7F3]/60' : 'bg-white'}>
                  <td className="py-2.5 px-2.5 text-center font-mono text-[#42526B] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{item.designation || '—'}</td>
                  {template.hasUnitColumn && (
                    <td className="py-2.5 px-2.5 text-center font-mono text-[#0F1E36]">{item.unit}</td>
                  )}
                  <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">{item.quantity}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">
                    {formatFCFA(item.unitPrice)}
                  </td>
                  {template.hasLaborColumn && (
                    <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-[#42526B]">
                      {formatFCFA(computeLaborAmount(item, true))}
                    </td>
                  )}
                  <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums text-[#0F1E36]">
                    {formatFCFA(lineTotal)}
                  </td>
                </tr>
              );
            })}
            {data.items.length === 0 && (
              <tr>
                <td
                  colSpan={5 + (template.hasUnitColumn ? 1 : 0) + (template.hasLaborColumn ? 1 : 0)}
                  className="py-6 text-center text-[#42526B]"
                >
                  Aucune ligne ajoutée.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Totals & Payment Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 mt-5 items-start">
        <div className="sm:col-span-7 space-y-3">
          {data.paymentDetails && (
            <div className="border border-[#E3DDD2] bg-[#F9F7F3] p-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#42526B]">
                Modalités de règlement
              </p>
              <p className="text-[11px] text-[#0F1E36] mt-1">{data.paymentDetails}</p>
            </div>
          )}
          {data.notes && (
            <div className="text-[11px] text-[#42526B]">
              <span className="font-semibold text-[#0F1E36]">Notes : </span>
              {data.notes}
            </div>
          )}
          {isProforma && data.terms && (
            <div className="text-[11px] text-[#1E3A8A]">
              <span className="font-semibold">Conditions : </span>
              {data.terms}
            </div>
          )}
        </div>

        <div className="sm:col-span-5 border border-[#0F1E36]/20 bg-white">
          <div className="divide-y divide-[#E3DDD2] text-[11px]">
            <div className="flex justify-between px-3.5 py-2">
              <span className="text-[#42526B]">
                {template.hasLaborColumn ? 'Sous-total fournitures' : 'Sous-total HT'}
              </span>
              <span className="font-mono tabular-nums font-medium">
                {formatFCFA(totals.materialsSubtotal)}
              </span>
            </div>
            {template.hasLaborColumn && (
              <div className="flex justify-between px-3.5 py-2">
                <span className="text-[#42526B]">Total main-d’œuvre</span>
                <span className="font-mono tabular-nums font-medium">
                  {formatFCFA(totals.laborSubtotal)}
                </span>
              </div>
            )}
            {totals.additionalCharges > 0 && (
              <div className="flex justify-between px-3.5 py-2">
                <span className="text-[#42526B] truncate pr-2">
                  {data.additionalChargesLabel || 'Frais annexes'}
                </span>
                <span className="font-mono tabular-nums font-medium">
                  {formatFCFA(totals.additionalCharges)}
                </span>
              </div>
            )}
            {totals.discount > 0 && (
              <div className="flex justify-between px-3.5 py-2 text-[#14532D]">
                <span>Remise accordée</span>
                <span className="font-mono tabular-nums font-medium">
                  -{formatFCFA(totals.discount)}
                </span>
              </div>
            )}
            <div className="flex justify-between items-center px-3.5 py-3 bg-[#0F1E36] text-white">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em]">
                {isProforma ? 'Total Proforma' : 'Net à payer'}
              </span>
              <span className="font-mono text-[14px] font-bold tabular-nums">
                {formatFCFA(totals.finalTotal)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Signatures */}
      <div className="grid grid-cols-2 gap-8 mt-8 pt-4 border-t border-[#E3DDD2] text-[11px]">
        <div>
          <p className="font-semibold text-[#0F1E36]">{data.signatoryLeftLabel}</p>
          <p className="text-[10px] text-[#42526B] mt-8">Cachet et signature</p>
        </div>
        <div className="text-right">
          <p className="font-semibold text-[#0F1E36]">{data.signatoryRightLabel}</p>
          <p className="text-[10px] text-[#42526B] mt-8">
            {isProforma ? 'Bon pour commande & cachet' : 'Signature pour réception'}
          </p>
        </div>
      </div>
    </div>
  );
};
