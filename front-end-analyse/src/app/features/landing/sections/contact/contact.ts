import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LABORATORY_DATA } from '../../../../core/data/laboratory.data';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact {
  public labData = LABORATORY_DATA;
}
