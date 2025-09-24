import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

interface FaqItem {
  question: string;
  answer: string;
}

@Component({
  selector: 'app-guest-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './guest-faq.component.html',
  styleUrl: './guest-faq.component.scss'
})
export class GuestFaqComponent {
  faqs: FaqItem[] = [
    {
      question: 'Como funciona o cadastro na plataforma?',
      answer: 'O cadastro é simples e gratuito! Você precisa apenas informar seu email, criar uma senha e fazer um teste rápido de nivelamento para identificarmos seu nível atual de inglês (A1 a C2). Após isso, você poderá escolher seu cronograma de estudos.'
    },
    {
      question: 'A plataforma é realmente 100% gratuita?',
      answer: 'Sim! Somos uma plataforma acadêmica totalmente gratuita. Todos os conteúdos, exercícios, acompanhamento de progresso e certificados são oferecidos sem custo algum. Nossa missão é democratizar o acesso ao ensino de inglês de qualidade.'
    },
    {
      question: 'Quais níveis de inglês são suportados?',
      answer: 'Oferecemos conteúdos para todos os níveis do Quadro Europeu Comum de Referência (CEFR): A1 (iniciante), A2 (básico), B1 (intermediário), B2 (intermediário-avançado), C1 (avançado) e C2 (proficiente). Nosso teste de nivelamento inicial ajuda a posicioná-lo no nível correto.'
    },
    {
      question: 'Como funcionam os cronogramas de estudo?',
      answer: 'Oferecemos três opções flexíveis: 3, 6 ou 12 meses. Cada cronograma é adaptado ao seu nível atual e objetivo final, com distribuição equilibrada de conteúdos teóricos, exercícios práticos e avaliações. Você pode estudar no seu próprio ritmo dentro do prazo escolhido.'
    },
    {
      question: 'Posso acompanhar meu progresso na plataforma?',
      answer: 'Absolutamente! Nossa plataforma oferece dashboards detalhados com gráficos de evolução, métricas de desempenho, estatísticas de exercícios concluídos e tempo de estudo. Você pode visualizar seu progresso por habilidade e por período.'
    },
    {
      question: 'Os certificados são reconhecidos academicamente?',
      answer: 'Sim! Nossos certificados de conclusão são emitidos com base em critérios acadêmicos rigorosos e podem ser utilizados para comprovação de conhecimento em inglês. Eles incluem informações sobre o nível CEFR atingido e as competências desenvolvidas.'
    },
    {
      question: 'Preciso estudar em horários específicos?',
      answer: 'Não! Uma das grandes vantagens da nossa plataforma é a flexibilidade total. Você pode acessar os conteúdos 24 horas por dia, 7 dias por semana, e estudar no horário que for mais conveniente para você. O importante é manter a consistência dentro do cronograma escolhido.'
    },
    {
      question: 'Como funciona o feedback dos exercícios?',
      answer: 'Nossos exercícios oferecem feedback imediato e detalhado. Ao finalizar uma atividade, você recebe explicações sobre as respostas corretas, dicas de gramática, sugestões de melhoria e recomendações de conteúdos para reforçar pontos específicos.'
    }
  ];

  activeIndex = 0;

  toggle(index: number): void {
    this.activeIndex = this.activeIndex === index ? -1 : index;
  }
}

