import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';
import { CATEGORIES } from '../../data/categories';
import { filterTemplates } from '../../data/templates';
import { CategoryId } from '../../types/document';
import { TemplateCard } from '../../components/TemplateCard';

export const TemplatesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategoryId | 'Tous') || 'Tous';

  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'Tous'>(initialCategory);

  useEffect(() => {
    const paramCat = searchParams.get('category') as CategoryId | null;
    if (paramCat && CATEGORIES.some((c) => c.id === paramCat)) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams]);

  const handleCategoryChange = (cat: CategoryId | 'Tous') => {
    setSelectedCategory(cat);
    if (cat === 'Tous') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const results = filterTemplates(query, selectedCategory);

  return (
    <PublicLayout>
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-8 border-b border-[#E3DDD2]">
        <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#14532D]">
          Template Catalogue
        </p>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-2">
          <div>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0F1E36]">
              All business & trade templates
            </h1>
            <p className="text-sm sm:text-base text-[#42526B] mt-2 max-w-2xl">
              18 specialized templates built for Senegal’s construction sites, artisans, hardware
              stores, and printing shops. Every template exports to Word, Excel, and PDF.
            </p>
          </div>

          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-[#42526B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search invoice, devis, stock..."
              aria-label="Search templates"
              className="w-full bg-white border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-lg pl-10 pr-9 py-2.5 text-sm text-[#0F1E36]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#42526B] hover:text-[#0F1E36] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Interactive Category Filter Controls */}
        <div className="mt-7 flex flex-wrap items-center gap-1.5 bg-[#F1EDE5] p-1.5 rounded-lg w-fit max-w-full">
          <button
            type="button"
            onClick={() => handleCategoryChange('Tous')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              selectedCategory === 'Tous'
                ? 'bg-white text-[#0F1E36] shadow-xs'
                : 'text-[#42526B] hover:text-[#0F1E36]'
            }`}
          >
            All ({filterTemplates('', 'Tous').length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#0F1E36] shadow-xs'
                  : 'text-[#42526B] hover:text-[#0F1E36]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {results.length === 0 ? (
          <div className="border border-[#E3DDD2] bg-white p-12 text-center">
            <h2 className="font-serif text-xl font-semibold text-[#0F1E36]">
              No matching templates found
            </h2>
            <p className="text-sm text-[#42526B] mt-2">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                handleCategoryChange('Tous');
              }}
              className="mt-5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#0F1E36] text-white cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {results.map((template) => (
              <TemplateCard key={template.slug} template={template} />
            ))}
          </div>
        )}
      </section>
    </PublicLayout>
  );
};
