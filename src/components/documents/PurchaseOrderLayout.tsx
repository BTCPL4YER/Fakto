import React from 'react';
import { DocumentData, DocumentTotals, TemplateConfig } from '../../types/document';
import { computeLineTotal } from '../../features/editor/calculations';
import { formatFCFA } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/documentHelpers';

interface Props {
  data: DocumentData;
  template: TemplateConfig;
  totals: DocumentTotals;
}

export const PurchaseOrderLayout: React.FC<Props> = ({ data, template, totals }) => {
  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Procurement Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0F1E36]">
        <div className="flex items-center gap-3.5">
          {data.logoDataUrl && (
            <img
              src={data.logoDataUrl}
              alt={data.business.name}
              className="h-12 w-auto max-w-[110px] object-contain border border-[#E3DDD2] p-1 bg-white"
            />
          )}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1E3A8A]">
              Ordre d’Approvisionnement
            </p>
            <h1 className="text-[20px] font-bold tracking-tight text-[#0F1E36]">
              {data.title || template.defaultTitle}
            </h1>
          </div>
        </div>
        <div className="text-left sm:text-right font-mono text-[11px]">
          <p className="font-bold text-[13px] text-[#0F1E36]">Réf. {data.reference}</p>
          <p className="text-[#42526B]">Commandé le : {formatDisplayDate(data.issueDate)}</p>
          {data.deliveryDate && (
            <p className="text-[#14532D] font-semibold">
              Livraison souhaitée : {formatDisplayDate(data.deliveryDate)}
            </p>
          )}
        </div>
      </div>

      {/* Buyer vs Supplier Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
        <div className="border border-[#E3DDD2] p-3.5 bg-[#F9F7F3]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#42526B]">
            Acheteur / Donneur d’ordre
          </p>
          <p className="text-[13px] font-bold text-[#0F1E36] mt-1">{data.business.name}</p>
          <p className="text-[11px] text-[#42526B] mt-0.5">{data.business.address}</p>
          <p className="text-[11px] text-[#42526B]">{data.business.phone} · {data.business.email}</p>
          {data.business.nineaOrRc && (
            <p className="text-[10px] font-mono text-[#42526B] mt-1">{data.business.nineaOrRc}</p>
          )}
        </div>

        <div className="border border-[#1E3A8A]/25 p-3.5 bg-white">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#1E3A8A]">
            Fournisseur Destinataire
          </p>
          <p className="text-[13px] font-bold text-[#0F1E36] mt-1">{data.client.name}</p>
          <p className="text-[11px] text-[#42526B] mt-0.5">{data.client.address}</p>
          <p className="text-[11px] text-[#42526B]">
            {[data.client.phone, data.client.email].filter(Boolean).join(' · ')}
          </p>
          {data.client.nineaOrRc && (
            <p className="text-[10px] font-mono text-[#42526B] mt-1">{data.client.nineaOrRc}</p>
          )}
        </div>
      </div>

      {/* Delivery Destination Strip */}
      <div className="border border-[#E3DDD2] bg-[#FBF9F5] px-4 py-2.5 mb-5 flex flex-wrap justify-between gap-3 text-[11px]">
        <div>
          <span className="text-[#42526B]">Lieu de livraison : </span>
          <strong className="text-[#0F1E36]">{data.deliveryAddress || data.projectOrSite}</strong>
        </div>
        {data.linkedReference && (
          <div>
            <span className="text-[#42526B]">Affectation : </span>
            <strong className="text-[#0F1E36]">{data.linkedReference}</strong>
          </div>
        )}
      </div>

      {/* Ordered Items */}
      <div className="overflow-x-auto border border-[#E3DDD2]">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#F1EDE5] text-[#0F1E36] border-b border-[#0F1E36]/20 text-left">
              <th className="py-2.5 px-2.5 font-semibold w-10 text-center">N°</th>
              <th className="py-2.5 px-3 font-semibold">Article / Matériau commandé</th>
              {template.hasUnitColumn && (
                <th className="py-2.5 px-2.5 font-semibold text-center w-16">U</th>
              )}
              <th className="py-2.5 px-2.5 font-semibold text-right w-20">Qté</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-28">Prix unitaire</th>
              <th className="py-2.5 px-3 font-semibold text-right w-28">Montant</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3DDD2]">
            {data.items.map((item, idx) => (
              <tr key={item.id} className="bg-white">
                <td className="py-2.5 px-2.5 text-center font-mono text-[#42526B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </td>
                <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{item.designation}</td>
                {template.hasUnitColumn && (
                  <td className="py-2.5 px-2.5 text-center font-mono">{item.unit}</td>
                )}
                <td className="py-2.5 px-2.5 text-right font-mono tabular-nums font-semibold">
                  {item.quantity}
                </td>
                <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">
                  {formatFCFA(item.unitPrice)}
                </td>
                <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">
                  {formatFCFA(computeLineTotal(item, template))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Procurement Summary & Authorization */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 mt-5">
        <div className="sm:col-span-7 space-y-2 text-[11px]">
          {data.paymentDetails && (
            <p>
              <strong className="text-[#0F1E36]">Conditions de règlement : </strong>
              <span className="text-[#42526B]">{data.paymentDetails}</span>
            </p>
          )}
          {data.notes && (
            <p>
              <strong className="text-[#0F1E36]">Instructions réception chantier : </strong>
              <span className="text-[#42526B]">{data.notes}</span>
            </p>
          )}
          {data.terms && (
            <p className="text-[#42526B]">{data.terms}</p>
          )}
        </div>

        <div className="sm:col-span-5 border border-[#E3DDD2] bg-[#F9F7F3] p-3.5 space-y-1.5 text-[11px]">
          <div className="flex justify-between">
            <span className="text-[#42526B]">Total marchandises</span>
            <span className="font-mono tabular-nums">{formatFCFA(totals.materialsSubtotal)}</span>
          </div>
          {totals.additionalCharges > 0 && (
            <div className="flex justify-between">
              <span className="text-[#42526B]">{data.additionalChargesLabel || 'Livraison'}</span>
              <span className="font-mono tabular-nums">{formatFCFA(totals.additionalCharges)}</span>
            </div>
          )}
          <div className="flex justify-between pt-2 border-t border-[#0F1E36]/15 font-bold text-[13px] text-[#0F1E36]">
            <span>Total Commande</span>
            <span className="font-mono tabular-nums">{formatFCFA(totals.finalTotal)}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-8 mt-8 pt-4 border-t border-[#E3DDD2] text-[11px]">
        <div>
          <p className="font-semibold">{data.signatoryLeftLabel || 'Responsable Achats'}</p>
          <p className="text-[10px] text-[#42526B] mt-8">Date et signature</p>
        </div>
        <div className="text-right">
          <p className="font-semibold">{data.signatoryRightLabel || 'Visa Direction'}</p>
          <p className="text-[10px] text-[#42526B] mt-8">Cachet autorisé</p>
        </div>
      </div>
    </div>
  );
};
