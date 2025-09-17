import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../../environments/environment';
import { Observable } from 'rxjs';
import { Question } from '../../../../shared/types/Question';

@Injectable({
  providedIn: 'root'
})
export class AdminQuestoesService {
  http = inject(HttpClient);
  url = environment.apiUrl;
  route = 'admin/questions';

  createQuestion(payload: Question): Observable<Question> {
    return this.http.post<Question>(`${this.url}${this.route}`, payload);
  }
}
