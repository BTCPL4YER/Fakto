import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Pin } from 'lucide-react';
import { ShopDemoLayout } from '../../layouts/ShopDemoLayout';
import { getAllTemplates } from '../../data/templates';
import { DEMO_SHOP_PROFILE } from '../../data/demoShop';

export const ShopTemplatesPage: React.FC = () => {
  const allTemplates = getAllTemplates();
  const [pinned, setPinned] = useState<string[]>(DEMO_SHOP_PROFILE.pinnedTemplateSlugs);

  const togglePin = (slug: string) => {
    setPinned((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  };

  return (
    <ShopDemoLayout>
      <div className="space-y-6">
        <div className="border-b border-[#E3DDD2] pb-5">
          <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">
            Shop Counter Templates
          </h1>
          <p className="text-sm text-[#42526B] mt-1">
            Pin frequently requested documents to your counter’s quick-launch bar (demonstration state).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {allTemplates.map((template) => {
            const isPinned = pinned.includes(template.slug);
            return (
              <div
                key={template.slug}
                className="bg-white border border-[#E3DDD2] p-5 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between text-xs text-[#42526B] mb-2">
                    <span className="font-medium text-[#14532D]">{template.category}</span>
                    <button
                      type="button"
                      onClick={() => togglePin(template.slug)}
                      className={`inline-flex items-center gap-1 text-xs font-medium cursor-pointer ${
                        isPinned ? 'text-[#0F1E36]' : 'text-[#42526B] hover:text-[#0F1E36]'
                      }`}
                    >
                      <Pin className={`w-3.5 h-3.5 ${isPinned ? 'fill-[#0F1E36]' : ''}`} />
                      {isPinned ? 'Pinned' : 'Pin'}
                    </button>
                  </div>
                  <h2 className="font-serif text-lg font-semibold text-[#0F1E36]">
                    {template.name}
                  </h2>
                  <p className="text-xs text-[#42526B] mt-2 leading-relaxed">
                    {template.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#E3DDD2] flex items-center justify-between text-xs">
                  <span className="font-mono text-[#42526B] uppercase">
                    {template.formats.join(' · ')}
                  </span>
                  <Link
                    to={`/editor/${template.slug}`}
                    className="inline-flex items-center gap-1 font-semibold text-[#0F1E36] hover:underline"
                  >
                    Launch <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </ShopDemoLayout>
  );
};
