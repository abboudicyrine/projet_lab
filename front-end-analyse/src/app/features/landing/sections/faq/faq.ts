import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FAQ_DATA } from '../../../../core/data/faq.data';
import { FaqItem } from '../../../../core/model/faq.model';

@Component({
  selector: 'app-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './faq.html',
  styleUrl: './faq.scss',
})
export class Faq {
  faqItems: FaqItem[] = FAQ_DATA;

  toggleItem(index: number): void {
    this.faqItems[index].isOpen = !this.faqItems[index].isOpen;
  }

  isOpen(index: number): boolean {
    return !!this.faqItems[index].isOpen;
  }
}
