import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.html',
  styleUrl: './news.scss',
})
export class News {
  public newsItems: any[] = [
    {
      title: 'Accréditation ISO 15189',
      category: 'Certification',
      description: 'Notre laboratoire a renouvelé son accréditation ISO 15189, garantissant la qualité et la compétence de nos analyses.',
      icon: 'pi pi-verified',
      date: 'Juin 2026'
    },
    {
      title: 'Nouveau Séquenceur ADN',
      category: 'Innovation',
      description: 'Installation du dernier séquenceur nouvelle génération pour des diagnostics génétiques ultra-précis.',
      icon: 'pi pi-database',
      date: 'Mai 2026'
    },
    {
      title: 'Digitalisation des Résultats',
      category: 'Actualité',
      description: 'Déploiement de notre nouvelle plateforme sécurisée pour consulter vos résultats en temps réel sur mobile.',
      icon: 'pi pi-mobile',
      date: 'Avril 2026'
    },
    {
      title: 'Partenariat International',
      category: 'Expansion',
      description: 'Signature d’un accord de collaboration avec des centres de recherche européens pour les analyses rares.',
      icon: 'pi pi-globe',
      date: 'Mars 2026'
    }
  ];
}
