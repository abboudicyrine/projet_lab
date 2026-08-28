import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LABORATORY_SERVICES_DATA } from '../../../../core/data/services.data';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.scss',
})
export class Services {
  public services = LABORATORY_SERVICES_DATA;
}
