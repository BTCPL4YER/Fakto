import React from 'react';
import { DocumentData, DocumentTotals, TemplateConfig } from '../../types/document';
import { computeStockClosing } from '../../features/editor/calculations';
import { formatFCFA } from '../../utils/formatCurrency';
import { formatDisplayDate } from '../../utils/documentHelpers';

interface Props {
  data: DocumentData;
  template: TemplateConfig;
  totals: DocumentTotals;
}

export const LedgerSheetLayout: React.FC<Props> = ({ data, template, totals }) => {
  const isStock = template.kind === 'fiche_stock';

  return (
    <div className="text-[#0F1E36] text-[12px] leading-relaxed">
      {/* Ledger Masthead */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#0F1E36]/20">
        <div className="flex items-center gap-3">
          {data.logoDataUrl && (
            <img
              src={data.logoDataUrl}
              alt={data.business.name}
              className="h-12 w-auto max-w-[105px] object-contain border border-[#E3DDD2] p-1 bg-white"
            />
          )}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#42526B]">
              {isStock ? 'Registre de Magasin' : 'Registre de Caisse'}
            </p>
            <h1 className="text-[19px] font-bold tracking-tight text-[#0F1E36]">
              {data.title || template.defaultTitle}
            </h1>
            <p className="text-[11px] text-[#42526B]">{data.business.name} · {data.business.address}</p>
          </div>
        </div>

        <div className="border border-[#E3DDD2] bg-[#F9F7F3] px-3.5 py-2 text-[11px] font-mono shrink-0">
          <p className="font-bold">Réf. {data.reference}</p>
          <p className="text-[#42526B]">Date : {formatDisplayDate(data.issueDate)}</p>
          {data.dueDateOrValidity && <p className="text-[#42526B]">{data.dueDateOrValidity}</p>}
        </div>
      </div>

      {/* Location & Custodian Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4 text-[11px] border border-[#E3DDD2] p-3 bg-[#FBF9F5]">
        <div>
          <span className="text-[#42526B]">{isStock ? 'Dépôt / Magasin : ' : 'Affectation : '}</span>
          <strong className="text-[#0F1E36]">{data.projectOrSite || data.linkedReference}</strong>
        </div>
        <div>
          <span className="text-[#42526B]">{template.counterpartyLabel} : </span>
          <strong className="text-[#0F1E36]">{data.client.name}</strong>
        </div>
      </div>

      {isStock ? (
        <>
          <div className="overflow-x-auto border border-[#0F1E36]/20">
            <table className="w-full border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#0F1E36] text-white text-left">
                  <th className="py-2.5 px-2.5 font-semibold w-24">Réf.</th>
                  <th className="py-2.5 px-3 font-semibold">Désignation article</th>
                  <th className="py-2.5 px-2 font-semibold text-center w-14">U</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right w-20">Initial</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right w-20">Entrées (+)</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right w-20">Sorties (-)</th>
                  <th className="py-2.5 px-2.5 font-semibold text-right w-20">Stock final</th>
                  <th className="py-2.5 px-2.5 font-semibold text-center w-28">État</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DDD2]">
                {data.items.map((item, idx) => {
                  const closing = computeStockClosing(item);
                  const threshold = Number(item.alertThreshold) || 0;
                  const isLow = closing <= threshold;
                  return (
                    <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F9F7F3]/60' : 'bg-white'}>
                      <td className="py-2.5 px-2.5 font-mono text-[10px] text-[#42526B]">
                        {item.reference || `ART-${idx + 1}`}
                      </td>
                      <td className="py-2.5 px-3 font-medium text-[#0F1E36]">{item.designation}</td>
                      <td className="py-2.5 px-2 text-center font-mono">{item.unit}</td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums">
                        {item.openingStock ?? 0}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-[#14532D]">
                        +{item.entries ?? 0}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums text-[#9A3412]">
                        -{item.exits ?? 0}
                      </td>
                      <td className="py-2.5 px-2.5 text-right font-mono tabular-nums font-bold">
                        {closing}
                      </td>
                      <td className="py-2.5 px-2.5 text-center text-[10px] font-medium">
                        {isLow ? (
                          <span className="text-[#9A3412] font-semibold">Commander (≤{threshold})</span>
                        ) : (
                          <span className="text-[#14532D]">Disponible</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-between items-center border border-[#E3DDD2] bg-[#F9F7F3] px-4 py-2.5 text-[11px]">
            <span className="text-[#42526B]">Total unités en clôture d’inventaire</span>
            <strong className="font-mono text-[14px] tabular-nums">{totals.totalClosingStock}</strong>
          </div>
        </>
      ) : (
        <>
          <div className="overflow-x-auto border border-[#0F1E36]/20">
            <table className="w-full border-collapse text-[11px]">
              <thead>
                <tr className="bg-[#0F1E36] text-white text-left">
                  <th className="py-2.5 px-2.5 font-semibold w-24">Date</th>
                  <th className="py-2.5 px-2.5 font-semibold w-28">Catégorie</th>
                  <th className="py-2.5 px-3 font-semibold">Description de la dépense</th>
                  <th className="py-2.5 px-2.5 font-semibold w-24">Mode</th>
                  <th className="py-2.5 px-2.5 font-semibold w-24">Justificatif</th>
                  <th className="py-2.5 px-3 font-semibold text-right w-28">Montant</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DDD2]">
                {data.items.map((item, idx) => (
                  <tr key={item.id} className={idx % 2 === 1 ? 'bg-[#F9F7F3]/60' : 'bg-white'}>
                    <td className="py-2.5 px-2.5 font-mono text-[#42526B]">
                      {formatDisplayDate(item.expenseDate || data.issueDate)}
                    </td>
                    <td className="py-2.5 px-2.5 font-medium text-[#1E3A8A]">
                      {item.expenseCategory || 'Divers'}
                    </td>
                    <td className="py-2.5 px-3 text-[#0F1E36]">{item.designation}</td>
                    <td className="py-2.5 px-2.5 text-[#42526B]">{item.expenseMethod || 'Espèces'}</td>
                    <td className="py-2.5 px-2.5 font-mono text-[10px] text-[#42526B]">
                      {item.receiptRef || '—'}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono font-semibold tabular-nums">
                      {formatFCFA(item.unitPrice)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-4 flex justify-between items-center bg-[#0F1E36] text-white px-4 py-3">
            <span className="text-[11px] font-semibold uppercase tracking-[0.1em]">
              Total des dépenses de la période ({data.items.length} opérations)
            </span>
            <span className="font-mono text-[15px] font-bold tabular-nums">
              {formatFCFA(totals.finalTotal)}
            </span>
          </div>
        </>
      )}

      {data.notes && (
        <p className="text-[11px] text-[#42526B] mt-4">
          <strong className="text-[#0F1E36]">Observations : </strong>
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
          <p className="text-[10px] text-[#42526B] mt-7">Contrôle & Cachet</p>
        </div>
      </div>
    </div>
  );
};
