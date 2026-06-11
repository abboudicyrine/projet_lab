import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { Textarea } from 'primeng/textarea';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule, InputTextModule, Textarea, RippleModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  contactInfo = {
    address: 'Av. 14 Janvier, Immeuble Dorret El Mourouj 6',
    details: 'Bloc A, 2ème étage',
    city: '2074 El Mourouj 6, Ben Arous, Tunisie',
    phones: ['+216 79 402 336', '+216 55 363 223'],
    assurance: 'Conventionné CNAM'
  };

  onSubmit() {
    // Logique d'envoi du formulaire à implémenter si nécessaire
    console.log('Formulaire envoyé');
  }
}
