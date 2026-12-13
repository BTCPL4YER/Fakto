import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, FileSpreadsheet, FileText, Printer, Store } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';
import { CATEGORIES } from '../../data/categories';
import { getFeaturedTemplates } from '../../data/templates';
import { TemplateCard } from '../../components/TemplateCard';

export const HomePage: React.FC = () => {
  const featured = getFeaturedTemplates();

  return (
    <PublicLayout>
      {/* 1. Editorial Hero */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16 pb-16 border-b border-[#E3DDD2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D] mb-4">
                Senegal · Printing Shops, BTP & Artisans
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.35rem] font-semibold tracking-tight text-[#0F1E36] leading-[1.08]">
                Professional documents. Made simple.
              </h1>
              <p className="text-base sm:text-lg text-[#42526B] mt-6 leading-relaxed max-w-xl">
                Create, customize, download, and print authentic invoices, quotations, purchase
                orders, delivery notes, and construction schedules in Word, Excel, and print-ready
                A4 PDF.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#E3DDD2]">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to="/templates"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors whitespace-nowrap"
                >
                  Explore Templates
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/shop/demo"
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-[#0F1E36]/25 bg-white text-[#0F1E36] hover:border-[#0F1E36]/60 transition-colors whitespace-nowrap"
                >
                  <Store className="w-4 h-4 text-[#14532D]" />
                  Printing Shop Demo
                </Link>
              </div>
              <p className="text-xs text-[#42526B] mt-4">
                18 ready-to-edit templates · Dedicated Unité (U) & Main-d’œuvre columns · No account required for free public templates
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] border border-[#E3DDD2] bg-[#F1EDE5] overflow-hidden">
              <img
                src="/src/assets/images/hero_printing_atelier_1797190394687.jpg"
                alt="Document preparation and printing atelier in Dakar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-serif italic text-[#42526B] mt-2.5">
              Fig. 1 — Document editing and print preparation desk for construction schedules and commercial invoices.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Asymmetrical Editorial Grid: Professions & Capabilities */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#E3DDD2]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#42526B]">
              Create. Customize. Download. Print.
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1E36] mt-2">
              Tailored to every Senegalese trade
            </h2>
          </div>
          <Link
            to="/templates"
            className="text-sm font-medium text-[#1E3A8A] hover:underline inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            View all 18 templates
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Asymmetric 12-col visual bento */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
          <Link
            to="/templates?category=Construction"
            className="lg:col-span-7 group border border-[#E3DDD2] bg-white overflow-hidden flex flex-col justify-between hover:border-[#0F1E36]/40 transition-colors"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#F1EDE5]">
              <img
                src="/src/assets/images/cat_construction_site_1797190393040.jpg"
                alt="Construction site and technical schedules in Senegal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#14532D]">Construction & BTP</p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F1E36] mt-1">
                  Devis, Factures, Métrés & Bons de chantier
                </h3>
                <p className="text-sm text-[#42526B] mt-2 max-w-lg">
                  Includes a dedicated <span className="font-mono text-[#0F1E36]">Unité (U)</span>{' '}
                  column (m³, m², ml, sac, tonne) and independent{' '}
                  <span className="font-medium text-[#0F1E36]">Main-d’œuvre</span> line calculations.
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1E36] shrink-0">
                6 templates <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </Link>

          <Link
            to="/templates?category=Plomberie"
            className="lg:col-span-5 group border border-[#E3DDD2] bg-white overflow-hidden flex flex-col justify-between hover:border-[#0F1E36]/40 transition-colors"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F1EDE5]">
              <img
                src="/src/assets/images/cat_artisan_workshop_1797190395117.jpg"
                alt="Plumbing and electrical workshop tools and material list"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
              />
            </div>
            <div className="p-6">
              <p className="text-xs font-medium text-[#1E3A8A]">Plomberie & Électricité</p>
              <h3 className="font-serif text-xl font-semibold text-[#0F1E36] mt-1">
                Artisan quotes, invoices & material lists
              </h3>
              <p className="text-sm text-[#42526B] mt-2">
                Separate piping, fittings, and wiring costs from installation labor in FCFA.
              </p>
            </div>
          </Link>
        </div>

        {/* Remaining Trade Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.filter((c) => c.id !== 'Construction' && c.id !== 'Plomberie').map((cat) => (
            <Link
              key={cat.id}
              to={`/templates?category=${encodeURIComponent(cat.id)}`}
              className="border border-[#E3DDD2] bg-white p-5 hover:border-[#0F1E36]/40 transition-colors flex flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[#42526B]">{cat.subtitle}</p>
                <h3 className="font-serif text-lg font-semibold text-[#0F1E36] mt-1">{cat.name}</h3>
                <p className="text-xs text-[#42526B] mt-2 leading-relaxed">{cat.description}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F1E36] mt-4">
                Browse <ArrowRight className="w-3 h-3" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Templates */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#E3DDD2]">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#42526B]">
              Purpose-Built Layouts
            </p>
            <h2 className="font-serif text-3xl font-semibold text-[#0F1E36] mt-2">
              Every document shaped by its actual job
            </h2>
          </div>
          <p className="text-sm text-[#42526B] max-w-md">
            Invoices, quotes, delivery checklists, and payment receipts each use a distinct layout—never
            one generic sheet with a swapped title.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((template) => (
            <TemplateCard key={template.slug} template={template} />
          ))}
        </div>
      </section>

      {/* 4. How It Works */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-[#E3DDD2]">
        <div className="mb-10">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#42526B]">
            Workflow
          </p>
          <h2 className="font-serif text-3xl font-semibold text-[#0F1E36] mt-2">
            From blank counter request to printed A4 sheet in minutes
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            {
              num: '01.',
              title: 'Select a template',
              desc: 'Pick from 18 profession-specific layouts across construction, plumbing, hardware, services, and commerce.',
            },
            {
              num: '02.',
              title: 'Enter units & labor',
              desc: 'Fill business details, upload a logo, pick units (m³, m², sac), and enter quantities, unit prices, and main-d’œuvre.',
            },
            {
              num: '03.',
              title: 'Verify live A4 preview',
              desc: 'Watch totals calculate instantly in FCFA without double-counting labor or formatting errors.',
            },
            {
              num: '04.',
              title: 'Download Word, Excel, or PDF',
              desc: 'Export real editable .docx files, formula-ready .xlsx workbooks, or print-ready A4 PDFs.',
            },
          ].map((step) => (
            <div key={step.num} className="border-t border-[#0F1E36]/20 pt-5">
              <span className="font-mono text-sm font-semibold text-[#14532D]">{step.num}</span>
              <h3 className="font-serif text-xl font-semibold text-[#0F1E36] mt-2">{step.title}</h3>
              <p className="text-sm text-[#42526B] mt-2 leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Benefits for Printing Shops & Pricing Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-6 border border-[#E3DDD2] bg-white overflow-hidden flex flex-col">
            <div className="aspect-[4/3] w-full bg-[#F1EDE5] overflow-hidden">
              <img
                src="/src/assets/images/shop_photocopy_counter_1797190393025.jpg"
                alt="Photocopy and document printing shop counter in Dakar"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-[#14532D]">For Photocopy & Print Shops</p>
                <h3 className="font-serif text-2xl font-semibold text-[#0F1E36] mt-1">
                  Stop recreating invoices from scratch in Word
                </h3>
                <p className="text-sm text-[#42526B] mt-2 leading-relaxed">
                  Equip every counter operator with clean, standardized templates. Customers get
                  consistent documents without needing accounts, while your shop prints faster.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/shop/demo"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0F1E36] hover:underline"
                >
                  Explore Shop Demo <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-[#E3DDD2]">·</span>
                <Link
                  to="/logo-design"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E3A8A] hover:underline"
                >
                  Logo Design Service <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between border border-[#E3DDD2] bg-white p-7 sm:p-8">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#42526B]">
                Illustrative Shop Plans
              </p>
              <h2 className="font-serif text-3xl font-semibold text-[#0F1E36] mt-2">
                Simple monthly plans for printing businesses
              </h2>
              <p className="text-sm text-[#42526B] mt-2 leading-relaxed">
                Public free templates remain open without registration. Printing shops can subscribe
                to unlock all Pro templates and operator seats.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-7">
                <div className="border border-[#E3DDD2] bg-[#F9F7F3] p-5">
                  <p className="text-xs font-medium text-[#42526B]">Starter Plan</p>
                  <p className="font-mono text-2xl font-bold text-[#0F1E36] mt-1 tabular-nums">
                    2,000 FCFA
                  </p>
                  <p className="text-xs text-[#42526B]">per month (illustrative)</p>
                  <ul className="mt-4 space-y-2 text-xs text-[#0F1E36]">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#14532D]" /> 1 printing shop seat</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-[#14532D]" /> All Word, Excel & PDF exports</li>
                  </ul>
                </div>

                <div className="border border-[#0F1E36] bg-[#0F1E36] text-white p-5">
                  <p className="text-xs font-medium text-white/75">Pro Plan</p>
                  <p className="font-mono text-2xl font-bold mt-1 tabular-nums">
                    5,000 FCFA
                  </p>
                  <p className="text-xs text-white/75">per month (illustrative)</p>
                  <ul className="mt-4 space-y-2 text-xs text-white/90">
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-300" /> Up to 5 operator seats</li>
                    <li className="flex items-center gap-2"><Check className="w-3.5 h-3.5 text-emerald-300" /> All 18 Free & Pro templates</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-[#E3DDD2]">
              <div className="flex items-center gap-4 text-xs text-[#42526B]">
                <span className="inline-flex items-center gap-1"><FileText className="w-3.5 h-3.5" /> .docx</span>
                <span className="inline-flex items-center gap-1"><FileSpreadsheet className="w-3.5 h-3.5" /> .xlsx</span>
                <span className="inline-flex items-center gap-1"><Printer className="w-3.5 h-3.5" /> A4 PDF</span>
              </div>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F1E36] hover:underline"
              >
                See full pricing details
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
