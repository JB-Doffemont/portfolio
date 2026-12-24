import { Component } from '@angular/core';
import { HeroDumbComponent } from './sections/hero/hero.dumb.component';

@Component({
  imports: [HeroDumbComponent],
  selector: 'app-home',
  styleUrl: './home.page.component.css',
  templateUrl: './home.page.component.html',
})
export class HomePageComponent {}
