import React from 'react';
import { ShopDemoLayout } from '../../layouts/ShopDemoLayout';
import { DEMO_SHOP_PROFILE, DEMO_SHOP_TEAM } from '../../data/demoShop';

export const ShopTeamPage: React.FC = () => {
  return (
    <ShopDemoLayout>
      <div className="space-y-6">
        <div className="border-b border-[#E3DDD2] pb-5">
          <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">
            Sample Operator Workstations
          </h1>
          <p className="text-sm text-[#42526B] mt-1">
            Illustrative preview showing how a single shop subscription covers permitted employees (no real accounts are active yet).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {DEMO_SHOP_TEAM.map((member) => (
            <div key={member.id} className="bg-white border border-[#E3DDD2] p-5 flex justify-between gap-4">
              <div>
                <p className="text-xs text-[#42526B]">{member.station}</p>
                <h2 className="font-serif text-lg font-semibold text-[#0F1E36] mt-0.5">
                  {member.name}
                </h2>
                <p className="text-xs text-[#1E3A8A] font-medium mt-1">{member.role}</p>
              </div>
              <div className="text-right">
                <span
                  className={`text-xs font-medium ${
                    member.status === 'Actif' ? 'text-[#14532D]' : 'text-[#42526B]'
                  }`}
                >
                  {member.status}
                </span>
                <p className="font-mono text-xl font-bold text-[#0F1E36] mt-2 tabular-nums">
                  {member.documentsThisMonth}
                </p>
                <p className="text-[11px] text-[#42526B]">docs / month</p>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-[#E3DDD2] bg-[#F1EDE5]/60 p-4 text-xs text-[#42526B]">
          Current demo allocation: <strong className="text-[#0F1E36]">{DEMO_SHOP_TEAM.length}</strong> of{' '}
          <strong className="text-[#0F1E36]">{DEMO_SHOP_PROFILE.seatLimit}</strong> illustrative seats in the Pro tier.
        </div>
      </div>
    </ShopDemoLayout>
  );
};
