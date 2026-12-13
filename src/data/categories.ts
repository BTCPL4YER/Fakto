import { CategoryId } from '../types/document';

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  subtitle: string;
  description: string;
  image?: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'Construction',
    name: 'Construction',
    subtitle: 'BTP, gros œuvre & chantiers',
    description:
      'Factures, devis, bons de commande, métrés et listes de matériaux avec colonne Unité (U) et main-d’œuvre.',
    image: '/src/assets/images/cat_construction_site_1797190393040.jpg',
  },
  {
    id: 'Plomberie',
    name: 'Plomberie',
    subtitle: 'Sanitaire, tuyauterie & entretien',
    description:
      'Documents techniques pour plombiers : raccords, canalisations, pose sanitaire et suivi de main-d’œuvre.',
    image: '/src/assets/images/cat_artisan_workshop_1797190395117.jpg',
  },
  {
    id: 'Électricité',
    name: 'Électricité',
    subtitle: 'Installations & tableaux électriques',
    description:
      'Devis d’installation et factures électriques détaillant câblage au mètre linéaire, appareillage et pose.',
  },
  {
    id: 'Quincaillerie',
    name: 'Quincaillerie',
    subtitle: 'Vente de matériaux & inventaire',
    description:
      'Facturation au comptoir et fiches de stock quotidiennes avec entrées, sorties et seuils d’alerte.',
  },
  {
    id: 'Commerce général',
    name: 'Commerce général',
    subtitle: 'Gestion courante & caisse',
    description:
      'Reçus de paiement compacts, factures proforma et fiches de dépenses pour PME et commerces.',
  },
  {
    id: 'Services',
    name: 'Services',
    subtitle: 'Prestations & consulting',
    description:
      'Factures et devis de prestation de services adaptés aux prestataires, ateliers et consultants.',
  },
  {
    id: 'Livraison',
    name: 'Livraison',
    subtitle: 'Réception & suivi des quantités',
    description:
      'Bons de livraison avec contrôle des quantités commandées, livrées et restantes à livrer sur site.',
  },
];
