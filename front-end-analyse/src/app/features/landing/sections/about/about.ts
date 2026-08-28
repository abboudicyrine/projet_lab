import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LABORATORY_DATA } from '../../../../core/data/laboratory.data';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  public labData = LABORATORY_DATA;
}
