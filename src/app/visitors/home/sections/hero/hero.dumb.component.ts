import { Component, input } from '@angular/core';
import { HeroContent } from './hero.interface';

@Component({
  imports: [],
  selector: 'app-hero',
  styleUrl: './hero.dumb.component.css',
  templateUrl: './hero.dumb.component.html',
})
export class HeroDumbComponent {
readonly heroContent = input.required<HeroContent>();
}
