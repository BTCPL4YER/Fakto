import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="no-print border-t border-[#E3DDD2] bg-[#F1EDE5]/60 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-28 sm:pb-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E3DDD2]">
          <div className="md:col-span-5 space-y-3">
            <Link to="/" className="font-serif text-2xl font-semibold tracking-tight text-[#0F1E36]">
              MDocs
            </Link>
            <p className="text-sm text-[#42526B] max-w-sm leading-relaxed">
              Professional documents. Made simple. Built for photocopy shops, printing ateliers,
              construction firms, artisans, and small businesses across Senegal.
            </p>
            <p className="text-xs font-mono text-[#42526B]">
              Create · Customize · Download · Print
            </p>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F1E36]">Platform</h3>
            <ul className="space-y-2 text-sm text-[#42526B]">
              <li><Link to="/templates" className="hover:text-[#0F1E36] transition-colors">Template Library</Link></li>
              <li><Link to="/pricing" className="hover:text-[#0F1E36] transition-colors">Shop Pricing</Link></li>
              <li><Link to="/logo-design" className="hover:text-[#0F1E36] transition-colors">Logo Design</Link></li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F1E36]">Company</h3>
            <ul className="space-y-2 text-sm text-[#42526B]">
              <li><Link to="/about" className="hover:text-[#0F1E36] transition-colors">About MDocs</Link></li>
              <li><Link to="/contact" className="hover:text-[#0F1E36] transition-colors">Contact</Link></li>
              <li><Link to="/shop/demo" className="hover:text-[#0F1E36] transition-colors">Shop Demo</Link></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F1E36]">Dakar Desk</h3>
            <p className="text-sm text-[#42526B]">Plateau, Dakar, Senegal</p>
            <p className="text-sm font-mono text-[#0F1E36]">+221 77 000 42 10</p>
            <p className="text-sm text-[#42526B]">bonjour@mdocs.sn</p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-[#42526B]">
          <p>© {new Date().getFullYear()} MDocs Senegal. All rights reserved.</p>
          <p>Word (.docx) · Excel (.xlsx) · Print-Ready A4 PDF</p>
        </div>
      </div>
    </footer>
  );
};
