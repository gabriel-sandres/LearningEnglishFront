import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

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
}
