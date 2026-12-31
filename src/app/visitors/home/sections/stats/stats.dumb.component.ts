import { Component, input } from '@angular/core';
import { StatsContent } from './stats.interface';

@Component({
  imports: [],
  selector: 'app-stats',
  styleUrl: './stats.dumb.component.css',
  templateUrl: './stats.dumb.component.html',
})
export class StatsDumbComponent {
  readonly statsContent = input.required<StatsContent>();
}
