import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

interface PublicLayoutProps {
  children: React.ReactNode;
  hideFooter?: boolean;
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children, hideFooter = false }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F3] text-[#0F1E36]">
      {/* Minimalist editorial top bar — strictly 3 zones, primary navigation stays at bottom */}
      <header className="no-print border-b border-[#E3DDD2] bg-[#F9F7F3]/95 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <Link
            to="/"
            className="font-serif text-xl font-semibold tracking-tight text-[#0F1E36] whitespace-nowrap shrink-0"
          >
            MDocs
          </Link>

          <div className="hidden md:flex items-center gap-6 text-xs text-[#42526B]">
            <Link to="/about" className="hover:text-[#0F1E36] transition-colors whitespace-nowrap shrink-0">
              About
            </Link>
            <Link to="/logo-design" className="hover:text-[#0F1E36] transition-colors whitespace-nowrap shrink-0">
              Logo Design
            </Link>
            <Link to="/shop/demo" className="hover:text-[#0F1E36] transition-colors whitespace-nowrap shrink-0">
              Printing Shops
            </Link>
          </div>

          <Link
            to="/templates"
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors whitespace-nowrap shrink-0"
          >
            Open Templates
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      <main className={`flex-1 ${hideFooter ? 'pb-28 sm:pb-32' : ''}`}>{children}</main>

      {!hideFooter && <Footer />}
      <Navbar />
    </div>
  );
};
