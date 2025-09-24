import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface FeatureItem {
  icon: 'book' | 'target' | 'calendar' | 'trend' | 'users' | 'award';
  title: string;
  description: string;
  accent: 'primary' | 'accent';
}

@Component({
  selector: 'app-guest-features',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-features.component.html',
  styleUrl: './guest-features.component.scss'
})
export class GuestFeaturesComponent {
  features: FeatureItem[] = [
    {
      icon: 'book',
      title: 'Curadoria de Conteúdos',
      description: 'Conteúdos gratuitos organizados por níveis CEFR (A1 a C2) com qualidade acadêmica.',
      accent: 'primary'
    },
    {
      icon: 'target',
      title: 'Exercícios com Feedback',
      description: 'Pratique com exercícios interativos e receba feedback imediato para acelerar o aprendizado.',
      accent: 'accent'
    },
    {
      icon: 'calendar',
      title: 'Cronogramas Flexíveis',
      description: 'Escolha entre planos de 3, 6 ou 12 meses adaptados ao seu ritmo de estudo.',
      accent: 'primary'
    },
    {
      icon: 'trend',
      title: 'Progresso em Tempo Real',
      description: 'Acompanhe sua evolução com gráficos detalhados e métricas de desempenho.',
      accent: 'accent'
    },
    {
      icon: 'users',
      title: 'Comunidade Ativa',
      description: 'Conecte-se com outros estudantes e compartilhe experiências de aprendizado.',
      accent: 'primary'
    },
    {
      icon: 'award',
      title: 'Certificação Acadêmica',
      description: 'Receba certificados de conclusão reconhecidos academicamente.',
      accent: 'accent'
    }
  ];
}

