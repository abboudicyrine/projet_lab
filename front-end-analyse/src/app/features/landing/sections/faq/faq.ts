import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface FaqItem {
  question: string;
  answer: string;
  isOpen: boolean;
}

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  faqItems: FaqItem[] = [
    {
      question: 'Quels sont les horaires d’ouverture du laboratoire ?',
      answer: 'Notre laboratoire est ouvert du lundi au vendredi de 7h00 à 18h00, et le samedi de 7h00 à 13h00. Nous sommes fermés les dimanches et jours fériés.',
      isOpen: false
    },
    {
      question: 'Dois-je prendre rendez-vous pour une prise de sang ?',
      answer: 'La plupart des examens courants ne nécessitent pas de rendez-vous. Cependant, pour certains tests spécifiques (tests dynamiques, prélèvements bactériologiques), il est préférable de nous contacter au préalable.',
      isOpen: false
    },
    {
      question: 'Combien de temps faut-il pour obtenir les résultats ?',
      answer: 'La majorité des résultats d’analyses de routine sont disponibles le jour même à partir de 16h00. Certains examens spécialisés peuvent nécessiter plusieurs jours de traitement.',
      isOpen: false
    },
    {
      question: 'Comment puis-je consulter mes résultats en ligne ?',
      answer: 'Vous pouvez accéder à vos résultats via notre portail sécurisé en utilisant l’identifiant et le mot de passe provisoire qui vous seront remis lors de votre prélèvement.',
      isOpen: false
    },
    {
      question: 'Quels documents dois-je apporter pour mes examens ?',
      answer: 'Vous devez vous munir de votre ordonnance médicale, de votre carte d’identité nationale et, le cas échéant, de votre carte de prise en charge d’assurance.',
      isOpen: false
    },
    {
      question: 'Le laboratoire pratique-t-il le tiers-payant ?',
      answer: 'Oui, nous pratiquons le tiers-payant avec la CNAM et de nombreuses assurances privées conventionnées. Veuillez présenter votre carte de prise en charge valide.',
      isOpen: false
    }
  ];

  toggleItem(index: number): void {
    this.faqItems[index].isOpen = !this.faqItems[index].isOpen;
  }

  isOpen(index: number): boolean {
    return this.faqItems[index].isOpen;
  }
}
