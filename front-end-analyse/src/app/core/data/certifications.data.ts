import { Certification } from '../model/certification.model';

// Real verified certifications data. Additional ISO certificates can be added here when official documentation is provided.
export const CERTIFICATIONS_DATA: Certification[] = [
  {
    id: 'cnam-convention',
    title: 'Conventionnement CNAM',
    organization: 'Caisse Nationale d\'Assurance Maladie (CNAM Tunisie)',
    type: 'convention',
    verified: true,
    active: true,
    description: 'Le laboratoire M6LAB est conventionné par la CNAM pour la prise en charge de vos examens de biologie médicale.',
    notes: 'Prise en charge CNAM valide'
  }
];
