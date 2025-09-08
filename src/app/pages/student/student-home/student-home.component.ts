import { Component, inject, OnInit } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth/auth.service';
import { QuestoesService, PerformanceData } from '../../../core/services/student/questoes/questoes.service';
import { User } from '../../../shared/types/User';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-student-home',
  imports: [LayoutComponent, MatCardModule, MatIconModule, MatButtonModule, MatProgressBarModule, CommonModule],
  templateUrl: './student-home.component.html',
  styleUrl: './student-home.component.scss'
})

export class StudentHomeComponent implements OnInit {

  authService = inject(AuthService);
  questoesService = inject(QuestoesService);
  router = inject(Router);

  user: User | null = null;
  progressPercentage: number = 0;
  correctAnswers: number = 0;
  wrongAnswers: number = 0;
  accuracyPercentage: number = 0;

  ngOnInit(): void {
    this.loadUserData();
    this.loadPerformanceData();
  }

  loadUserData(): void {
    this.authService.loggedUser().subscribe({
      next: (user: User) => {
        this.user = user;
        this.calculateProgress();
      },
      error: (error) => {
        console.error('Error loading user data:', error);
      }
    });
  }

  loadPerformanceData(): void {
    this.questoesService.getPerformanceData().subscribe({
      next: (performanceData: PerformanceData) => {
        this.correctAnswers = performanceData.correctAnswers;
        this.wrongAnswers = performanceData.wrongAnswers;
        this.accuracyPercentage = performanceData.accuracyPercentage;
      },
      error: (error) => {
        console.error('Error loading performance data:', error);
        this.correctAnswers = 0;
        this.wrongAnswers = 0;
        this.accuracyPercentage = 0;
      }
    });
  }

  calculateProgress(): void {
    if (this.user) {
      const totalPossibleTime = 10; //valor mockado também
      this.progressPercentage = 10; //valor mockado
    }
  }

  getFormattedDate(): string {
    if (this.user) {
      const date = new Date();
      const month = date.toLocaleString('pt-BR', { month: 'long' });
      const day = date.getDate();
      const year = date.getFullYear();
      return `Nivel adicionado em ${year} - ${month} ${day}`;
    }
    return 'Nivel adicionado em 2024 - Janeiro 15';
  }

  navigateToGrammar() {
    this.router.navigate(['/student/grammar']);
  }

  navigateToVocabulary() {
    console.log('Navigate to Vocabulary');
  }

  navigateToTopics() {
    console.log('Navigate to Topics');
  }

  navigateToSchedule() {
    console.log('Navigate to Schedule');
  }

  navigateToQuestions() {
    this.router.navigate(['/student/questoes']);
  }
}
