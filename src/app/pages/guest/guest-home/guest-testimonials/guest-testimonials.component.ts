import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface TestimonialItem {
  name: string;
  role: string;
  content: string;
  rating: number;
  level: string;
}

@Component({
  selector: 'app-guest-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-testimonials.component.html',
  styleUrl: './guest-testimonials.component.scss'
})
export class GuestTestimonialsComponent {
  testimonials: TestimonialItem[] = [
    {
      name: 'Maria Silva',
      role: 'Estudante de Marketing',
      content: 'Consegui manter a rotina e concluir um cronograma completo de 6 meses. A organização dos conteúdos fez toda a diferença no meu aprendizado!',
      rating: 5,
      level: 'A2 ? B2'
    },
    {
      name: 'João Santos',
      role: 'Desenvolvedor',
      content: 'Plataforma incrível! Os exercícios com feedback imediato me ajudaram muito a identificar pontos fracos. Recomendo para todos que querem aprender inglês sério.',
      rating: 5,
      level: 'B1 ? C1'
    },
    {
      name: 'Ana Costa',
      role: 'Professora',
      content: 'O que mais me impressiona é a qualidade acadêmica dos conteúdos. Sendo 100% gratuito, é uma oportunidade única para quem quer se dedicar ao inglês.',
      rating: 5,
      level: 'A1 ? B1'
    }
  ];

  studentInitials = ['A', 'B', 'C', 'D', 'E'];
}

