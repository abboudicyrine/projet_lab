import { Component } from '@angular/core';
import { Hero } from '../sections/hero/hero';
import { Services } from '../sections/services/services';
import { About } from '../sections/about/about';
import { Certifications } from '../sections/certifications/certifications';
import { News } from '../sections/news/news';
import { Contact } from '../sections/contact/contact';
import { Appointment } from '../sections/appointment/appointment';
import { Chatbot } from '../sections/chatbot/chatbot';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [Hero, Services, About, Certifications, News, Contact, Appointment, Chatbot],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {

}
