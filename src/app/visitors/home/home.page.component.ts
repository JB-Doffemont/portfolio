import { Component } from '@angular/core';
import { HeroDumbComponent } from './sections/hero/hero.dumb.component';
import { HeroContent } from './sections/hero/hero.interface';

@Component({
  imports: [HeroDumbComponent],
  selector: 'app-home',
  styleUrl: './home.page.component.css',
  templateUrl: './home.page.component.html',
})
export class HomePageComponent {
 readonly heroContent: HeroContent = {
  availability: 'Disponible',
  role: 'DÉVELOPPEUR FULL STACK · JAVA · ANGULAR',
  title: 'Je conçois et maintiens des applications',
  titleHighlight: 'en production',
  description:
    'Spécialisé en Java et Angular, je conçois des solutions performantes, sécurisées et maintenables, du backend Spring Boot aux interfaces modernes Angular.',

  technologies: [
    'Java',
    'Spring Boot',
    'Angular',
    'PostgreSQL',
    'GitHub Actions',
    'Azure Cloud',
  ],

  callout: 'Des idées en solutions concrètes.',

  actions: {
    experiences: {
      label: 'Voir mon parcours',
      href: '#experiences',
    },
    contact: {
      label: 'Me contacter',
      href: '#contact',
    },
    resume: {
      label: 'Télécharger mon CV',
      href: '#resume',
    },
  },

  profile: {
    name: 'JB',
    imageSrc: '/images/profil.png',
    imageAlt: 'Portrait professionnel de JB',
    location: 'Nice, France',
  },
};
}
