import { Component } from '@angular/core';
import { Hero } from '../sections/hero/hero';
import { Services } from '../sections/services/services';
import { About } from '../sections/about/about';
import { News } from '../sections/news/news';
import { Faq } from '../sections/faq/faq';
import { Contact } from '../sections/contact/contact';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [Hero, Services, About, News, Faq, Contact],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {

}
