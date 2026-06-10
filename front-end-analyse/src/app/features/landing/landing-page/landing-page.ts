import { Component } from '@angular/core';
import { Hero } from '../sections/hero/hero';
import { Services } from '../sections/services/services';

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [Hero, Services],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {

}
