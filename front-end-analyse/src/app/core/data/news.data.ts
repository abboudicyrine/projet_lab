import { NewsItem } from '../model/news-item.model';

// TODO V2 REAL DATA: verify accreditation/equipment/news claims with official laboratory staff
export const NEWS_DATA: NewsItem[] = [
  {
    id: 'news-1',
    title: 'Accréditation & Qualité',
    category: 'Certification',
    description: 'Engagé dans une démarche qualité continue pour garantir l\'exactitude et la fiabilité de toutes vos analyses.',
    icon: 'pi pi-verified',
    date: '2026',
    isUnverifiedDemo: true
  },
  {
    id: 'news-2',
    title: 'Équipements Technologiques de Pointe',
    category: 'Innovation',
    description: 'Utilisation d\'automates de dernière génération pour des diagnostics de biologie médicale précis et rapides.',
    icon: 'pi pi-database',
    date: '2026',
    isUnverifiedDemo: true
  },
  {
    id: 'news-3',
    title: 'Digitalisation des Services',
    category: 'Service',
    description: 'Modernisation continue de nos services pour simplifier la prise de rendez-vous et la remise des résultats.',
    icon: 'pi pi-mobile',
    date: '2026',
    isUnverifiedDemo: true
  },
  {
    id: 'news-4',
    title: 'Engagement Santé & Proximité',
    category: 'Information',
    description: 'Une équipe qualifiée à votre écoute à El Mourouj 6 pour répondre à tous vos besoins d\'examens biologiques.',
    icon: 'pi pi-globe',
    date: '2026',
    isUnverifiedDemo: true
  }
];
