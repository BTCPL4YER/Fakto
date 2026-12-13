import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';

export const AboutPage: React.FC = () => {
  return (
    <PublicLayout>
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-16">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D]">
          About MDocs
        </p>
        <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#0F1E36] mt-2 leading-tight">
          Built around how businesses and printing shops actually work in Senegal
        </h1>

        <div className="mt-8 border-t border-[#E3DDD2] pt-8 space-y-6 text-base text-[#42526B] leading-relaxed">
          <p className="text-lg text-[#0F1E36]">
            Every day across Dakar, Thiès, Saint-Louis, and Mbour, contractors, plumbers,
            electricians, and merchants visit neighborhood photocopy shops to draft their quotes,
            invoices, and delivery slips.
          </p>
          <p>
            Too often, counter operators spend 30 minutes rebuilding tables from scratch in a word
            processor—fighting misaligned columns, missing measurement units (<span className="font-mono text-[#0F1E36]">Unité U</span>),
            and manual arithmetic mistakes between material costs and <span className="font-medium text-[#0F1E36]">Main-d’œuvre</span>.
          </p>
          <p>
            MDocs eliminates that friction. Every document layout matches its real business job:
            construction schedules carry explicit measurement units, delivery notes focus on
            ordered-versus-delivered quantities without prices, and receipts stay compact and
            ready to stamp.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 border-y border-[#E3DDD2] py-8">
          <div>
            <p className="font-mono text-2xl font-bold text-[#0F1E36]">18</p>
            <p className="text-sm text-[#42526B] mt-1">Trade-specific templates ready to edit</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#0F1E36]">3</p>
            <p className="text-sm text-[#42526B] mt-1">Real formats: Word, Excel with formulas, A4 PDF</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#0F1E36]">FCFA</p>
            <p className="text-sm text-[#42526B] mt-1">Native currency & Senegalese unit standards</p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white"
          >
            Browse All Templates <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            to="/shop/demo"
            className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium rounded-lg border border-[#0F1E36]/25 bg-white text-[#0F1E36]"
          >
            View Shop Demo
          </Link>
        </div>
      </article>
    </PublicLayout>
  );
};
