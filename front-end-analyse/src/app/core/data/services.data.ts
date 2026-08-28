import { LaboratoryService } from '../model/service.model';

// TODO V2 REAL DATA: replace or expand with official list of laboratory services & test panels
export const LABORATORY_SERVICES_DATA: LaboratoryService[] = [
  {
    id: 'sanguines',
    title: 'Analyses Sanguines',
    description: 'Bilan complet, glycémie, cholestérol et autres paramètres essentiels.',
    icon: 'pi pi-heart-fill',
    order: 1,
    active: true
  },
  {
    id: 'biochimie',
    title: 'Biochimie',
    description: 'Étude approfondie des processus chimiques et biologiques de votre organisme.',
    icon: 'pi pi-chart-bar',
    order: 2,
    active: true
  },
  {
    id: 'microbiologie',
    title: 'Microbiologie',
    description: 'Détection et identification de micro-organismes pour un diagnostic précis.',
    icon: 'pi pi-filter',
    order: 3,
    active: true
  },
  {
    id: 'hormonales',
    title: 'Analyses Hormonales',
    description: 'Suivi rigoureux de vos équilibres hormonaux et endocriniens.',
    icon: 'pi pi-refresh',
    order: 4,
    active: true
  },
  {
    id: 'hematologie',
    title: 'Hématologie',
    description: 'Analyse détaillée des cellules sanguines et des troubles de la coagulation.',
    icon: 'pi pi-table',
    order: 5,
    active: true
  },
  {
    id: 'serologie',
    title: 'Sérologie',
    description: 'Recherche d’anticorps pour le dépistage de diverses pathologies.',
    icon: 'pi pi-shield',
    order: 6,
    active: true
  }
];
