import React from 'react';
import { DocumentData, DocumentTotals, TemplateConfig } from '../../types/document';
import { computeDeliveryRemaining } from '../../features/editor/calculations';
import { formatDisplayDate } from '../../utils/documentHelpers';

interface Props {
  data: DocumentData;
  template: TemplateConfig;
  totals: DocumentTotals;
}

export const DeliveryNoteLayout: React.FC<Props> = ({ data, template, totals }) => {
  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Logistics Header */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b border-[#0F1E36]/20">
        <div className="flex items-start gap-3.5">
          {data.logoDataUrl && (
            <img
              src={data.logoDataUrl}
              alt={data.business.name}
              className="h-12 w-auto max-w-[110px] object-contain border border-[#E3DDD2] p-1 bg-white"
            />
          )}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#14532D]">
              Bordereau de Contrôle & Réception
            </p>
            <h1 className="text-[20px] font-bold tracking-tight text-[#0F1E36]">
              {data.title || template.defaultTitle}
            </h1>
            <p className="text-[11px] text-[#42526B] mt-0.5">
              Expédié par <strong className="text-[#0F1E36]">{data.business.name}</strong>
            </p>
          </div>
        </div>

        <div className="border border-[#E3DDD2] bg-[#F9F7F3] px-3.5 py-2.5 text-[11px] font-mono shrink-0">
          <p>
            <span className="text-[#42526B]">N° BL : </span>
            <strong>{data.reference}</strong>
          </p>
          {data.linkedReference && (
            <p className="mt-0.5">
              <span className="text-[#42526B]">Réf. Commande : </span>
              <span>{data.linkedReference}</span>
            </p>
          )}
          <p className="mt-0.5">
            <span className="text-[#42526B]">Date livraison : </span>
            <span>{formatDisplayDate(data.deliveryDate || data.issueDate)}</span>
          </p>
        </div>
      </div>

      {/* Sender / Recipient & Site */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
        <div className="border border-[#E3DDD2] p-3.5 bg-white">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#42526B]">
            Expéditeur
          </p>
          <p className="font-semibold text-[13px] mt-1">{data.business.name}</p>
          <p className="text-[11px] text-[#42526B]">{data.business.address}</p>
          <p className="text-[11px] text-[#42526B]">{data.business.phone}</p>
        </div>

        <div className="border border-[#E3DDD2] p-3.5 bg-[#FBF9F5]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#14532D]">
            Destinataire & Adresse de Livraison
          </p>
          <p className="font-semibold text-[13px] mt-1">{data.client.name}</p>
          <p className="text-[11px] text-[#0F1E36] font-medium mt-0.5">
            {data.deliveryAddress || data.client.address}
          </p>
          <p className="text-[11px] text-[#42526B]">{data.client.phone}</p>
        </div>
      </div>

      {/* Delivery Quantity Verification Table (No Prices) */}
      <div className="overflow-x-auto border border-[#0F1E36]/20">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#0F1E36] text-white text-left">
              <th className="py-2.5 px-2.5 font-semibold w-9 text-center">N°</th>
              <th className="py-2.5 px-3 font-semibold">Désignation des marchandises</th>
              <th className="py-2.5 px-2.5 font-semibold text-center w-16">Unité (U)</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-20">Qté Cmd.</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-20">Qté Livrée</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-20">Reste</th>
              <th className="py-2.5 px-3 font-semibold w-44">Observations / Contrôle</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3DDD2]">
            {data.items.map((item, idx) => {
              const remaining = computeDeliveryRemaining(item);
              const ordered = Number(item.orderedQty) || 0;
              const delivered = Number(item.deliveredQty) || 0;
              return (
                <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F9F7F3]/60' : 'bg-white'}>
                  <td className="py-2.5 px-2.5 text-center font-mono text-[#42526B] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{item.designation}</td>
                  <td className="py-2.5 px-2.5 text-center font-mono">{item.unit}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">{ordered}</td>
                  <td className="py-2.5 px-2.5 text-right font-mono tabular-nums font-bold text-[#14532D]">
                    {delivered}
                  </td>
                  <td
                    className={`py-2.5 px-2.5 text-right font-mono tabular-nums font-semibold ${
                      remaining > 0 ? 'text-[#9A3412]' : 'text-[#42526B]'
                    }`}
                  >
                    {remaining}
                  </td>
                  <td className="py-2.5 px-3 text-[11px] text-[#42526B]">
                    {item.remark || (remaining === 0 ? 'Conforme' : 'Reliquat à livrer')}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-3 gap-3 my-4 text-[11px]">
        <div className="border border-[#E3DDD2] bg-[#F9F7F3] px-3 py-2 flex justify-between">
          <span className="text-[#42526B]">Total commandé</span>
          <strong className="font-mono tabular-nums">{totals.totalOrderedQty}</strong>
        </div>
        <div className="border border-[#E3DDD2] bg-[#F9F7F3] px-3 py-2 flex justify-between">
          <span className="text-[#42526B]">Total livré</span>
          <strong className="font-mono tabular-nums text-[#14532D]">{totals.totalDeliveredQty}</strong>
        </div>
        <div className="border border-[#E3DDD2] bg-[#F9F7F3] px-3 py-2 flex justify-between">
          <span className="text-[#42526B]">Reste à livrer</span>
          <strong className="font-mono tabular-nums text-[#9A3412]">{totals.totalRemainingQty}</strong>
        </div>
      </div>

      {data.notes && (
        <p className="text-[11px] text-[#42526B] border border-[#E3DDD2] p-3 bg-white">
          <strong className="text-[#0F1E36]">Réserves / Notes : </strong>
          {data.notes}
        </p>
      )}

      {/* Dual Sign-off */}
      <div className="grid grid-cols-2 gap-6 mt-6">
        <div className="border border-[#E3DDD2] p-3.5">
          <p className="font-semibold text-[11px] text-[#0F1E36]">
            {data.signatoryLeftLabel || 'Signature Livreur / Transporteur'}
          </p>
          <p className="text-[10px] text-[#42526B] mt-1">Heure de départ / Nom du chauffeur :</p>
          <div className="h-12" />
        </div>
        <div className="border border-[#14532D]/40 bg-[#FBF9F5] p-3.5">
          <p className="font-semibold text-[11px] text-[#14532D]">
            {data.signatoryRightLabel || 'Reçu conforme — Réceptionnaire'}
          </p>
          <p className="text-[10px] text-[#42526B] mt-1">Date, heure, signature & cachet chantier :</p>
          <div className="h-12" />
        </div>
      </div>
    </div>
  );
};
