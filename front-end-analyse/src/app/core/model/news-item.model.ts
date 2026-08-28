export interface NewsItem {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  date: string;
  isUnverifiedDemo?: boolean;
  readMoreUrl?: string;
}
