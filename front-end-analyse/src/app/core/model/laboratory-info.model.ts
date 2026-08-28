export interface BiologistInfo {
  name: string;
  spouseTitle?: string;
  title: string;
  qualifications: string[];
  cnamConvention: string;
}

export interface LaboratoryContact {
  address: string;
  buildingDetails: string;
  city: string;
  postalCode: string;
  governorate?: string;
  country: string;
  phoneLandline?: string;
  phoneMobileWhatsApp: string;
  email?: string;
  googleMapsUrl?: string;
}

export interface DailyOpeningHour {
  day: string;
  hours: string;
  isClosed?: boolean;
}

export interface GroupedOpeningHour {
  days: string;
  hours: string;
  isClosed?: boolean;
}

export interface OpeningHours {
  schedule: DailyOpeningHour[];
  groupedSchedule: GroupedOpeningHour[];
  weekday: string;
  saturday: string;
  sundayAndHolidays: string;
}

export interface SocialLinks {
  facebook?: string;
  whatsapp?: string;
  instagram?: string;
}

export interface GoogleRating {
  rating: number;
  maxRating: number;
  reviewsCount: number;
  reviewsLabel: string;
}

export interface HeroStat {
  value: string;
  label: string;
  isPlaceholder?: boolean;
}

export interface FeatureItem {
  title: string;
  description: string;
  icon: string;
}

export interface LaboratoryInfo {
  name: string;
  shortName: string;
  tagline: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  biologist: BiologistInfo;
  contact: LaboratoryContact;
  openingHours: OpeningHours;
  googleRating: GoogleRating;
  socialLinks: SocialLinks;
  heroStats: HeroStat[];
  features: FeatureItem[];
}
