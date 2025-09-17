import { Component, inject, OnInit } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { QuestoesService } from '../../../core/services/student/questoes/questoes.service';
import { Question, QuestionResponse } from '../../../shared/types/Question';

@Component({
  selector: 'app-questoes',
  imports: [LayoutComponent, CommonModule, FormsModule],
  templateUrl: './questoes.component.html',
  styleUrl: './questoes.component.scss'
})
export class QuestoesComponent implements OnInit {
  questoesService = inject(QuestoesService);

  questions: Question[] = [];
  filteredQuestions: Question[] = [];
  loading = false;
  searchTerm = '';
  selectedFilters = { cefr: '', theme: '', type: '' };

  cefrLevels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  themes = ['Grammar', 'Vocabulary', 'Reading', 'Listening', 'Writing', 'Speaking', 'Geografia'];
  questionTypes = ['multiple-choice', 'fill-in-the-blank', 'true-false'];

  selectedAnswers: { [id: string]: 'A' | 'B' | 'C' } = {};
  answered: { [id: string]: QuestionResponse } = {};

  ngOnInit(): void {
    this.loadQuestions();
  }

loadQuestions(): void {
  this.loading = true;
  this.questoesService.getQuestions(this.selectedFilters).subscribe({
    next: (response: any) => {

      this.questions = response.questions;
      this.filteredQuestions = response.questions;

      this.loading = false;
    },
    error: (err) => {
      console.error('erro ao buscar as questões:', err);
      this.questions = [];
      this.filteredQuestions = [];
      this.loading = false;
    }
  });
}

  onSearch(): void {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) { this.filteredQuestions = this.questions; return; }
    this.filteredQuestions = this.questions.filter(q =>
      q.title.toLowerCase().includes(term) || q.theme.toLowerCase().includes(term)
    );
  }

  onFilterChange(): void { this.loadQuestions(); }

  selectAnswer(id: string, opt: 'A' | 'B' | 'C' ): void { this.selectedAnswers[id] = opt; }

  submitAnswer(q: Question): void {
    const id = q.id!;
    const ans = this.selectedAnswers[id];
    if (!ans) { return; }
    this.questoesService.submitAnswer(id, ans).subscribe({
      next: (res) => { this.answered[id] = res; },
      error: () => {}
    });
  }

  isAnswered(id: string): boolean { return !!this.answered[id]; }
  isCorrect(id: string): boolean { return this.answered[id]?.isCorrect || false; }
  getOptionClass(q: Question, opt: 'A' | 'B' | 'C'): string {
    const id = q.id!;
    const selected = this.selectedAnswers[id] === opt;
    const answered = this.isAnswered(id);
    const correct = this.isCorrect(id);
    const isCorrectOpt = q.response === opt;
    if (answered && isCorrectOpt) return 'option correct';
    if (answered && selected && !correct) return 'option incorrect';
    if (selected) return 'option selected';
    return 'option';
  }
}
