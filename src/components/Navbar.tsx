import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { CreditCard, FileText, Home, Mail, Store } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home, exact: true },
  { to: '/templates', label: 'Templates', icon: FileText, exact: false },
  { to: '/shop/demo', label: 'Shop Demo', icon: Store, exact: false },
  { to: '/pricing', label: 'Pricing', icon: CreditCard, exact: true },
  { to: '/contact', label: 'Contact', icon: Mail, exact: true },
];

export const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav
      aria-label="Primary Bottom Navigation"
      className="no-print fixed bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1rem)]"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      <div className="flex items-center gap-0.5 sm:gap-1 bg-white/95 backdrop-blur-md border border-[#0F1E36]/15 shadow-[0_8px_28px_rgba(15,30,54,0.12)] rounded-full px-1.5 sm:px-2 py-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, exact }) => {
          const isEditorActive = to === '/templates' && location.pathname.startsWith('/editor');
          return (
            <NavLink
              key={to}
              to={to}
              end={exact}
              className={({ isActive }) => {
                const active = isActive || isEditorActive;
                return `flex items-center gap-1.5 px-2.5 sm:px-3.5 py-2 min-h-[40px] rounded-full text-[11px] sm:text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#0F1E36] text-white'
                    : 'text-[#42526B] hover:text-[#0F1E36] hover:bg-[#F1EDE5]'
                }`;
              }}
            >
              <Icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" strokeWidth={1.8} />
              <span className="hidden xs:inline sm:inline">{label}</span>
              <span className="xs:hidden sm:hidden text-[10px]">{label === 'Shop Demo' ? 'Shop' : label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
