import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { getTemplateBySlug } from '../../data/templates';
import { DocumentEditor } from '../../features/editor/DocumentEditor';
import { Navbar } from '../../components/Navbar';

export const EditorPage: React.FC = () => {
  const { slug = '' } = useParams();
  const template = getTemplateBySlug(slug);

  if (!template) {
    return (
      <div className="min-h-screen bg-[#F9F7F3] flex flex-col items-center justify-center px-4 pb-28 text-center">
        <h1 className="font-serif text-3xl font-semibold text-[#0F1E36]">Template unavailable</h1>
        <p className="text-sm text-[#42526B] mt-2">
          Choose a template from our library to open the document editor.
        </p>
        <Link
          to="/templates"
          className="inline-flex items-center gap-2 mt-6 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0F1E36] text-white"
        >
          <ArrowLeft className="w-4 h-4" /> Browse Templates
        </Link>
        <Navbar />
      </div>
    );
  }

  return (
    <>
      <DocumentEditor key={template.slug} template={template} />
      <Navbar />
    </>
  );
};
