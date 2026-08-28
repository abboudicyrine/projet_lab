export interface LaboratoryService {
  id: string;
  title: string;
  description: string;
  icon: string;
  order: number;
  active: boolean;
  details?: string;
  preparationInstructions?: string;
}
