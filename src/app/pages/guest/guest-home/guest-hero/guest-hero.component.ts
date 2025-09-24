import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-guest-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-hero.component.html',
  styleUrl: './guest-hero.component.scss'
})
export class GuestHeroComponent {
  stats = [
    { value: '100%', label: 'Gratuito' },
    { value: 'A1-C2', label: 'Níveis CEFR' },
    { value: '3-12', label: 'Meses de Curso' }
  ];
}

