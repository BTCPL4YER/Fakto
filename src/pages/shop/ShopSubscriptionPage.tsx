import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Info } from 'lucide-react';
import { ShopDemoLayout } from '../../layouts/ShopDemoLayout';
import { DEMO_SHOP_PROFILE } from '../../data/demoShop';
import { formatFCFA } from '../../utils/formatCurrency';

export const ShopSubscriptionPage: React.FC = () => {
  return (
    <ShopDemoLayout>
      <div className="space-y-6 max-w-3xl">
        <div className="border-b border-[#E3DDD2] pb-5">
          <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">
            Shop Subscription Preview
          </h1>
          <p className="text-sm text-[#42526B] mt-1">
            Illustrative billing summary for {DEMO_SHOP_PROFILE.shopName}.
          </p>
        </div>

        <div className="border border-[#1E3A8A]/25 bg-white p-4 flex items-start gap-3 text-xs text-[#42526B]">
          <Info className="w-4 h-4 text-[#1E3A8A] shrink-0 mt-0.5" />
          <p>
            This screen demonstrates the planned printing-shop subscription model. No real payments
            or recurring charges are active.
          </p>
        </div>

        <div className="bg-white border border-[#0F1E36] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3DDD2] pb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.12em] text-[#14532D] font-semibold">
                Illustrative Plan
              </p>
              <h2 className="font-serif text-2xl font-semibold text-[#0F1E36] mt-1">
                {DEMO_SHOP_PROFILE.planName}
              </h2>
            </div>
            <div className="sm:text-right">
              <p className="font-mono text-2xl font-bold text-[#0F1E36] tabular-nums">
                {formatFCFA(DEMO_SHOP_PROFILE.planPriceFCFA)}
              </p>
              <p className="text-xs text-[#42526B]">per month</p>
            </div>
          </div>

          <ul className="space-y-2.5 text-sm text-[#0F1E36]">
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#14532D]" />
              Up to {DEMO_SHOP_PROFILE.seatLimit} permitted shop employees
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#14532D]" />
              Full access to Free & Pro trade templates (Word, Excel & PDF)
            </li>
            <li className="flex items-center gap-2">
              <Check className="w-4 h-4 text-[#14532D]" />
              Walk-in customers never need to register
            </li>
          </ul>

          <div className="pt-4 border-t border-[#E3DDD2] flex flex-wrap gap-3">
            <Link
              to="/pricing"
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1E36] text-white"
            >
              Compare Starter & Pro Plans
            </Link>
            <Link
              to="/contact"
              className="px-4 py-2 text-xs font-medium rounded-lg border border-[#D8D1C5] text-[#0F1E36]"
            >
              Contact MDocs Team
            </Link>
          </div>
        </div>
      </div>
    </ShopDemoLayout>
  );
};
