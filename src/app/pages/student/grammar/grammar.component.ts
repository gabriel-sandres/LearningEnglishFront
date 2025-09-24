import { Component, inject, OnInit } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { User } from '../../../shared/types/User';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-grammar',
  imports: [LayoutComponent, MatCardModule, MatIconModule, MatButtonModule, MatProgressBarModule, CommonModule],
  templateUrl: './grammar.component.html',
  styleUrl: './grammar.component.scss'
})
export class GrammarComponent implements OnInit {

  authService = inject(AuthService);
  router = inject(Router);

  user: User | null = null;
  grammarProgress: number = 0;
  completedTopics: number = 0;
  totalTopics: number = 10;

  ngOnInit(): void {
    this.loadUserData();
    this.loadGrammarProgress();
  }

  loadUserData(): void {
    this.authService.loggedUser().subscribe({
      next: (user: User) => {
        this.user = user;
      },
      error: (error) => {
        console.error('Error loading user data:', error);
      }
    });
  }

  loadGrammarProgress(): void {
    // Mock data - será substituído por dados reais
    this.completedTopics = 3;
    this.grammarProgress = (this.completedTopics / this.totalTopics) * 100;
  }

  getFormattedDate(): string {
    if (this.user) {
      const date = new Date();
      const month = date.toLocaleString('pt-BR', { month: 'long' });
      const day = date.getDate();
      const year = date.getFullYear();
      return `Última atifffvvvvidade em ${year} - ${month} ${day}`;
    }
    return 'Última atividade em 2024 - Janeiro 15';
  }

  navigateToTopic(topicId: string) {
    console.log('Navigate to topic:', topicId);
    // Implementar navegação para tópico específico
  }

  navigateBack() {
    this.router.navigate(['/student']);
  }
}
