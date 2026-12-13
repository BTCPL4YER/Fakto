import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Download,
  Eye,
  FileSpreadsheet,
  FileText,
  PenLine,
  Plus,
  Printer,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  DocumentData,
  DownloadFormat,
  StandardLineItem,
  SUPPORTED_UNITS,
  TemplateConfig,
} from '../../types/document';
import { cloneTemplateDefaultData } from '../../utils/documentHelpers';
import {
  computeDeliveryRemaining,
  computeDocumentTotals,
  computeLineTotal,
  computeStockClosing,
} from './calculations';
import { formatFCFA } from '../../utils/formatCurrency';
import { DocumentPreview } from '../../components/DocumentPreview';
import { downloadDocument } from '../downloads/downloadDocument';

interface DocumentEditorProps {
  template: TemplateConfig;
}

const inputCls =
  'w-full bg-white border border-[#D8D1C5] focus:border-[#0F1E36] focus:outline-none rounded-md px-3 py-2 text-sm text-[#0F1E36] transition-colors';
const labelCls = 'block text-xs font-medium text-[#42526B] mb-1';

export const DocumentEditor: React.FC<DocumentEditorProps> = ({ template }) => {
  const [data, setData] = useState<DocumentData>(() => cloneTemplateDefaultData(template));
  const [mobileTab, setMobileTab] = useState<'form' | 'preview'>('form');
  const [downloadingFormat, setDownloadingFormat] = useState<DownloadFormat | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const totals = useMemo(() => computeDocumentTotals(data, template), [data, template]);

  const handleReset = () => {
    setData(cloneTemplateDefaultData(template));
    setFeedbackMsg('Document réinitialisé aux valeurs par défaut.');
    setErrorMsg(null);
    window.setTimeout(() => setFeedbackMsg(null), 3000);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Veuillez sélectionner un fichier image (PNG, JPG ou WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = typeof reader.result === 'string' ? reader.result : '';
      if (!rawUrl) return;
      // Normalize uploaded image to PNG via canvas so Word/PDF embedding always succeeds
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxDim = 420;
        const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
        canvas.width = Math.max(1, Math.round((img.naturalWidth || 200) * scale));
        canvas.height = Math.max(1, Math.round((img.naturalHeight || 100) * scale));
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setData((prev) => ({ ...prev, logoDataUrl: canvas.toDataURL('image/png') }));
          setErrorMsg(null);
        } else {
          setData((prev) => ({ ...prev, logoDataUrl: rawUrl }));
        }
      };
      img.onerror = () => setData((prev) => ({ ...prev, logoDataUrl: rawUrl }));
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleDownload = async (format: DownloadFormat) => {
    setDownloadingFormat(format);
    setErrorMsg(null);
    try {
      await downloadDocument(format, data, template);
      const label = format === 'docx' ? 'Word (.docx)' : format === 'xlsx' ? 'Excel (.xlsx)' : 'PDF (.pdf)';
      setFeedbackMsg(`Fichier ${label} généré et téléchargé.`);
      window.setTimeout(() => setFeedbackMsg(null), 3500);
    } catch (err) {
      console.error(err);
      setErrorMsg(`Impossible de générer le fichier ${format.toUpperCase()}. Vérifiez vos champs et réessayez.`);
    } finally {
      setDownloadingFormat(null);
    }
  };

  const updateItem = (id: string, patch: Partial<StandardLineItem>) => {
    setData((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  };

  const addItem = () => {
    const newItem: StandardLineItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      designation: '',
      unit: template.hasUnitColumn ? 'unité' : 'forfait',
      quantity: 1,
      unitPrice: 0,
      laborCost: 0,
      orderedQty: 1,
      deliveredQty: 1,
      openingStock: 0,
      entries: 0,
      exits: 0,
      alertThreshold: 10,
      expenseDate: data.issueDate,
      expenseCategory: 'Fournitures',
      expenseMethod: 'Espèces',
      receiptRef: '',
      dimensionsNote: '',
      remark: '',
      reference: `ART-${data.items.length + 1}`,
    };
    setData((prev) => ({ ...prev, items: [...prev.items, newItem] }));
  };

  const removeItem = (id: string) => {
    setData((prev) => ({ ...prev, items: prev.items.filter((i) => i.id !== id) }));
  };

  const isStandardUnit = (u: string) => (SUPPORTED_UNITS as readonly string[]).includes(u);

  return (
    <div className="min-h-screen bg-[#F9F7F3]">
      {/* Sticky Top Editor Toolbar — Export buttons always accessible and never covered by bottom nav */}
      <div className="no-print sticky top-0 z-30 border-b border-[#E3DDD2] bg-white/95 backdrop-blur-md">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              to={`/templates/${template.slug}`}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#42526B] hover:text-[#0F1E36] px-2.5 py-1.5 rounded-md hover:bg-[#F1EDE5] transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back
            </Link>
            <div className="min-w-0">
              <p className="text-[11px] text-[#14532D] font-medium truncate">{template.category}</p>
              <h1 className="font-serif text-base sm:text-lg font-semibold text-[#0F1E36] truncate">
                {template.name}
              </h1>
            </div>
          </div>

          {/* Mobile Mode Toggle */}
          <div className="flex lg:hidden items-center bg-[#F1EDE5] p-1 rounded-lg">
            <button
              type="button"
              onClick={() => setMobileTab('form')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                mobileTab === 'form' ? 'bg-white text-[#0F1E36] shadow-xs' : 'text-[#42526B]'
              }`}
            >
              <PenLine className="w-3.5 h-3.5" />
              Éditer
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                mobileTab === 'preview' ? 'bg-white text-[#0F1E36] shadow-xs' : 'text-[#42526B]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              Aperçu
            </button>
          </div>

          {/* Export Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleDownload('docx')}
              disabled={downloadingFormat !== null}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#1E3A8A]/30 bg-white text-[#1E3A8A] hover:bg-[#1E3A8A]/5 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <FileText className="w-3.5 h-3.5" />
              {downloadingFormat === 'docx' ? 'Export...' : 'Word (.docx)'}
            </button>
            <button
              type="button"
              onClick={() => handleDownload('xlsx')}
              disabled={downloadingFormat !== null}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-[#14532D]/30 bg-white text-[#14532D] hover:bg-[#14532D]/5 transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              {downloadingFormat === 'xlsx' ? 'Export...' : 'Excel (.xlsx)'}
            </button>
            <button
              type="button"
              onClick={() => handleDownload('pdf')}
              disabled={downloadingFormat !== null}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#0F1E36] text-white hover:bg-[#1A2F52] transition-colors whitespace-nowrap cursor-pointer disabled:opacity-50"
            >
              <Download className="w-3.5 h-3.5" />
              {downloadingFormat === 'pdf' ? 'Export...' : 'PDF (.pdf)'}
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-[#D8D1C5] bg-white text-[#0F1E36] hover:bg-[#F9F7F3] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Imprimer
            </button>
            <button
              type="button"
              onClick={handleReset}
              title="Réinitialiser le document"
              className="inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium rounded-lg text-[#42526B] hover:text-[#0F1E36] hover:bg-[#F1EDE5] transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>
          </div>
        </div>

        {(feedbackMsg || errorMsg) && (
          <div
            className={`px-4 py-2 text-xs text-center border-t ${
              errorMsg
                ? 'bg-red-50 text-red-800 border-red-200'
                : 'bg-[#14532D]/10 text-[#14532D] border-[#14532D]/20'
            }`}
          >
            {errorMsg || feedbackMsg}
          </div>
        )}
      </div>

      {/* Main Split Workspace */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6 pb-32 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT: Form Controls */}
        <section
          className={`no-print lg:col-span-5 space-y-6 ${
            mobileTab === 'preview' ? 'hidden lg:block' : 'block'
          }`}
        >
          {/* 1. Business & Logo */}
          <div className="bg-white border border-[#E3DDD2] p-5 space-y-4">
            <div className="flex items-center justify-between border-b border-[#E3DDD2] pb-3">
              <h2 className="font-serif text-base font-semibold text-[#0F1E36]">
                1. {template.emitterLabel} & Logo
              </h2>
              <label className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1E3A8A] hover:underline cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                {data.logoDataUrl ? 'Changer le logo' : 'Importer un logo'}
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  className="sr-only"
                />
              </label>
            </div>

            {data.logoDataUrl && (
              <div className="flex items-center justify-between bg-[#F9F7F3] border border-[#E3DDD2] p-2.5 rounded-md">
                <img
                  src={data.logoDataUrl}
                  alt="Logo entreprise"
                  className="h-10 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setData((prev) => ({ ...prev, logoDataUrl: null }))}
                  className="inline-flex items-center gap-1 text-xs text-[#9A3412] hover:underline cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  Retirer
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className={labelCls}>Nom de l’entreprise / atelier</label>
                <input
                  type="text"
                  className={inputCls}
                  value={data.business.name}
                  onChange={(e) =>
                    setData((p) => ({ ...p, business: { ...p.business, name: e.target.value } }))
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Adresse</label>
                <input
                  type="text"
                  className={inputCls}
                  value={data.business.address}
                  onChange={(e) =>
                    setData((p) => ({ ...p, business: { ...p.business, address: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>Téléphone</label>
                <input
                  type="text"
                  className={inputCls}
                  value={data.business.phone}
                  onChange={(e) =>
                    setData((p) => ({ ...p, business: { ...p.business, phone: e.target.value } }))
                  }
                />
              </div>
              <div>
                <label className={labelCls}>E-mail</label>
                <input
                  type="email"
                  className={inputCls}
                  value={data.business.email}
                  onChange={(e) =>
                    setData((p) => ({ ...p, business: { ...p.business, email: e.target.value } }))
                  }
                />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>NINEA / Registre de commerce (optionnel)</label>
                <input
                  type="text"
                  className={inputCls}
                  value={data.business.nineaOrRc || ''}
                  onChange={(e) =>
                    setData((p) => ({ ...p, business: { ...p.business, nineaOrRc: e.target.value } }))
                  }
                />
              </div>
            </div>
          </div>

          {/* 2. Document Metadata & Counterparty */}
          <div className="bg-white border border-[#E3DDD2] p-5 space-y-4">
            <h2 className="font-serif text-base font-semibold text-[#0F1E36] border-b border-[#E3DDD2] pb-3">
              2. Référence & {template.counterpartyLabel}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className={labelCls}>Titre du document</label>
                <input
                  type="text"
                  className={inputCls}
                  value={data.title}
                  onChange={(e) => setData((p) => ({ ...p, title: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelCls}>Référence</label>
                <input
                  type="text"
                  className={`${inputCls} font-mono`}
                  value={data.reference}
                  onChange={(e) => setData((p) => ({ ...p, reference: e.target.value }))}
                />
              </div>
              <div>
                <label className={labelCls}>Date d’émission</label>
                <input
                  type="date"
                  className={inputCls}
                  value={data.issueDate}
                  onChange={(e) => setData((p) => ({ ...p, issueDate: e.target.value }))}
                />
              </div>

              {(template.kind === 'facture' ||
                template.kind === 'facture_proforma' ||
                template.kind === 'devis' ||
                template.kind === 'fiche_stock' ||
                template.kind === 'fiche_depenses') && (
                <div>
                  <label className={labelCls}>
                    {template.kind === 'devis' || template.kind === 'facture_proforma'
                      ? 'Durée / Date de validité'
                      : template.kind === 'fiche_stock' || template.kind === 'fiche_depenses'
                      ? 'Période couverte'
                      : 'Date d’échéance'}
                  </label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.dueDateOrValidity}
                    onChange={(e) => setData((p) => ({ ...p, dueDateOrValidity: e.target.value }))}
                  />
                </div>
              )}

              {(template.kind === 'bon_commande' ||
                template.kind === 'bon_livraison' ||
                template.kind === 'devis' ||
                template.kind === 'facture_proforma') && (
                <div>
                  <label className={labelCls}>
                    {template.kind === 'devis' || template.kind === 'facture_proforma'
                      ? 'Délai d’exécution / livraison'
                      : 'Date de livraison'}
                  </label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.deliveryDate}
                    onChange={(e) => setData((p) => ({ ...p, deliveryDate: e.target.value }))}
                  />
                </div>
              )}

              <div>
                <label className={labelCls}>Référence liée (Devis / Commande)</label>
                <input
                  type="text"
                  className={inputCls}
                  value={data.linkedReference}
                  onChange={(e) => setData((p) => ({ ...p, linkedReference: e.target.value }))}
                />
              </div>

              {template.kind !== 'recu' && (
                <>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Projet / Chantier / Objet</label>
                    <input
                      type="text"
                      className={inputCls}
                      value={data.projectOrSite}
                      onChange={(e) => setData((p) => ({ ...p, projectOrSite: e.target.value }))}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelCls}>Adresse de livraison / site</label>
                    <input
                      type="text"
                      className={inputCls}
                      value={data.deliveryAddress}
                      onChange={(e) => setData((p) => ({ ...p, deliveryAddress: e.target.value }))}
                    />
                  </div>
                </>
              )}
            </div>

            {template.kind !== 'recu' && (
              <div className="pt-3 border-t border-[#E3DDD2] grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Nom — {template.counterpartyLabel}</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.client.name}
                    onChange={(e) =>
                      setData((p) => ({ ...p, client: { ...p.client, name: e.target.value } }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Adresse</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.client.address}
                    onChange={(e) =>
                      setData((p) => ({ ...p, client: { ...p.client, address: e.target.value } }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Téléphone</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.client.phone}
                    onChange={(e) =>
                      setData((p) => ({ ...p, client: { ...p.client, phone: e.target.value } }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>E-mail</label>
                  <input
                    type="email"
                    className={inputCls}
                    value={data.client.email}
                    onChange={(e) =>
                      setData((p) => ({ ...p, client: { ...p.client, email: e.target.value } }))
                    }
                  />
                </div>
              </div>
            )}
          </div>

          {/* 3. Dynamic Document Content (Receipt vs Line Items) */}
          {template.kind === 'recu' ? (
            <div className="bg-white border border-[#E3DDD2] p-5 space-y-4">
              <h2 className="font-serif text-base font-semibold text-[#0F1E36] border-b border-[#E3DDD2] pb-3">
                3. Détails du Reçu de Paiement
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className={labelCls}>Reçu de (Nom complet du payeur)</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.receipt.receivedFrom}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        receipt: { ...p.receipt, receivedFrom: e.target.value },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Montant reçu (FCFA)</label>
                  <input
                    type="number"
                    min={0}
                    className={`${inputCls} font-mono tabular-nums`}
                    value={data.receipt.amountReceived}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        receipt: { ...p.receipt, amountReceived: Number(e.target.value) || 0 },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Montant total dû (FCFA, optionnel)</label>
                  <input
                    type="number"
                    min={0}
                    className={`${inputCls} font-mono tabular-nums`}
                    value={data.receipt.totalContractAmount}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        receipt: { ...p.receipt, totalContractAmount: Number(e.target.value) || 0 },
                      }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Mode de paiement</label>
                  <select
                    className={inputCls}
                    value={data.receipt.paymentMethod}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        receipt: { ...p.receipt, paymentMethod: e.target.value },
                      }))
                    }
                  >
                    <option value="Espèces">Espèces</option>
                    <option value="Wave Mobile Money">Wave Mobile Money</option>
                    <option value="Orange Money">Orange Money</option>
                    <option value="Virement bancaire">Virement bancaire</option>
                    <option value="Chèque">Chèque</option>
                  </select>
                </div>
                <div>
                  <label className={labelCls}>Ville / Lieu</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.receipt.location}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        receipt: { ...p.receipt, location: e.target.value },
                      }))
                    }
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className={labelCls}>Motif du paiement</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={data.receipt.purpose}
                    onChange={(e) =>
                      setData((p) => ({
                        ...p,
                        receipt: { ...p.receipt, purpose: e.target.value },
                      }))
                    }
                  />
                </div>
              </div>
              {data.receipt.totalContractAmount > 0 && (
                <div className="bg-[#F9F7F3] border border-[#E3DDD2] px-3.5 py-2.5 flex justify-between text-xs">
                  <span className="text-[#42526B]">Reste à payer calculé :</span>
                  <strong className="font-mono text-[#9A3412] tabular-nums">
                    {formatFCFA(totals.receiptRemainingBalance)}
                  </strong>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border border-[#E3DDD2] p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-[#E3DDD2] pb-3">
                <h2 className="font-serif text-base font-semibold text-[#0F1E36]">
                  3. Lignes ({data.items.length})
                </h2>
                <button
                  type="button"
                  onClick={addItem}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-[#14532D] hover:bg-[#1A6B3A] px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Ajouter une ligne
                </button>
              </div>

              <div className="space-y-4">
                {data.items.map((item, index) => (
                  <div
                    key={item.id}
                    className="border border-[#E3DDD2] bg-[#FBF9F5] p-3.5 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono font-semibold text-[#42526B]">
                        Ligne {String(index + 1).padStart(2, '0')}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 text-xs text-[#9A3412] hover:underline cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        Supprimer
                      </button>
                    </div>

                    {/* Specialized Row Editor per DocumentKind */}
                    {template.kind === 'bon_livraison' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-12">
                          <label className={labelCls}>Désignation</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.designation}
                            onChange={(e) => updateItem(item.id, { designation: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Unité (U)</label>
                          <select
                            className={inputCls}
                            value={isStandardUnit(item.unit) ? item.unit : '__custom__'}
                            onChange={(e) => {
                              if (e.target.value !== '__custom__') {
                                updateItem(item.id, { unit: e.target.value });
                              }
                            }}
                          >
                            {SUPPORTED_UNITS.map((u) => (
                              <option key={u} value={u}>{u}</option>
                            ))}
                            {!isStandardUnit(item.unit) && (
                              <option value="__custom__">{item.unit}</option>
                            )}
                          </select>
                        </div>
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Qté Cmd.</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.orderedQty ?? 0}
                            onChange={(e) =>
                              updateItem(item.id, { orderedQty: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Qté Livrée</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.deliveredQty ?? 0}
                            onChange={(e) =>
                              updateItem(item.id, { deliveredQty: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                        <div className="sm:col-span-12">
                          <label className={labelCls}>
                            Observations (Reste calculé : <strong className="font-mono">{computeDeliveryRemaining(item)}</strong>)
                          </label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.remark || ''}
                            onChange={(e) => updateItem(item.id, { remark: e.target.value })}
                          />
                        </div>
                      </div>
                    ) : template.kind === 'fiche_stock' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Référence</label>
                          <input
                            type="text"
                            className={`${inputCls} font-mono`}
                            value={item.reference || ''}
                            onChange={(e) => updateItem(item.id, { reference: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-8">
                          <label className={labelCls}>Désignation article</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.designation}
                            onChange={(e) => updateItem(item.id, { designation: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className={labelCls}>Unité (U)</label>
                          <select
                            className={inputCls}
                            value={isStandardUnit(item.unit) ? item.unit : '__custom__'}
                            onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                          >
                            {SUPPORTED_UNITS.map((u) => (
                              <option key={u} value={u}>{u}</option>
                            ))}
                          </select>
                        </div>
                        <div className="sm:col-span-3">
                          <label className={labelCls}>Initial</label>
                          <input
                            type="number"
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.openingStock ?? 0}
                            onChange={(e) =>
                              updateItem(item.id, { openingStock: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className={labelCls}>Entrées</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.entries ?? 0}
                            onChange={(e) =>
                              updateItem(item.id, { entries: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                        <div className="sm:col-span-3">
                          <label className={labelCls}>Sorties</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.exits ?? 0}
                            onChange={(e) =>
                              updateItem(item.id, { exits: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label className={labelCls}>Seuil d’alerte</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.alertThreshold ?? 0}
                            onChange={(e) =>
                              updateItem(item.id, { alertThreshold: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                        <div className="sm:col-span-6 flex items-end pb-2 text-xs justify-end">
                          <span className="text-[#42526B] mr-2">Stock final :</span>
                          <strong className="font-mono text-sm text-[#0F1E36] tabular-nums">
                            {computeStockClosing(item)}
                          </strong>
                        </div>
                      </div>
                    ) : template.kind === 'fiche_depenses' ? (
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Date</label>
                          <input
                            type="date"
                            className={inputCls}
                            value={item.expenseDate || data.issueDate}
                            onChange={(e) => updateItem(item.id, { expenseDate: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Catégorie</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.expenseCategory || ''}
                            onChange={(e) => updateItem(item.id, { expenseCategory: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-4">
                          <label className={labelCls}>Mode</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.expenseMethod || ''}
                            onChange={(e) => updateItem(item.id, { expenseMethod: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-12">
                          <label className={labelCls}>Description</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.designation}
                            onChange={(e) => updateItem(item.id, { designation: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label className={labelCls}>Réf. Justificatif</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.receiptRef || ''}
                            onChange={(e) => updateItem(item.id, { receiptRef: e.target.value })}
                          />
                        </div>
                        <div className="sm:col-span-6">
                          <label className={labelCls}>Montant (FCFA)</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                            }
                          />
                        </div>
                      </div>
                    ) : (
                      /* Standard Financial, Devis, Bon de commande, Liste matériaux, Métré */
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                        <div className="sm:col-span-12">
                          <label className={labelCls}>{template.itemLabel}</label>
                          <input
                            type="text"
                            className={inputCls}
                            value={item.designation}
                            placeholder="Ex. Béton dosé à 350 kg/m³..."
                            onChange={(e) => updateItem(item.id, { designation: e.target.value })}
                          />
                        </div>

                        {template.kind === 'metre_travaux' && (
                          <div className="sm:col-span-12">
                            <label className={labelCls}>Dimensions / Détail de calcul</label>
                            <input
                              type="text"
                              className={`${inputCls} font-mono`}
                              value={item.dimensionsNote || ''}
                              placeholder="Ex. 15,00 m × 8,50 m"
                              onChange={(e) =>
                                updateItem(item.id, { dimensionsNote: e.target.value })
                              }
                            />
                          </div>
                        )}

                        {template.hasUnitColumn && (
                          <div className="sm:col-span-4">
                            <label className={labelCls}>Unité (U)</label>
                            <div className="space-y-1.5">
                              <select
                                className={inputCls}
                                value={isStandardUnit(item.unit) ? item.unit : '__custom__'}
                                onChange={(e) => {
                                  if (e.target.value === '__custom__') {
                                    updateItem(item.id, { unit: '' });
                                  } else {
                                    updateItem(item.id, { unit: e.target.value });
                                  }
                                }}
                              >
                                {SUPPORTED_UNITS.map((u) => (
                                  <option key={u} value={u}>{u}</option>
                                ))}
                                <option value="__custom__">Autre unité...</option>
                              </select>
                              {!isStandardUnit(item.unit) && (
                                <input
                                  type="text"
                                  className={`${inputCls} font-mono`}
                                  placeholder="Saisir unité..."
                                  value={item.unit}
                                  onChange={(e) => updateItem(item.id, { unit: e.target.value })}
                                />
                              )}
                            </div>
                          </div>
                        )}

                        <div className={template.hasUnitColumn ? 'sm:col-span-3' : 'sm:col-span-4'}>
                          <label className={labelCls}>Quantité</label>
                          <input
                            type="number"
                            min={0}
                            step="any"
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.quantity}
                            onChange={(e) =>
                              updateItem(item.id, { quantity: Number(e.target.value) || 0 })
                            }
                          />
                        </div>

                        <div className={template.hasUnitColumn ? 'sm:col-span-5' : 'sm:col-span-4'}>
                          <label className={labelCls}>Prix unitaire (FCFA)</label>
                          <input
                            type="number"
                            min={0}
                            className={`${inputCls} font-mono tabular-nums`}
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateItem(item.id, { unitPrice: Number(e.target.value) || 0 })
                            }
                          />
                        </div>

                        {template.hasLaborColumn && (
                          <div className="sm:col-span-6">
                            <label className={labelCls}>Main-d’œuvre (FCFA)</label>
                            <input
                              type="number"
                              min={0}
                              className={`${inputCls} font-mono tabular-nums`}
                              value={item.laborCost}
                              onChange={(e) =>
                                updateItem(item.id, { laborCost: Number(e.target.value) || 0 })
                              }
                            />
                          </div>
                        )}

                        {template.kind === 'liste_materiaux' && (
                          <div className="sm:col-span-12">
                            <label className={labelCls}>Remarque</label>
                            <input
                              type="text"
                              className={inputCls}
                              value={item.remark || ''}
                              onChange={(e) => updateItem(item.id, { remark: e.target.value })}
                            />
                          </div>
                        )}

                        <div
                          className={`${
                            template.hasLaborColumn ? 'sm:col-span-6' : 'sm:col-span-12'
                          } flex items-end justify-end pb-1.5 text-xs`}
                        >
                          <span className="text-[#42526B] mr-2">Montant ligne :</span>
                          <strong className="font-mono text-sm text-[#0F1E36] tabular-nums">
                            {formatFCFA(computeLineTotal(item, template))}
                          </strong>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 4. Additional Charges, Notes, Payment Details & Signatures */}
          <div className="bg-white border border-[#E3DDD2] p-5 space-y-4">
            <h2 className="font-serif text-base font-semibold text-[#0F1E36] border-b border-[#E3DDD2] pb-3">
              4. Totaux, Paiement & Notes
            </h2>

            {template.hasAdditionalCharges && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-[#E3DDD2]">
                <div>
                  <label className={labelCls}>Libellé frais annexes</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.additionalChargesLabel}
                    onChange={(e) =>
                      setData((p) => ({ ...p, additionalChargesLabel: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Montant frais annexes (FCFA)</label>
                  <input
                    type="number"
                    min={0}
                    className={`${inputCls} font-mono tabular-nums`}
                    value={data.additionalCharges}
                    onChange={(e) =>
                      setData((p) => ({ ...p, additionalCharges: Number(e.target.value) || 0 }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Remise accordée (FCFA)</label>
                  <input
                    type="number"
                    min={0}
                    className={`${inputCls} font-mono tabular-nums`}
                    value={data.discount}
                    onChange={(e) =>
                      setData((p) => ({ ...p, discount: Number(e.target.value) || 0 }))
                    }
                  />
                </div>
                <div className="flex flex-col justify-end pb-1">
                  <span className="text-[11px] text-[#42526B]">Total général calculé</span>
                  <span className="font-mono text-base font-bold text-[#0F1E36] tabular-nums">
                    {formatFCFA(totals.finalTotal)}
                  </span>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {template.kind !== 'bon_livraison' &&
                template.kind !== 'fiche_stock' &&
                template.kind !== 'fiche_depenses' &&
                template.kind !== 'recu' && (
                  <div>
                    <label className={labelCls}>Détails de paiement (Wave / Orange Money / Banque)</label>
                    <input
                      type="text"
                      className={inputCls}
                      value={data.paymentDetails}
                      onChange={(e) => setData((p) => ({ ...p, paymentDetails: e.target.value }))}
                    />
                  </div>
                )}

              {(template.kind === 'devis' ||
                template.kind === 'facture_proforma' ||
                template.kind === 'bon_commande') && (
                <div>
                  <label className={labelCls}>Conditions générales</label>
                  <textarea
                    rows={2}
                    className={inputCls}
                    value={data.terms}
                    onChange={(e) => setData((p) => ({ ...p, terms: e.target.value }))}
                  />
                </div>
              )}

              <div>
                <label className={labelCls}>Notes / Observations</label>
                <textarea
                  rows={2}
                  className={inputCls}
                  value={data.notes}
                  onChange={(e) => setData((p) => ({ ...p, notes: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div>
                  <label className={labelCls}>Signataire gauche</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.signatoryLeftLabel}
                    onChange={(e) =>
                      setData((p) => ({ ...p, signatoryLeftLabel: e.target.value }))
                    }
                  />
                </div>
                <div>
                  <label className={labelCls}>Signataire droit</label>
                  <input
                    type="text"
                    className={inputCls}
                    value={data.signatoryRightLabel}
                    onChange={(e) =>
                      setData((p) => ({ ...p, signatoryRightLabel: e.target.value }))
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* RIGHT: Live A4 Document Preview */}
        <section
          className={`lg:col-span-7 lg:sticky lg:top-20 ${
            mobileTab === 'form' ? 'hidden lg:block' : 'block'
          }`}
        >
          <div className="no-print flex items-center justify-between mb-3 text-xs text-[#42526B]">
            <span>Aperçu en direct · Format A4</span>
            <span className="font-mono">
              {template.hasUnitColumn ? 'Colonne Unité (U) active' : 'Mise en page standard'}
              {template.hasLaborColumn ? ' · Main-d’œuvre active' : ''}
            </span>
          </div>
          <DocumentPreview data={data} template={template} />
        </section>
      </div>
    </div>
  );
};
