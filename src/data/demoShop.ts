export interface DemoShopDocumentRecord {
  id: string;
  reference: string;
  templateSlug: string;
  templateName: string;
  clientName: string;
  operatorName: string;
  amountFCFA: number | null;
  formatExported: 'PDF' | 'Word' | 'Excel';
  createdAt: string;
  status: 'Imprimé' | 'Exporté' | 'Brouillon';
}

export interface DemoShopTeamMember {
  id: string;
  name: string;
  role: string;
  station: string;
  documentsThisMonth: number;
  status: 'Actif' | 'En pause';
}

export const DEMO_SHOP_PROFILE = {
  shopName: 'Atelier Ndar & Dakar Impression',
  tagline: 'Photocopie · Reliure · Saisie & Édition de Documents Professionnels',
  address: 'Avenue Blaise Diagne × Rue 15, Plateau, Dakar',
  phone: '+221 77 540 12 30',
  email: 'atelier@ndar-impression.sn',
  ninea: 'NINEA 007441028 · RC SN-DKR-2020-A-1842',
  planName: 'Pro Boutique',
  planPriceFCFA: 5000,
  seatLimit: 5,
  activeSeats: 4,
  monthlyDocsCount: 318,
  defaultFooterNote: 'Édité et imprimé par Atelier Ndar & Dakar Impression — Dakar Plateau.',
  pinnedTemplateSlugs: [
    'facture-de-construction',
    'devis-de-construction',
    'facture-de-plomberie',
    'recu',
    'facture-proforma',
    'bon-de-livraison-chantier',
  ],
};

export const DEMO_SHOP_DOCUMENTS: DemoShopDocumentRecord[] = [
  {
    id: 'doc-1',
    reference: 'FAC-BTP-2026-014',
    templateSlug: 'facture-de-construction',
    templateName: 'Facture de construction',
    clientName: 'Entreprise Ndiaye & Fils BTP',
    operatorName: 'Aïssatou Diallo',
    amountFCFA: 3960000,
    formatExported: 'PDF',
    createdAt: '12/12/2026 · 10:42',
    status: 'Imprimé',
  },
  {
    id: 'doc-2',
    reference: 'REC-2026-0918',
    templateSlug: 'recu',
    templateName: 'Reçu',
    clientName: 'Mme Khady Diagne',
    operatorName: 'Moussa Faye',
    amountFCFA: 150000,
    formatExported: 'PDF',
    createdAt: '12/12/2026 · 09:15',
    status: 'Imprimé',
  },
  {
    id: 'doc-3',
    reference: 'DEV-PLB-2026-021',
    templateSlug: 'devis-de-plomberie',
    templateName: 'Devis de plomberie',
    clientName: 'Samba Plomberie & Sanitaire',
    operatorName: 'Aïssatou Diallo',
    amountFCFA: 387500,
    formatExported: 'Word',
    createdAt: '11/12/2026 · 16:30',
    status: 'Exporté',
  },
  {
    id: 'doc-4',
    reference: 'BL-CH-2026-204',
    templateSlug: 'bon-de-livraison-chantier',
    templateName: 'Bon de livraison chantier',
    clientName: 'Quincaillerie Centrale du Cap-Vert',
    operatorName: 'Cheikh Sarr',
    amountFCFA: null,
    formatExported: 'Excel',
    createdAt: '11/12/2026 · 14:10',
    status: 'Exporté',
  },
  {
    id: 'doc-5',
    reference: 'PRO-2026-0115',
    templateSlug: 'facture-proforma',
    templateName: 'Facture proforma',
    clientName: 'ONG Horizon Développement',
    operatorName: 'Moussa Faye',
    amountFCFA: 1521500,
    formatExported: 'PDF',
    createdAt: '10/12/2026 · 11:20',
    status: 'Imprimé',
  },
  {
    id: 'doc-6',
    reference: 'STK-MAG-2026-12',
    templateSlug: 'fiche-de-stock',
    templateName: 'Fiche de stock',
    clientName: 'Quincaillerie Touba Darou Salam',
    operatorName: 'Fatou Seck',
    amountFCFA: null,
    formatExported: 'Excel',
    createdAt: '09/12/2026 · 17:05',
    status: 'Brouillon',
  },
];

export const DEMO_SHOP_TEAM: DemoShopTeamMember[] = [
  {
    id: 'tm-1',
    name: 'Pape Omar Sarr',
    role: 'Gérant de boutique',
    station: 'Comptoir Principal',
    documentsThisMonth: 64,
    status: 'Actif',
  },
  {
    id: 'tm-2',
    name: 'Aïssatou Diallo',
    role: 'Opératrice saisie & BTP',
    station: 'Poste 01 — Devis & Métrés',
    documentsThisMonth: 128,
    status: 'Actif',
  },
  {
    id: 'tm-3',
    name: 'Moussa Faye',
    role: 'Opérateur comptoir',
    station: 'Poste 02 — Impression express',
    documentsThisMonth: 89,
    status: 'Actif',
  },
  {
    id: 'tm-4',
    name: 'Cheikh Sarr',
    role: 'Assistant mise en page',
    station: 'Poste 03 — Logos & Reliure',
    documentsThisMonth: 37,
    status: 'En pause',
  },
];
