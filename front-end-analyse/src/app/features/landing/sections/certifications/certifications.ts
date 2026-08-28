import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CERTIFICATIONS_DATA } from '../../../../core/data/certifications.data';
import { Certification } from '../../../../core/model/certification.model';

@Component({
  selector: 'app-certifications',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class Certifications {
  public certifications: Certification[] = CERTIFICATIONS_DATA.filter(c => c.active);

  public openDocument(url: string | undefined): void {
    if (url) {
      window.open(url, '_blank');
    }
  }
}
