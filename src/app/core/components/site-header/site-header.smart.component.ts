import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-site-header',
  styleUrl: './site-header.smart.component.css',
  templateUrl: './site-header.smart.component.html'
})
export class SiteHeaderSmartComponent {
 readonly isMenuOpen = signal<boolean>(false);
 readonly navigationItems = [
  { label: 'ACCUEIL', href: '#home' },
  { label: 'PROJETS', href: '#projects' },
  { label: 'COMPÉTENCES', href: '#skills' },
  { label: 'EXPÉRIENCES', href: '#experiences' },
] as const;

 toggleMenu(): void {
  this.isMenuOpen.update(isOpen => !isOpen);
 }

 closeMenu(): void {
  this.isMenuOpen.set(false);
 }
}
