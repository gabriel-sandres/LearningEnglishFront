import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Question, QuestionResponse } from '../../../../shared/types/Question';

export interface PerformanceData {
  correctAnswers: number;
  wrongAnswers: number;
  totalQuestions: number;
  accuracyPercentage: number;
}

@Injectable({
  providedIn: 'root'
})
export class QuestoesService {

  url = environment.apiUrl;
  route = 'student';
  http = inject(HttpClient);

  getPerformanceData(): Observable<PerformanceData> {
    return this.http.get<PerformanceData>(`${this.url}${this.route}/performance`);
  }

  getQuestions(filters?: { cefr?: string; theme?: string; type?: string }): Observable<Question[]> {
    let params = '';
    if (filters) {
      const queryParams = new URLSearchParams();
      if (filters.cefr) queryParams.append('cefr', filters.cefr);
      if (filters.theme) queryParams.append('theme', filters.theme);
      if (filters.type) queryParams.append('type', filters.type);
      params = '?' + queryParams.toString();
    }
    return this.http.get<Question[]>(`${this.url}admin/receberQuestoes${params}`);
  }

  submitAnswer(questionId: string, selectedAnswer: 'A' | 'B' | 'C'): Observable<QuestionResponse> {
    return this.http.post<QuestionResponse>(`${this.url}${this.route}/responderQuestao`, {
      questionId,
      answer: selectedAnswer
    });
  }
}
