import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  public services: any[] = [
    {
      title: 'Analyses Sanguines',
      description: 'Bilan complet, glycémie, cholestérol et autres paramètres essentiels.',
      icon: 'pi pi-heart-fill'
    },
    {
      title: 'Biochimie',
      description: 'Étude approfondie des processus chimiques et biologiques de votre organisme.',
      icon: 'pi pi-chart-bar'
    },
    {
      title: 'Microbiologie',
      description: 'Détection et identification de micro-organismes pour un diagnostic précis.',
      icon: 'pi pi-filter'
    },
    {
      title: 'Analyses Hormonales',
      description: 'Suivi rigoureux de vos équilibres hormonaux et endocriniens.',
      icon: 'pi pi-refresh'
    },
    {
      title: 'Hématologie',
      description: 'Analyse détaillée des cellules sanguines et des troubles de la coagulation.',
      icon: 'pi pi-table'
    },
    {
      title: 'Sérologie',
      description: 'Recherche d’anticorps pour le dépistage de diverses pathologies.',
      icon: 'pi pi-shield'
    }
  ];
}
