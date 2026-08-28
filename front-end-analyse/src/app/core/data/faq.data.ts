import { FaqItem } from '../model/faq.model';

export const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Quels sont les horaires d’ouverture du laboratoire ?',
    answer: 'Notre laboratoire est ouvert du lundi au vendredi de 7h00 à 18h00, et le samedi de 7h00 à 13h00. Nous sommes fermés les dimanches et jours fériés.',
    order: 1,
    isOpen: false
  },
  {
    id: 'faq-2',
    question: 'Dois-je prendre rendez-vous pour une prise de sang ?',
    answer: 'La plupart des examens courants ne nécessitent pas de rendez-vous. Cependant, pour certains tests spécifiques (tests dynamiques, prélèvements bactériologiques), il est préférable de nous contacter au préalable.',
    order: 2,
    isOpen: false
  },
  {
    id: 'faq-3',
    question: 'Combien de temps faut-il pour obtenir les résultats ?',
    answer: 'La majorité des résultats d’analyses de routine sont disponibles le jour même à partir de 16h00. Certains examens spécialisés peuvent nécessiter plusieurs jours de traitement.',
    order: 3,
    isOpen: false
  },
  {
    id: 'faq-4',
    question: 'Comment puis-je consulter mes résultats en ligne ?',
    answer: 'Vous pouvez accéder à vos résultats via notre portail sécurisé en utilisant l’identifiant et le mot de passe provisoire qui vous seront remis lors de votre prélèvement.',
    order: 4,
    isOpen: false
  },
  {
    id: 'faq-5',
    question: 'Quels documents dois-je apporter pour mes examens ?',
    answer: 'Vous devez vous munir de votre ordonnance médicale, de votre carte d’identité nationale et, le cas échéant, de votre carte de prise en charge d’assurance.',
    order: 5,
    isOpen: false
  },
  {
    id: 'faq-6',
    question: 'Le laboratoire pratique-t-il le tiers-payant ?',
    answer: 'Oui, nous pratiquons le tiers-payant avec la CNAM et de nombreuses assurances privées conventionnées. Veuillez présenter votre carte de prise en charge valide.',
    order: 6,
    isOpen: false
  }
];
