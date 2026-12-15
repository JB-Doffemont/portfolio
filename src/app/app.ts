import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteHeaderSmartComponent } from './core/components/site-header/site-header.smart.component';

@Component({
  imports: [RouterOutlet, SiteHeaderSmartComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('portfolio');
}
