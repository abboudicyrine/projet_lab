export interface Certification {
  id: string;
  title: string;
  organization: string;
  type?: 'convention' | 'accreditation' | 'certification';
  certificateNumber?: string;
  issueDate?: string;
  expiryDate?: string;
  imageUrl?: string;
  documentUrl?: string;
  verified: boolean;
  active: boolean;
  description?: string;
  notes?: string;
}
