import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface StepItem {
  step: string;
  icon: 'user' | 'settings' | 'play' | 'pen' | 'chart';
  title: string;
  description: string;
}

@Component({
  selector: 'app-guest-how-it-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-how-it-works.component.html',
  styleUrl: './guest-how-it-works.component.scss'
})
export class GuestHowItWorksComponent {
  steps: StepItem[] = [
    {
      step: '01',
      icon: 'user',
      title: 'Cadastre-se e escolha seu nível',
      description: 'Faça um teste rápido para identificar seu nível atual de inglês (A1 a C2).'
    },
    {
      step: '02',
      icon: 'settings',
      title: 'Defina seu cronograma',
      description: 'Escolha entre planos de 3, 6 ou 12 meses baseado na sua disponibilidade.'
    },
    {
      step: '03',
      icon: 'play',
      title: 'Assista às aulas em vídeo',
      description: 'Aprenda com conteúdo curado e organizado por especialistas em inglês.'
    },
    {
      step: '04',
      icon: 'pen',
      title: 'Pratique com exercícios',
      description: 'Reforce o aprendizado com exercícios interativos e feedback imediato.'
    },
    {
      step: '05',
      icon: 'chart',
      title: 'Acompanhe seu progresso',
      description: 'Veja sua evolução em tempo real com gráficos e métricas detalhadas.'
    }
  ];
}

