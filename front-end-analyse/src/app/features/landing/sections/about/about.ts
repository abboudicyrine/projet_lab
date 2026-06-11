import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  public biologist: any = {
    name: 'Dr. Jamila OUERTANI',
    title: 'épouse GHODBANE',
    qualifications: [
      'Docteur en Pharmacie',
      'Pharmacien Biologiste'
    ],
    convention: 'Conventionné CNAM'
  };

  public location: any = {
    address: 'Av. 14 Janvier, Immeuble Dorret El Mourouj 6',
    details: 'Bloc A, 2ème étage',
    city: '2074 El Mourouj 6, Ben Arous, Tunisie',
    phones: ['+216 79 402 336', '+216 55 363 223']
  };

  public features: any[] = [
    {
      title: 'Précision Diagnostique',
      description: 'Analyses médicales réalisées avec rigueur sous la supervision directe du pharmacien biologiste.',
      icon: 'pi pi-check-circle'
    },
    {
      title: 'Qualité & Éthique',
      description: 'Respect strict des normes de sécurité et de confidentialité pour chaque patient.',
      icon: 'pi pi-shield'
    },
    {
      title: 'Expertise Reconnue',
      description: 'Une pratique basée sur des années d’expérience en biologie médicale.',
      icon: 'pi pi-verified'
    }
  ];
}
