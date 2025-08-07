// Données mockées pour le dashboard
export const productData = [
  { 
    id: 1, 
    nom: "Sneakers Premium", 
    boutique: "Urban Kicks",
    statut: "Validé", 
    dateCreation: "2025-07-28",
    dateValidation: "2025-08-05"
  },
  { 
    id: 2, 
    nom: "T-shirt Eco-responsable", 
    boutique: "Green Fashion",
    statut: "En attente", 
    dateCreation: "2025-08-01",
    dateValidation: null
  },
  { 
    id: 3, 
    nom: "Veste Jean Vintage", 
    boutique: "Retro Style",
    statut: "Validé", 
    dateCreation: "2025-07-15",
    dateValidation: "2025-07-25"
  },
  { 
    id: 4, 
    nom: "Pantalon Cargo", 
    boutique: "Urban Kicks",
    statut: "Refusé", 
    dateCreation: "2025-07-10",
    dateValidation: "2025-07-12"
  },
  { 
    id: 5, 
    nom: "Chapeau Panama", 
    boutique: "Accessoires Élégants",
    statut: "En attente", 
    dateCreation: "2025-08-03",
    dateValidation: null
  }
];

export const statsData = [
  {
    id: "products",
    label: "Produits",
    value: 127,
    change: 12,
    changeType: "increase",
    icon: "CubeIcon",
  },
  {
    id: "validations",
    label: "Validations",
    value: 94,
    change: 8,
    changeType: "increase",
    icon: "CheckCircleIcon",
  },
  {
    id: "boutiques",
    label: "Boutiques",
    value: 15,
    change: 2,
    changeType: "increase",
    icon: "ShoppingBagIcon",
  },
  {
    id: "pending",
    label: "En attente",
    value: 33,
    change: 5,
    changeType: "decrease",
    icon: "ClockIcon",
  },
];

export const chartData = [
  { mois: 'Jan', produits: 12, validations: 8 },
  { mois: 'Fév', produits: 19, validations: 15 },
  { mois: 'Mar', produits: 28, validations: 22 },
  { mois: 'Avr', produits: 32, validations: 28 },
  { mois: 'Mai', produits: 41, validations: 35 },
  { mois: 'Juin', produits: 35, validations: 32 },
  { mois: 'Juil', produits: 42, validations: 38 },
  { mois: 'Août', produits: 43, validations: 30 },
];

export const boutiqueData = [
  { nom: 'Urban Kicks', produits: 42, validations: 38 },
  { nom: 'Green Fashion', produits: 28, validations: 24 },
  { nom: 'Retro Style', produits: 35, validations: 30 },
  { nom: 'Accessoires Élégants', produits: 22, validations: 18 },
];

export const recentActivities = [
  {
    id: 1,
    type: 'validation',
    description: 'Validation de 3 nouveaux produits pour Urban Kicks',
    date: 'Il y a 2 heures'
  },
  {
    id: 2,
    type: 'document',
    description: 'Documents générés pour la collection Été de Green Fashion',
    date: 'Il y a 4 heures'
  },
  {
    id: 3,
    type: 'integration',
    description: 'Intégration Shopify terminée pour Retro Style',
    date: 'Il y a 1 jour'
  },
  {
    id: 4,
    type: 'refus',
    description: 'Refus de produit - informations incomplètes (Accessoires Élégants)',
    date: 'Il y a 2 jours'
  },
  {
    id: 5,
    type: 'boutique',
    description: 'Nouvelle boutique ajoutée: Mode Responsable',
    date: 'Il y a 3 jours'
  }
];
