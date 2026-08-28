import { Certification } from '../model/certification.model';

// TODO V2 REAL DATA: replace with verified laboratory certifications & ISO accreditations when official documentation is provided
export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cnam-convention',
    title: 'Conventionné CNAM',
    organization: 'Caisse Nationale d\'Assurance Maladie (CNAM Tunisie)',
    verified: true,
    active: true,
    notes: 'Prise en charge CNAM valide'
  }
];
