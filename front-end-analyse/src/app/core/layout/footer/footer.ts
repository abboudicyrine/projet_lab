import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  public currentYear: number = new Date().getFullYear();
  
  public professional: any = {
    name: 'Dr. Jamila OUERTANI',
    title: 'épouse GHODBANE',
    roles: ['Pharmacien Biologiste', 'Docteur en Pharmacie'],
    assurance: 'Conventionné CNAM'
  };

  public contact: any = {
    address: 'Av. 14 Janvier, Immeuble Dorret El Mourouj 6',
    details: 'Bloc A, 2ème étage',
    city: '2074 El Mourouj 6, Ben Arous, Tunisie',
    phones: [
      { label: 'Fixe', value: '+216 79 402 336', link: 'tel:+21679402336' },
      { label: 'Mobile / WhatsApp', value: '+216 55 363 223', link: 'https://wa.me/21655363223' }
    ]
  };

  public scrollTo(sectionId: string) {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 85;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  }
}
