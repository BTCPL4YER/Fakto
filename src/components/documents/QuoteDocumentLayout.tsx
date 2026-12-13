import React from 'react';
import { DocumentData, DocumentTotals, TemplateConfig } from '../../types/document';
import { computeLaborAmount, computeLineTotal } from '../../features/editor/calculations';
import { formatFCFA } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/documentHelpers';

interface Props {
  data: DocumentData;
  template: TemplateConfig;
  totals: DocumentTotals;
}

export const QuoteDocumentLayout: React.FC<Props> = ({ data, template, totals }) => {
  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Project Dossier Header */}
      <div className="border-b-2 border-[#14532D] pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-start gap-4">
          {data.logoDataUrl && (
            <img
              src={data.logoDataUrl}
              alt={data.business.name}
              className="h-14 w-auto max-w-[120px] object-contain border border-[#E3DDD2] p-1 bg-white"
            />
          )}
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#14532D]">
              Proposition Technique & Financière
            </span>
            <h1 className="text-[21px] font-bold tracking-tight text-[#0F1E36] mt-0.5">
              {data.title || template.defaultTitle}
            </h1>
            <p className="text-[12px] font-semibold text-[#0F1E36] mt-1">{data.business.name}</p>
            <p className="text-[11px] text-[#42526B]">
              {data.business.address} · {data.business.phone}
            </p>
          </div>
        </div>

        <div className="border border-[#E3DDD2] bg-[#F9F7F3] px-3.5 py-2.5 text-[11px] shrink-0">
          <div className="flex justify-between gap-6">
            <span className="text-[#42526B]">N° Devis</span>
            <span className="font-mono font-bold text-[#0F1E36]">{data.reference}</span>
          </div>
          <div className="flex justify-between gap-6 mt-1">
            <span className="text-[#42526B]">Date</span>
            <span className="font-mono">{formatDisplayDate(data.issueDate)}</span>
          </div>
          {data.dueDateOrValidity && (
            <div className="flex justify-between gap-6 mt-1">
              <span className="text-[#42526B]">Validité</span>
              <span className="font-medium text-[#14532D]">{data.dueDateOrValidity}</span>
            </div>
          )}
        </div>
      </div>

      {/* Project & Client Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 my-5">
        <div className="sm:col-span-7 border border-[#E3DDD2] bg-[#FBF9F5] p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#14532D]">
            Objet du devis & Lieu d’exécution
          </p>
          <p className="text-[13px] font-semibold text-[#0F1E36] mt-1">
            {data.projectOrSite || 'Travaux selon descriptif ci-dessous'}
          </p>
          {data.deliveryAddress && (
            <p className="text-[11px] text-[#42526B] mt-1">Site : {data.deliveryAddress}</p>
          )}
          {data.deliveryDate && (
            <p className="text-[11px] text-[#0F1E36] mt-1 font-medium">{data.deliveryDate}</p>
          )}
        </div>

        <div className="sm:col-span-5 border border-[#E3DDD2] bg-white p-3.5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#42526B]">
            À l’attention de ({template.counterpartyLabel})
          </p>
          <p className="text-[13px] font-semibold text-[#0F1E36] mt-1">{data.client.name}</p>
          {data.client.address && <p className="text-[11px] text-[#42526B] mt-0.5">{data.client.address}</p>}
          <p className="text-[11px] text-[#42526B] mt-0.5">
            {[data.client.phone, data.client.email].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>

      {/* Breakdown Table */}
      <div className="overflow-x-auto border border-[#E3DDD2]">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#14532D] text-white text-left">
              <th className="py-2.5 px-2.5 font-semibold w-9 text-center">N°</th>
              <th className="py-2.5 px-3 font-semibold">Description des travaux / postes</th>
              {template.hasUnitColumn && (
                <th className="py-2.5 px-2.5 font-semibold text-center w-14">U</th>
              )}
              <th className="py-2.5 px-2.5 font-semibold text-right w-14">Qté</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-24">P.U. Matériaux</th>
              {template.hasLaborColumn && (
                <th className="py-2.5 px-2.5 font-semibold text-right w-24">Main-d’œuvre</th>
              )}
              <th className="py-2.5 px-3 font-semibold text-right w-28">Total Poste</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3DDD2]">
            {data.items.map((item, idx) => (
              <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F9F7F3]/70' : 'bg-white'}>
                <td className="py-2.5 px-2.5 text-center font-mono text-[#42526B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </td>
                <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{item.designation}</td>
                {template.hasUnitColumn && (
                  <td className="py-2.5 px-2.5 text-center font-mono">{item.unit}</td>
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
                <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">
                  {formatFCFA(computeLineTotal(item, template))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Estimate Summary Cards (Materials vs Labor vs Final Estimate) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-5">
        <div className="border border-[#E3DDD2] p-3 bg-[#F9F7F3]">
          <p className="text-[10px] uppercase tracking-[0.1em] text-[#42526B]">Part Matériaux / Fournitures</p>
          <p className="text-[14px] font-mono font-semibold tabular-nums text-[#0F1E36] mt-1">
            {formatFCFA(totals.materialsSubtotal)}
          </p>
        </div>
        {template.hasLaborColumn && (
          <div className="border border-[#E3DDD2] p-3 bg-[#F9F7F3]">
            <p className="text-[10px] uppercase tracking-[0.1em] text-[#42526B]">Part Main-d’œuvre</p>
            <p className="text-[14px] font-mono font-semibold tabular-nums text-[#0F1E36] mt-1">
              {formatFCFA(totals.laborSubtotal)}
            </p>
          </div>
        )}
        <div
          className={`border border-[#14532D] p-3 bg-[#14532D] text-white ${
            !template.hasLaborColumn ? 'sm:col-span-2' : ''
          }`}
        >
          <p className="text-[10px] uppercase tracking-[0.1em] text-white/80">Total Estimé du Devis</p>
          <p className="text-[16px] font-mono font-bold tabular-nums mt-1">
            {formatFCFA(totals.finalTotal)}
          </p>
        </div>
      </div>

      {(totals.additionalCharges > 0 || totals.discount > 0) && (
        <div className="flex flex-wrap gap-6 text-[11px] text-[#42526B] mb-4 px-1">
          {totals.additionalCharges > 0 && (
            <span>
              {data.additionalChargesLabel || 'Frais additionnels'} :{' '}
              <strong className="font-mono text-[#0F1E36]">{formatFCFA(totals.additionalCharges)}</strong>
            </span>
          )}
          {totals.discount > 0 && (
            <span>
              Remise commerciale :{' '}
              <strong className="font-mono text-[#14532D]">-{formatFCFA(totals.discount)}</strong>
            </span>
          )}
        </div>
      )}

      {/* Terms & Customer Approval Block */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 border-t border-[#E3DDD2] pt-4 text-[11px]">
        <div className="sm:col-span-7 space-y-2">
          {data.paymentDetails && (
            <p>
              <strong className="text-[#0F1E36]">Échéancier de paiement : </strong>
              <span className="text-[#42526B]">{data.paymentDetails}</span>
            </p>
          )}
          {data.terms && (
            <p>
              <strong className="text-[#0F1E36]">Conditions générales : </strong>
              <span className="text-[#42526B]">{data.terms}</span>
            </p>
          )}
          {data.notes && (
            <p>
              <strong className="text-[#0F1E36]">Observations techniques : </strong>
              <span className="text-[#42526B]">{data.notes}</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-5 border border-dashed border-[#0F1E36]/35 p-3.5 bg-[#FBF9F5]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0F1E36]">
            {data.signatoryRightLabel || 'Bon pour accord — Client'}
          </p>
          <p className="text-[10px] text-[#42526B] mt-1">
            Date : ____ / ____ / 202__ · Signature précédée de la mention « Bon pour accord »
          </p>
          <div className="h-12" />
          <p className="text-[10px] text-[#42526B] border-t border-[#E3DDD2] pt-1.5">
            {data.signatoryLeftLabel} : {data.business.name}
          </p>
        </div>
      </div>
    </div>
  );
};
