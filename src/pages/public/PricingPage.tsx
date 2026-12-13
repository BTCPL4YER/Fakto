import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Info } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';

export const PricingPage: React.FC = () => {
  return (
    <PublicLayout>
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D]">
            Illustrative Pricing
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F1E36] mt-2">
            Built for printing shops, free for walk-in clients
          </h1>
          <p className="text-base text-[#42526B] mt-4 leading-relaxed">
            MDocs separates public access from printing shop workspaces. Anyone can use public free
            templates without creating an account.
          </p>
        </div>

        {/* Illustrative Notice */}
        <div className="mt-8 border border-[#1E3A8A]/25 bg-white p-4 flex items-start gap-3 text-xs text-[#42526B]">
          <Info className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#0F1E36]">Illustrative plans only:</strong> The monthly rates
            below represent proposed subscription tiers for photocopy and printing businesses in
            Senegal. No online payment or active billing is enabled in this frontend release.
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {/* Starter */}
          <div className="border border-[#E3DDD2] bg-white p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#42526B]">
                Starter Shop
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-3xl sm:text-4xl font-bold text-[#0F1E36] tabular-nums">
                  2,000 FCFA
                </span>
                <span className="text-sm text-[#42526B]">/ month</span>
              </div>
              <p className="text-sm text-[#42526B] mt-3 leading-relaxed">
                Designed for independent photocopy counters and neighborhood cyber-cafés producing
                daily invoices, quotes, and receipts.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#0F1E36] border-t border-[#E3DDD2] pt-6">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                  1 printing shop operator seat included
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                  Unlimited Word (.docx), Excel (.xlsx) & PDF downloads
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                  Client logo upload & FCFA auto-calculation
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5" />
                  Access to all Free trade & construction templates
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-[#E3DDD2]">
              <Link
                to="/shop/demo"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg border border-[#0F1E36] text-[#0F1E36] hover:bg-[#F9F7F3] transition-colors"
              >
                Explore Shop Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Pro */}
          <div className="border border-[#0F1E36] bg-[#0F1E36] text-white p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-emerald-300">
                Pro Printing Business
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-mono text-3xl sm:text-4xl font-bold tabular-nums">
                  5,000 FCFA
                </span>
                <span className="text-sm text-white/75">/ month</span>
              </div>
              <p className="text-sm text-white/80 mt-3 leading-relaxed">
                Built for multi-station print ateliers serving construction contractors, hardware
                stores, and SMEs with specialized technical schedules.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-white/95 border-t border-white/15 pt-6">
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  Covers up to 5 permitted employee workstations
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  Full library of 18 Free & Pro templates (Métré, Fiche de stock, Bon de commande)
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  Shared shop document archive & pinned trade shortcuts
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-300 shrink-0 mt-0.5" />
                  Priority template updates & logo stationery support
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-5 border-t border-white/15">
              <Link
                to="/contact"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-lg bg-white text-[#0F1E36] hover:bg-[#F1EDE5] transition-colors"
              >
                Request Shop Onboarding
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>

        {/* How Shop Licensing Works */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E3DDD2] pt-10">
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#0F1E36]">
              Printing shops subscribe
            </h2>
            <p className="text-sm text-[#42526B] mt-2 leading-relaxed">
              Shops manage one monthly subscription that covers permitted employees working at the
              counter.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#0F1E36]">
              No customer accounts needed
            </h2>
            <p className="text-sm text-[#42526B] mt-2 leading-relaxed">
              Artisans, contractors, and walk-in clients simply receive their finished Word, Excel,
              or printed A4 document with zero sign-up friction.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-lg font-semibold text-[#0F1E36]">
              Free public templates stay open
            </h2>
            <p className="text-sm text-[#42526B] mt-2 leading-relaxed">
              Anyone visiting MDocs can customize and download free templates directly in their
              browser without registration.
            </p>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
