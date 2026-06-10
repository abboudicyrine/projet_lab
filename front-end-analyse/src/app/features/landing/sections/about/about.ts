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
  pillars = [
    {
      title: 'Expertise Médicale',
      description: 'Une équipe de biologistes hautement qualifiés pour interpréter vos résultats avec précision.',
      icon: 'pi pi-user-plus'
    },
    {
      title: 'Équipements Modernes',
      description: 'Des technologies de pointe automatisées pour garantir fiabilité et rapidité d’exécution.',
      icon: 'pi pi-cog'
    },
    {
      title: 'Qualité Certifiée',
      description: 'Un engagement strict envers les normes de qualité internationales pour chaque analyse.',
      icon: 'pi pi-verified'
    }
  ];

  team = [
    { name: 'Dr. Yassine Ben Salem', role: 'Biologiste Médical', icon: 'pi pi-user' },
    { name: 'Mme. Cyrine Ammar', role: 'Responsable Qualité', icon: 'pi pi-shield' },
    { name: 'Mr. Ahmed Dridi', role: 'Technicien de Laboratoire', icon: 'pi pi-database' },
    { name: 'Mme. Ines Khemiri', role: 'Assistante Accueil Patients', icon: 'pi pi-users' }
  ];
}
