import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-guest-cta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-cta.component.html',
  styleUrl: './guest-cta.component.scss'
})
export class GuestCtaComponent {
  benefits = [
    'Cadastro gratuito em menos de 2 minutos',
    'Acesso imediato a todos os conteúdos',
    'Teste de nivelamento personalizado',
    'Cronograma adaptado ao seu ritmo'
  ];

  indicators = [
    { value: '100%', label: 'Gratuito' },
    { value: '500+', label: 'Estudantes' },
    { value: 'A1-C2', label: 'Níveis CEFR' },
    { value: '24/7', label: 'Acesso Total' }
  ];
}

