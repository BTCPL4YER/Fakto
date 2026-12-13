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

export const TechnicalScheduleLayout: React.FC<Props> = ({ data, template, totals }) => {
  const isMetre = template.kind === 'metre_travaux';

  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Technical Header */}
      <div className="border-b border-[#0F1E36] pb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="flex items-start gap-3.5">
          {data.logoDataUrl && (
            <img
              src={data.logoDataUrl}
              alt={data.business.name}
              className="h-12 w-auto max-w-[110px] object-contain border border-[#E3DDD2] p-1 bg-white"
            />
          )}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#1E3A8A]">
              {isMetre ? 'Relevé Quantitatif & Estimatif' : 'Nomenclature Technique'}
            </p>
            <h1 className="text-[19px] font-bold tracking-tight text-[#0F1E36]">
              {data.title || template.defaultTitle}
            </h1>
            <p className="text-[11px] text-[#42526B] mt-0.5">
              {data.business.name} · {data.business.phone}
            </p>
          </div>
        </div>

        <div className="font-mono text-[11px] sm:text-right">
          <p className="font-bold">Réf. {data.reference}</p>
          <p className="text-[#42526B]">Date : {formatDisplayDate(data.issueDate)}</p>
          {data.linkedReference && <p className="text-[#42526B]">{data.linkedReference}</p>}
        </div>
      </div>

      {/* Site Information Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-4 border border-[#E3DDD2] bg-[#F9F7F3] p-3.5 text-[11px]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[#42526B] block">
            Chantier / Projet
          </span>
          <strong className="text-[12px] text-[#0F1E36]">{data.projectOrSite}</strong>
          {data.deliveryAddress && <p className="text-[#42526B] mt-0.5">{data.deliveryAddress}</p>}
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-[0.1em] text-[#42526B] block">
            {template.counterpartyLabel}
          </span>
          <strong className="text-[12px] text-[#0F1E36]">{data.client.name}</strong>
          <p className="text-[#42526B] mt-0.5">
            {[data.client.address, data.client.phone].filter(Boolean).join(' · ')}
          </p>
        </div>
      </div>

      {/* Schedule Table */}
      <div className="overflow-x-auto border border-[#0F1E36]/20">
        <table className="w-full border-collapse text-[11px]">
          <thead>
            <tr className="bg-[#0F1E36] text-white text-left">
              <th className="py-2.5 px-2.5 font-semibold w-9 text-center">N°</th>
              <th className="py-2.5 px-3 font-semibold">
                {isMetre ? 'Corps d’état / Désignation' : 'Désignation du matériel'}
              </th>
              {isMetre && <th className="py-2.5 px-2.5 font-semibold w-32">Dimensions / Détail</th>}
              <th className="py-2.5 px-2.5 font-semibold text-center w-14">U</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-16">Qté</th>
              <th className="py-2.5 px-2.5 font-semibold text-right w-24">P.U. est.</th>
              {template.hasLaborColumn && (
                <th className="py-2.5 px-2.5 font-semibold text-right w-24">Main-d’œuvre</th>
              )}
              <th className="py-2.5 px-3 font-semibold text-right w-28">Montant est.</th>
              {!isMetre && <th className="py-2.5 px-2.5 font-semibold w-32">Remarque</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E3DDD2]">
            {data.items.map((item, idx) => (
              <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F9F7F3]/60' : 'bg-white'}>
                <td className="py-2.5 px-2.5 text-center font-mono text-[#42526B] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </td>
                <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{item.designation}</td>
                {isMetre && (
                  <td className="py-2.5 px-2.5 font-mono text-[10px] text-[#42526B]">
                    {item.dimensionsNote || '—'}
                  </td>
                )}
                <td className="py-2.5 px-2.5 text-center font-mono">{item.unit}</td>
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
                {!isMetre && (
                  <td className="py-2.5 px-2.5 text-[10px] text-[#42526B]">{item.remark || '—'}</td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Budget Summary */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-4 border border-[#E3DDD2] bg-[#FBF9F5] p-3.5">
        <div className="text-[11px] text-[#42526B]">
          <span>
            Nombre de lignes : <strong className="font-mono text-[#0F1E36]">{data.items.length}</strong>
          </span>
          {template.hasLaborColumn && (
            <span className="ml-4">
              Matériaux : <strong className="font-mono text-[#0F1E36]">{formatFCFA(totals.materialsSubtotal)}</strong> · Main-d’œuvre :{' '}
              <strong className="font-mono text-[#0F1E36]">{formatFCFA(totals.laborSubtotal)}</strong>
            </span>
          )}
        </div>
        <div className="text-right">
          <span className="text-[10px] uppercase tracking-[0.12em] text-[#42526B] block">
            {isMetre ? 'Estimation Totale Travaux' : 'Budget Matériaux Estimé'}
          </span>
          <span className="font-mono text-[16px] font-bold tabular-nums text-[#0F1E36]">
            {formatFCFA(totals.finalTotal)}
          </span>
        </div>
      </div>

      {data.notes && (
        <p className="text-[11px] text-[#42526B] mt-3">
          <strong className="text-[#0F1E36]">Note technique : </strong>
          {data.notes}
        </p>
      )}

      <div className="grid grid-cols-2 gap-8 mt-7 pt-4 border-t border-[#E3DDD2] text-[11px]">
        <div>
          <p className="font-semibold">{data.signatoryLeftLabel}</p>
          <p className="text-[10px] text-[#42526B] mt-7">Signature</p>
        </div>
        <div className="text-right">
          <p className="font-semibold">{data.signatoryRightLabel}</p>
          <p className="text-[10px] text-[#42526B] mt-7">Visa & Date</p>
        </div>
      </div>
    </div>
  );
};
