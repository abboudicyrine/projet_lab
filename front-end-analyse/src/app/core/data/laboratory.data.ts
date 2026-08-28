import { LaboratoryInfo } from '../model/laboratory-info.model';

export const LABORATORY_DATA: LaboratoryInfo = {
  name: 'Laboratoire d\'Analyses Médicales M6LAB',
  shortName: 'M6LAB',
  tagline: 'Laboratoire d\'Analyses Médicales',
  heroBadge: 'Expertise Médicale & Diagnostic de Pointe',
  heroTitle: 'Laboratoire d\'Analyses Médicales M6LAB',
  heroSubtitle: 'Des résultats précis, rapides et fiables pour votre santé. Nous mettons l\'innovation technologique au service de votre diagnostic.',

  biologist: {
    name: 'Dr. Jamila OUERTANI',
    spouseTitle: 'épouse GHODBANE',
    title: 'Pharmacien Biologiste',
    qualifications: [
      'Docteur en Pharmacie',
      'Pharmacien Biologiste'
    ],
    cnamConvention: 'Conventionné CNAM'
  },

  contact: {
    address: 'Av. 14 janvier, immeuble Hamza, RDC',
    buildingDetails: 'Locaux 6+7',
    city: 'El Mourouj',
    postalCode: '2074',
    country: 'Tunisie',
    phoneMobileWhatsApp: '+216 55 363 223',
    googleMapsUrl: '#'
  },

  googleRating: {
    rating: 4.6,
    maxRating: 5,
    reviewsCount: 9,
    reviewsLabel: '9 avis Google'
  },

  openingHours: {
    schedule: [
      { day: 'Lundi', hours: '07:00 – 19:00' },
      { day: 'Mardi', hours: '07:00 – 19:00' },
      { day: 'Mercredi', hours: '07:00 – 19:00' },
      { day: 'Jeudi', hours: '07:00 – 19:00' },
      { day: 'Vendredi', hours: '07:00 – 19:00' },
      { day: 'Samedi', hours: '07:00 – 15:00' },
      { day: 'Dimanche', hours: 'Fermé', isClosed: true }
    ],
    groupedSchedule: [
      { days: 'Lundi – Vendredi', hours: '07:00 – 19:00' },
      { days: 'Samedi', hours: '07:00 – 15:00' },
      { days: 'Dimanche', hours: 'Fermé', isClosed: true }
    ],
    weekday: 'Du Lundi au Vendredi: 07:00 – 19:00',
    saturday: 'Samedi: 07:00 – 15:00',
    sundayAndHolidays: 'Dimanche: Fermé'
  },

  socialLinks: {
    facebook: '#',
    whatsapp: 'https://wa.me/21655363223',
    instagram: '#'
  },

  // TODO V2 REAL DATA: replace with verified laboratory statistics
  heroStats: [
    { value: '4.6 ★', label: '9 avis Google', isPlaceholder: false },
    { value: '6/7j', label: 'Ouvert dès 07h00', isPlaceholder: false },
    { value: 'CNAM', label: 'Prise en charge', isPlaceholder: false }
  ],

  features: [
    {
      title: 'Précision Diagnostique',
      description: 'Analyses médicales réalisées avec rigueur sous la supervision directe du pharmacien biologiste.',
      icon: 'pi pi-check-circle'
    },
    {
      title: 'Qualité & Éthique',
      description: 'Respect strict des normes de sécurité et de confidentialité pour chaque patient.',
      icon: 'pi pi-shield'
    },
    {
      title: 'Expertise Reconnue',
      description: 'Une pratique basée sur des années d’expérience en biologie médicale.',
      icon: 'pi pi-verified'
    }
  ]
};
