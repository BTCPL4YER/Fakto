import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { CreditCard, FileStack, LayoutDashboard, LayoutTemplate, Users } from 'lucide-react';
import { DEMO_SHOP_PROFILE } from '../data/demoShop';
import { Navbar } from '../components/Navbar';

interface ShopDemoLayoutProps {
  children: React.ReactNode;
}

const SHOP_TABS = [
  { to: '/shop/demo', label: 'Overview', icon: LayoutDashboard, exact: true },
  { to: '/shop/demo/templates', label: 'Shop Templates', icon: LayoutTemplate, exact: false },
  { to: '/shop/demo/documents', label: 'Documents', icon: FileStack, exact: false },
  { to: '/shop/demo/team', label: 'Team Seats', icon: Users, exact: false },
  { to: '/shop/demo/subscription', label: 'Subscription', icon: CreditCard, exact: false },
];

export const ShopDemoLayout: React.FC<ShopDemoLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F3] text-[#0F1E36]">
      {/* Clear Demonstration Notice Strip */}
      <div className="bg-[#1E3A8A] text-white text-xs py-2 px-4 text-center">
        <span>
          Printing Shop Portal Demonstration · Sample workspace for{' '}
          <strong className="font-semibold">{DEMO_SHOP_PROFILE.shopName}</strong> (illustrative data only, no active backend).
        </span>
      </div>

      {/* Top Masthead */}
      <header className="border-b border-[#E3DDD2] bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <Link to="/" className="font-serif text-lg font-semibold text-[#0F1E36] whitespace-nowrap">
                MDocs
              </Link>
              <span className="text-[#E3DDD2]" aria-hidden="true">/</span>
              <span className="text-sm font-medium text-[#42526B] truncate">
                {DEMO_SHOP_PROFILE.shopName}
              </span>
            </div>
            <p className="text-xs text-[#42526B] mt-0.5">{DEMO_SHOP_PROFILE.address}</p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/templates"
              className="text-xs font-semibold px-3.5 py-2 rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors whitespace-nowrap"
            >
              New Client Document
            </Link>
          </div>
        </div>

        {/* Horizontal Shop Demo Tabs */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#E3DDD2]/70 overflow-x-auto">
          <div className="flex items-center gap-1 py-2">
            {SHOP_TABS.map(({ to, label, icon: Icon, exact }) => (
              <NavLink
                key={to}
                to={to}
                end={exact}
                className={({ isActive }) =>
                  `inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#F1EDE5] text-[#0F1E36] font-semibold'
                      : 'text-[#42526B] hover:text-[#0F1E36] hover:bg-[#F9F7F3]'
                  }`
                }
              >
                <Icon className="w-3.5 h-3.5 shrink-0" />
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-32">
        {children}
      </main>

      <Navbar />
    </div>
  );
};
