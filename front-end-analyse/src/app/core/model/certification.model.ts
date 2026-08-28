export interface Certification {
  id: string;
  title: string;
  organization: string;
  certificateNumber?: string;
  issueDate?: string;
  expiryDate?: string;
  imageUrl?: string;
  documentUrl?: string;
  verified: boolean;
  active: boolean;
  notes?: string;
}
