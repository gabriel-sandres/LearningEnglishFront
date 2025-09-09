import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { GetAllUsersResponse, User } from '../../../../shared/types/User';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  url = environment.apiUrl;
  route = 'users'
  http = inject(HttpClient);

  getAllUsers():Observable<User[]>{
    return this.http.get<GetAllUsersResponse>(`${this.url}${this.route}/listarUsuarios`).pipe(
      map(v => v.users)
    );
  };

  createUser(){};

  editUser(){};

  deleteUser(){};

};
