import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToasterService } from '../../swal/toaster.service';
import { Observable } from 'rxjs';
import { SetTimeLineRes } from '../../../../shared/types/TimeLine';

@Injectable({
  providedIn: 'root'
})
export class CronogramaService {

  url = environment.apiUrl;
  route = 'student'
  http = inject(HttpClient);
  router = inject(Router);
  toast = inject(ToasterService);

  setTimeLine(timeLine: number): Observable<SetTimeLineRes>{
    return this.http.put<SetTimeLineRes>(`${this.url}${this.route}/updateTimeline`, timeLine)
  };

};
