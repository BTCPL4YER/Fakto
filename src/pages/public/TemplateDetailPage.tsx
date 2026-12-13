import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, Download, FileSpreadsheet, FileText } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';
import { getTemplateBySlug } from '../../data/templates';
import { cloneTemplateDefaultData } from '../../utils/documentHelpers';
import { DocumentPreview } from '../../components/DocumentPreview';
import { downloadDocument } from '../../features/downloads/downloadDocument';
import { DownloadFormat } from '../../types/document';

export const TemplateDetailPage: React.FC = () => {
  const { slug = '' } = useParams();
  const template = getTemplateBySlug(slug);
  const [downloading, setDownloading] = useState<DownloadFormat | null>(null);

  const sampleData = useMemo(
    () => (template ? cloneTemplateDefaultData(template) : null),
    [template]
  );

  if (!template || !sampleData) {
    return (
      <PublicLayout>
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">Template not found</h1>
          <p className="text-sm text-[#42526B] mt-3">
            The requested document template does not exist in our library.
          </p>
          <Link
            to="/templates"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Templates
          </Link>
        </div>
      </PublicLayout>
    );
  }

  const handleQuickDownload = async (format: DownloadFormat) => {
    setDownloading(format);
    try {
      await downloadDocument(format, sampleData, template);
    } finally {
      setDownloading(null);
    }
  };

  return (
    <PublicLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12 pb-16">
        <Link
          to="/templates"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#42526B] hover:text-[#0F1E36] mb-6"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Template Library
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Specs & Actions */}
          <div className="lg:col-span-4 space-y-6">
            <div className="border-b border-[#E3DDD2] pb-5">
              <div className="flex items-center gap-2 text-xs text-[#42526B] mb-2">
                <span className="font-medium text-[#14532D]">{template.category}</span>
                <span aria-hidden="true">·</span>
                <span>{template.tier === 'pro' ? 'Pro Template' : 'Free Public Template'}</span>
              </div>
              <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">{template.name}</h1>
              <p className="text-sm text-[#42526B] mt-3 leading-relaxed">{template.description}</p>
            </div>

            <div className="space-y-3 text-xs text-[#0F1E36]">
              <h2 className="font-semibold uppercase tracking-[0.1em] text-[#42526B]">
                Template Capabilities
              </h2>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0" />
                  Dedicated layout for {template.shortLabel}
                </li>
                {template.hasUnitColumn && (
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#14532D] shrink-0" />
                    Dedicated Unité (U) column (m³, m², ml, sac, kg...)
                  </li>
                )}
                {template.hasLaborColumn && (
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#14532D] shrink-0" />
                    Independent Main-d’œuvre (Labor) cost per row
                  </li>
                )}
                <li className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#14532D] shrink-0" />
                  Logo upload & instant FCFA totals
                </li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <Link
                to={`/editor/${template.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors"
              >
                Customize this Document
                <ArrowRight className="w-4 h-4" />
              </Link>

              <div className="pt-2">
                <p className="text-xs text-[#42526B] mb-2">Or download sample directly:</p>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => handleQuickDownload('docx')}
                    disabled={downloading !== null}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-medium border border-[#D8D1C5] bg-white rounded-md hover:border-[#0F1E36] cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5 text-[#1E3A8A]" />
                    Word
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDownload('xlsx')}
                    disabled={downloading !== null}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-medium border border-[#D8D1C5] bg-white rounded-md hover:border-[#0F1E36] cursor-pointer"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-[#14532D]" />
                    Excel
                  </button>
                  <button
                    type="button"
                    onClick={() => handleQuickDownload('pdf')}
                    disabled={downloading !== null}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-2 text-xs font-medium border border-[#D8D1C5] bg-white rounded-md hover:border-[#0F1E36] cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0F1E36]" />
                    PDF
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Live A4 Sample Preview */}
          <div className="lg:col-span-8">
            <p className="text-xs text-[#42526B] mb-2.5">
              Live Sample Preview · {template.defaultData.reference}
            </p>
            <DocumentPreview data={sampleData} template={template} />
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
