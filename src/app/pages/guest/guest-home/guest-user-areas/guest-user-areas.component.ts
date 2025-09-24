import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface AreaFeature {
  title: string;
  description: string;
  items: string[];
  accent: 'primary' | 'accent';
  image: string;
  icon: 'graduation' | 'settings';
  cta: string;
}

@Component({
  selector: 'app-guest-user-areas',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-user-areas.component.html',
  styleUrl: './guest-user-areas.component.scss'
})
export class GuestUserAreasComponent {
  areas: AreaFeature[] = [
    {
      title: 'Área do Estudante',
      description: 'Sua jornada de aprendizado personalizada',
      items: [
        'Assista aulas organizadas por nível',
        'Responda exercícios interativos',
        'Acompanhe seu progresso detalhado',
        'Acesse cronogramas personalizados',
        'Receba feedback imediato'
      ],
      accent: 'primary',
      image: 'assets/landing/student-testimonial.jpg',
      icon: 'graduation',
      cta: 'Começar como Estudante'
    },
    {
      title: 'Área do Administrador',
      description: 'Gerencie conteúdos e acompanhe alunos',
      items: [
        'Gerencie aulas e materiais',
        'Crie e edite exercícios',
        'Monitore progresso dos alunos',
        'Administre usuários da plataforma',
        'Gere relatórios de desempenho'
      ],
      accent: 'accent',
      image: 'assets/landing/admin-illustration.jpg',
      icon: 'settings',
      cta: 'Acesso Administrativo'
    }
  ];
}

