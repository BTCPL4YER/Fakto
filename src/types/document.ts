export type CategoryId =
  | 'Construction'
  | 'Plomberie'
  | 'Électricité'
  | 'Quincaillerie'
  | 'Commerce général'
  | 'Services'
  | 'Livraison';

export type DocumentKind =
  | 'facture'
  | 'facture_proforma'
  | 'devis'
  | 'bon_commande'
  | 'bon_livraison'
  | 'recu'
  | 'liste_materiaux'
  | 'metre_travaux'
  | 'fiche_stock'
  | 'fiche_depenses';

export type DownloadFormat = 'docx' | 'xlsx' | 'pdf';

export const SUPPORTED_UNITS = [
  'm³',
  'm²',
  'ml',
  'kg',
  'tonne',
  'unité',
  'forfait',
  'litre',
  'sac',
  'pièce',
] as const;

export type UnitValue = (typeof SUPPORTED_UNITS)[number] | string;

export interface PartyInfo {
  name: string;
  address: string;
  phone: string;
  email: string;
  nineaOrRc?: string;
}

export interface StandardLineItem {
  id: string;
  designation: string;
  unit: UnitValue;
  quantity: number;
  unitPrice: number;
  laborCost: number;
  // Optional fields used by specialized layouts
  dimensionsNote?: string; // Métré des travaux (e.g., "12m x 4m x 0.15m")
  remark?: string; // Liste matériaux / observations
  orderedQty?: number; // Bon de livraison
  deliveredQty?: number; // Bon de livraison
  reference?: string; // Fiche de stock
  openingStock?: number; // Fiche de stock
  entries?: number; // Fiche de stock
  exits?: number; // Fiche de stock
  alertThreshold?: number; // Fiche de stock
  expenseDate?: string; // Fiche de dépenses
  expenseCategory?: string; // Fiche de dépenses
  expenseMethod?: string; // Fiche de dépenses
  receiptRef?: string; // Fiche de dépenses
}

export interface ReceiptDetails {
  receivedFrom: string;
  amountReceived: number;
  totalContractAmount: number;
  purpose: string;
  paymentMethod: string;
  location: string;
}

export interface DocumentData {
  templateSlug: string;
  kind: DocumentKind;
  title: string;
  reference: string;
  issueDate: string;
  dueDateOrValidity: string;
  deliveryDate: string;
  linkedReference: string;
  projectOrSite: string;
  deliveryAddress: string;
  logoDataUrl: string | null;
  business: PartyInfo;
  client: PartyInfo;
  items: StandardLineItem[];
  additionalCharges: number;
  additionalChargesLabel: string;
  discount: number;
  paymentDetails: string;
  notes: string;
  terms: string;
  signatoryLeftLabel: string;
  signatoryRightLabel: string;
  receipt: ReceiptDetails;
}

export interface TemplateConfig {
  slug: string;
  name: string;
  shortLabel: string;
  description: string;
  category: CategoryId;
  secondaryCategories?: CategoryId[];
  kind: DocumentKind;
  tier: 'free' | 'pro';
  formats: DownloadFormat[];
  hasUnitColumn: boolean;
  hasLaborColumn: boolean;
  hasUnitPriceColumn: boolean;
  hasAdditionalCharges: boolean;
  defaultTitle: string;
  referencePrefix: string;
  featured?: boolean;
  itemLabel: string;
  emitterLabel: string;
  counterpartyLabel: string;
  defaultData: Omit<DocumentData, 'templateSlug' | 'kind' | 'logoDataUrl'>;
}

export interface DocumentTotals {
  materialsSubtotal: number;
  laborSubtotal: number;
  subtotal: number;
  additionalCharges: number;
  discount: number;
  finalTotal: number;
  totalOrderedQty: number;
  totalDeliveredQty: number;
  totalRemainingQty: number;
  totalClosingStock: number;
  receiptRemainingBalance: number;
}
