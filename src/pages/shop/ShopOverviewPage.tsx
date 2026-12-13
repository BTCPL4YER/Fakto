import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileStack, LayoutTemplate, Users } from 'lucide-react';
import { ShopDemoLayout } from '../../layouts/ShopDemoLayout';
import { DEMO_SHOP_DOCUMENTS, DEMO_SHOP_PROFILE, DEMO_SHOP_TEAM } from '../../data/demoShop';
import { getTemplateBySlug } from '../../data/templates';
import { formatFCFA } from '../../utils/formatCurrency';

export const ShopOverviewPage: React.FC = () => {
  const pinnedTemplates = DEMO_SHOP_PROFILE.pinnedTemplateSlugs
    .map((slug) => getTemplateBySlug(slug))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  return (
    <ShopDemoLayout>
      <div className="space-y-10">
        {/* Header Summary */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3DDD2] pb-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#14532D]">
              Printing Shop Workspace (Demo)
            </p>
            <h1 className="font-serif text-3xl font-semibold text-[#0F1E36] mt-1">
              {DEMO_SHOP_PROFILE.shopName}
            </h1>
            <p className="text-sm text-[#42526B] mt-1">{DEMO_SHOP_PROFILE.tagline}</p>
          </div>
          <p className="text-xs font-mono text-[#42526B]">{DEMO_SHOP_PROFILE.ninea}</p>
        </div>

        {/* KPI Row (Illustrative metrics) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white border border-[#E3DDD2] p-5">
            <div className="flex items-center justify-between text-xs text-[#42526B]">
              <span>Documents Generated (Sample Month)</span>
              <FileStack className="w-4 h-4 text-[#0F1E36]" />
            </div>
            <p className="font-mono text-3xl font-bold text-[#0F1E36] mt-2 tabular-nums">
              {DEMO_SHOP_PROFILE.monthlyDocsCount}
            </p>
            <Link to="/shop/demo/documents" className="text-xs font-medium text-[#1E3A8A] hover:underline mt-3 inline-block">
              Inspect recent documents →
            </Link>
          </div>

          <div className="bg-white border border-[#E3DDD2] p-5">
            <div className="flex items-center justify-between text-xs text-[#42526B]">
              <span>Pinned Counter Templates</span>
              <LayoutTemplate className="w-4 h-4 text-[#14532D]" />
            </div>
            <p className="font-mono text-3xl font-bold text-[#0F1E36] mt-2 tabular-nums">
              {pinnedTemplates.length}
            </p>
            <Link to="/shop/demo/templates" className="text-xs font-medium text-[#1E3A8A] hover:underline mt-3 inline-block">
              Manage shop shortcuts →
            </Link>
          </div>

          <div className="bg-white border border-[#E3DDD2] p-5">
            <div className="flex items-center justify-between text-xs text-[#42526B]">
              <span>Operator Workstations</span>
              <Users className="w-4 h-4 text-[#1E3A8A]" />
            </div>
            <p className="font-mono text-3xl font-bold text-[#0F1E36] mt-2 tabular-nums">
              {DEMO_SHOP_TEAM.length} / {DEMO_SHOP_PROFILE.seatLimit}
            </p>
            <Link to="/shop/demo/team" className="text-xs font-medium text-[#1E3A8A] hover:underline mt-3 inline-block">
              View team seats →
            </Link>
          </div>
        </div>

        {/* Quick Counter Launch */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-serif text-xl font-semibold text-[#0F1E36]">
              Quick Counter Launch
            </h2>
            <Link to="/shop/demo/templates" className="text-xs font-medium text-[#42526B] hover:text-[#0F1E36]">
              View all 18 templates
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {pinnedTemplates.map((t) => (
              <Link
                key={t.slug}
                to={`/editor/${t.slug}`}
                className="bg-white border border-[#E3DDD2] hover:border-[#0F1E36]/40 p-4 flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-[#14532D] font-medium">{t.category}</p>
                  <p className="font-serif text-base font-semibold text-[#0F1E36] truncate">
                    {t.name}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[#42526B] shrink-0" />
              </Link>
            ))}
          </div>
        </div>

        {/* Recent Shop Activity Table */}
        <div className="bg-white border border-[#E3DDD2]">
          <div className="px-5 py-4 border-b border-[#E3DDD2] flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-[#0F1E36]">
              Recent Sample Counter Jobs
            </h2>
            <Link to="/shop/demo/documents" className="text-xs font-semibold text-[#1E3A8A] hover:underline">
              See all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E3DDD2] bg-[#F9F7F3] text-[#42526B]">
                  <th className="py-3 px-4 font-semibold">Reference</th>
                  <th className="py-3 px-4 font-semibold">Template</th>
                  <th className="py-3 px-4 font-semibold">Client</th>
                  <th className="py-3 px-4 font-semibold">Operator</th>
                  <th className="py-3 px-4 font-semibold text-right">Amount</th>
                  <th className="py-3 px-4 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E3DDD2]">
                {DEMO_SHOP_DOCUMENTS.slice(0, 4).map((doc) => (
                  <tr key={doc.id} className="hover:bg-[#F9F7F3]/50">
                    <td className="py-3 px-4 font-mono font-medium text-[#0F1E36]">{doc.reference}</td>
                    <td className="py-3 px-4 text-[#0F1E36]">{doc.templateName}</td>
                    <td className="py-3 px-4 text-[#42526B]">{doc.clientName}</td>
                    <td className="py-3 px-4 text-[#42526B]">{doc.operatorName}</td>
                    <td className="py-3 px-4 font-mono text-right tabular-nums">
                      {doc.amountFCFA !== null ? formatFCFA(doc.amountFCFA) : '—'}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <Link
                        to={`/editor/${doc.templateSlug}`}
                        className="text-xs font-semibold text-[#1E3A8A] hover:underline"
                      >
                        Open Editor
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </ShopDemoLayout>
  );
};
