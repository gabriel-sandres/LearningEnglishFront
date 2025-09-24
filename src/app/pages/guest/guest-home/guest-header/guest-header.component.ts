import { CommonModule, DOCUMENT } from '@angular/common';
import { Component, Inject, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

interface NavigationItem {
  label: string;
  fragment: string;
}

@Component({
  selector: 'app-guest-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './guest-header.component.html',
  styleUrl: './guest-header.component.scss'
})
export class GuestHeaderComponent {
  private readonly router = inject(Router);

  constructor(@Inject(DOCUMENT) private readonly document: Document) {}

  isMenuOpen = false;

  navigation: NavigationItem[] = [
    { label: 'Início', fragment: 'inicio' },
    { label: 'Funcionalidades', fragment: 'funcionalidades' },
    { label: 'Como Funciona', fragment: 'como-funciona' },
    { label: 'Contato', fragment: 'contato' }
  ];

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  redirectLogin(): void {
    this.closeMenu();
    this.router.navigateByUrl('/login');
  }

  redirectRegister(): void {
    this.closeMenu();
    this.router.navigateByUrl('/register');
  }

  scrollTo(fragment: string, event?: Event): void {
    event?.preventDefault();
    const target = this.document.getElementById(fragment);

    if (target) {
      this.closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}



