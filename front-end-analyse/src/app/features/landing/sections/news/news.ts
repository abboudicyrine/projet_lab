import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NEWS_DATA } from '../../../../core/data/news.data';

@Component({
  selector: 'app-news',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './news.html',
  styleUrl: './news.scss',
})
export class News {
  public newsItems = NEWS_DATA;
}
