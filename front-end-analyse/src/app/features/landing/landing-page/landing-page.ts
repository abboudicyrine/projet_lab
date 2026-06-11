import { Component } from '@angular/core';
import { Hero } from '../sections/hero/hero';
import { Services } from '../sections/services/services';
import { About } from '../sections/about/about';
import { News } from '../sections/news/news';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [Hero, Services, About, News],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {

}
