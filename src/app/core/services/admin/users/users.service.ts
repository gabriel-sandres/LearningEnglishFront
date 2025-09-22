import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, map, Observable, tap } from 'rxjs';
import { GetAllUsersResponse, User, UserCreatePayload, UserEditPayload, UserRegisterPayload, UserResponse } from '../../../../shared/types/User';

@Injectable({
  providedIn: 'root'
})
export class UsersService {

  url = environment.apiUrl;
  route = 'users'
  http = inject(HttpClient);

  private usersSubject = new BehaviorSubject<User[]>([])
  public users$ = this.usersSubject.asObservable();

  loadUsers(): void {
    this.http.get<GetAllUsersResponse>(`${this.url}${this.route}/listarUsuarios`)
      .pipe(map(res => res.users))
      .subscribe(users => this.usersSubject.next(users));
  };

  createUser(form: UserCreatePayload):Observable<UserResponse>{
    return this.http.post<UserResponse>(`${this.url}admin/adminCadastro`,form)
  };

  editUser(form: UserEditPayload):Observable<UserResponse> {
    return this.http.put<UserResponse>(`${this.url}${this.route}/atualizarUsuario`, form)
  };

  deleteUser(id: string): Observable<UserResponse> {
    return this.http.request<UserResponse>('DELETE', `${this.url}${this.route}/deletarUsuario`, {
      body: { id }
    }).pipe(
      tap(() => {
        const current = this.usersSubject.value;
        const updated = current.filter(user => user.id !== id);
        this.usersSubject.next(updated);
      })
    );
  };

};
