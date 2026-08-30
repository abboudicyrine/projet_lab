import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { RippleModule } from 'primeng/ripple';

import { LABORATORY_DATA } from '../../data/laboratory.data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule, MenubarModule, ButtonModule, RippleModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header implements OnInit {
  public labData = LABORATORY_DATA;
  public items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      { label: 'Accueil', command: () => this.scrollTo('hero') },
      { label: 'Services', command: () => this.scrollTo('services') },
      { label: 'À propos', command: () => this.scrollTo('about') },
      { label: 'Certifications', command: () => this.scrollTo('certifications') },
      { label: 'Actualités', command: () => this.scrollTo('news') },
      { label: 'Contact', command: () => this.scrollTo('contact') },
      { label: 'Rendez-vous', command: () => this.scrollTo('appointment') }
    ];
  }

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
