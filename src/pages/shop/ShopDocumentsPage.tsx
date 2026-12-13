import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { ShopDemoLayout } from '../../layouts/ShopDemoLayout';
import { DEMO_SHOP_DOCUMENTS } from '../../data/demoShop';
import { formatFCFA } from '../../utils/formatCurrency';

export const ShopDocumentsPage: React.FC = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Imprimé' | 'Exporté' | 'Brouillon'>('All');

  const filtered = DEMO_SHOP_DOCUMENTS.filter((doc) => {
    const matchesStatus = statusFilter === 'All' || doc.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchesQuery =
      !q ||
      doc.reference.toLowerCase().includes(q) ||
      doc.clientName.toLowerCase().includes(q) ||
      doc.templateName.toLowerCase().includes(q);
    return matchesStatus && matchesQuery;
  });

  return (
    <ShopDemoLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E3DDD2] pb-5">
          <div>
            <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">
              Sample Shop Documents Log
            </h1>
            <p className="text-sm text-[#42526B] mt-1">
              Illustrative log of client invoices, quotes, and receipts prepared at the counter.
            </p>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#42526B] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter by client or ref..."
              className="w-full bg-white border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-lg pl-9 pr-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 bg-[#F1EDE5] p-1 rounded-lg w-fit">
          {(['All', 'Imprimé', 'Exporté', 'Brouillon'] as const).map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-white text-[#0F1E36] shadow-xs'
                  : 'text-[#42526B] hover:text-[#0F1E36]'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        <div className="bg-white border border-[#E3DDD2] overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E3DDD2] bg-[#F9F7F3] text-[#42526B]">
                <th className="py-3 px-4 font-semibold">Reference</th>
                <th className="py-3 px-4 font-semibold">Document Type</th>
                <th className="py-3 px-4 font-semibold">Client</th>
                <th className="py-3 px-4 font-semibold">Operator</th>
                <th className="py-3 px-4 font-semibold">Format</th>
                <th className="py-3 px-4 font-semibold text-right">Total</th>
                <th className="py-3 px-4 font-semibold">Status</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E3DDD2]">
              {filtered.map((doc) => (
                <tr key={doc.id} className="hover:bg-[#F9F7F3]/50">
                  <td className="py-3.5 px-4 font-mono font-medium text-[#0F1E36]">
                    {doc.reference}
                  </td>
                  <td className="py-3.5 px-4">{doc.templateName}</td>
                  <td className="py-3.5 px-4 text-[#42526B]">{doc.clientName}</td>
                  <td className="py-3.5 px-4 text-[#42526B]">{doc.operatorName}</td>
                  <td className="py-3.5 px-4 font-mono">{doc.formatExported}</td>
                  <td className="py-3.5 px-4 font-mono text-right tabular-nums">
                    {doc.amountFCFA !== null ? formatFCFA(doc.amountFCFA) : '—'}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-[#14532D]">{doc.status}</td>
                  <td className="py-3.5 px-4 text-right">
                    <Link
                      to={`/editor/${doc.templateSlug}`}
                      className="font-semibold text-[#1E3A8A] hover:underline"
                    >
                      Open in Editor
                    </Link>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="py-10 text-center text-[#42526B]">
                    No sample documents match your filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </ShopDemoLayout>
  );
};
