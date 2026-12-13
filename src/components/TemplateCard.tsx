import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Eye } from 'lucide-react';
import { TemplateConfig } from '../types/document';

interface TemplateCardProps {
  template: TemplateConfig;
}

const KIND_LABELS: Record<TemplateConfig['kind'], string> = {
  facture: 'Facture',
  facture_proforma: 'Proforma',
  devis: 'Devis',
  bon_commande: 'Commande',
  bon_livraison: 'Livraison',
  recu: 'Reçu',
  liste_materiaux: 'Matériaux',
  metre_travaux: 'Métré',
  fiche_stock: 'Stock',
  fiche_depenses: 'Dépenses',
};

export const TemplateCard: React.FC<TemplateCardProps> = ({ template }) => {
  return (
    <article className="group bg-white border border-[#E3DDD2] hover:border-[#0F1E36]/35 transition-colors duration-150 flex flex-col justify-between p-6">
      <div>
        {/* Quiet unboxed metadata line (Zero-pill discipline) */}
        <div className="flex items-center justify-between gap-2 text-xs text-[#42526B] mb-3">
          <div className="flex items-center gap-2 truncate">
            <span className="font-medium text-[#14532D]">{template.category}</span>
            <span aria-hidden="true">·</span>
            <span>{KIND_LABELS[template.kind]}</span>
            {template.hasUnitColumn && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-mono">Unité (U)</span>
              </>
            )}
          </div>
          <span
            className={`font-medium shrink-0 ${
              template.tier === 'pro' ? 'text-[#1E3A8A]' : 'text-[#14532D]'
            }`}
          >
            {template.tier === 'pro' ? 'Pro' : 'Free'}
          </span>
        </div>

        {/* Distinct Architectural Mini-Diagram Preview tailored to DocumentKind */}
        <div className="border border-[#E3DDD2] bg-[#FBF9F5] p-3.5 mb-5">
          <div className="flex items-center justify-between border-b border-[#E3DDD2] pb-2 mb-2.5">
            <span className="text-[10px] font-mono font-semibold text-[#0F1E36] truncate">
              {template.referencePrefix}-2026
            </span>
            <span className="text-[10px] font-mono text-[#42526B] uppercase">
              {template.formats.join(' / ')}
            </span>
          </div>

          {template.kind === 'recu' ? (
            <div className="space-y-1.5">
              <div className="bg-[#0F1E36] text-white px-2.5 py-1.5 flex justify-between text-[10px] font-mono">
                <span>QUITTANCE</span>
                <span>150 000 FCFA</span>
              </div>
              <div className="h-2 w-4/5 bg-[#E3DDD2]" />
              <div className="h-2 w-3/5 bg-[#E3DDD2]/70" />
            </div>
          ) : template.kind === 'bon_livraison' ? (
            <div className="space-y-1.5 text-[10px] font-mono text-[#42526B]">
              <div className="grid grid-cols-4 gap-1 border-b border-[#E3DDD2] pb-1 text-[#0F1E36]">
                <span className="col-span-1">Article</span>
                <span className="text-right">Cmd</span>
                <span className="text-right">Livré</span>
                <span className="text-right">Reste</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                <span className="truncate">Ciment</span>
                <span className="text-right">150</span>
                <span className="text-right text-[#14532D]">100</span>
                <span className="text-right text-[#9A3412]">50</span>
              </div>
            </div>
          ) : template.kind === 'fiche_stock' ? (
            <div className="space-y-1.5 text-[10px] font-mono text-[#42526B]">
              <div className="grid grid-cols-4 gap-1 border-b border-[#E3DDD2] pb-1 text-[#0F1E36]">
                <span>Réf</span>
                <span className="text-right">Init</span>
                <span className="text-right">+/-</span>
                <span className="text-right">Final</span>
              </div>
              <div className="grid grid-cols-4 gap-1">
                <span>CIM-32</span>
                <span className="text-right">420</span>
                <span className="text-right">-240</span>
                <span className="text-right font-semibold text-[#0F1E36]">180</span>
              </div>
            </div>
          ) : (
            <div className="space-y-1.5 text-[10px] font-mono text-[#42526B]">
              <div className="flex justify-between border-b border-[#E3DDD2] pb-1 text-[#0F1E36]">
                <span>Désignation {template.hasUnitColumn ? '· U' : ''}</span>
                <span>{template.hasLaborColumn ? 'Mat. + M.O.' : 'Montant'}</span>
              </div>
              <div className="flex justify-between">
                <span className="truncate pr-2">
                  {template.defaultData.items[0]?.designation || template.itemLabel}
                </span>
                <span className="shrink-0 text-[#0F1E36]">FCFA</span>
              </div>
              <div className="h-1.5 w-2/3 bg-[#E3DDD2]/70" />
            </div>
          )}
        </div>

        <h3 className="font-serif text-lg font-semibold text-[#0F1E36] leading-snug">
          {template.name}
        </h3>
        <p className="text-sm text-[#42526B] mt-2 leading-relaxed line-clamp-3">
          {template.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E3DDD2] flex items-center justify-between gap-3">
        <Link
          to={`/templates/${template.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#42526B] hover:text-[#0F1E36] transition-colors whitespace-nowrap"
        >
          <Eye className="w-3.5 h-3.5" />
          Preview
        </Link>

        <Link
          to={`/editor/${template.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#0F1E36] hover:bg-[#1A2F52] px-3.5 py-2 rounded-md transition-colors whitespace-nowrap"
        >
          Customize
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </article>
  );
};
