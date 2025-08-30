import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, distinctUntilChanged, map, Observable, tap } from 'rxjs';
import { LoggedUserResponse, User, UserLoginPayload, UserLoginResponse, UserRegisterPayload, UserRegisterResponse } from '../../../shared/types/User';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  url = environment.apiUrl;
  route = 'users'
  http = inject(HttpClient);
  router = inject(Router);

  private userSubject = new BehaviorSubject<User | null>(null);
  public readonly user$ = this.userSubject.asObservable();

  constructor() {

    const token = localStorage.getItem('jwt');
    if (!token) {
      this.clearStorage();
    };

  };

  login(form: UserLoginPayload): Observable<User>{
    return this.http.post<UserLoginResponse>(`${this.url}${this.route}/login`, form).pipe(
      map(res => res.user),
      tap(user => {
        if (user.token) {
          localStorage.setItem('jwt', user.token);
        };
        this.userSubject.next(user)
      })
    );
  };

  logout():Observable<void> {
    return this.http.post<void>(`${this.url}${this.route}/logout`, null).pipe(
      tap(() => {
        this.userSubject.next(null);
        this.clearStorage();
        this.router.navigateByUrl('/login');
      })
    )
  };

  register(form:UserRegisterPayload):Observable<UserRegisterResponse>{
    return this.http.post<UserRegisterResponse>(`${this.url}${this.route}/cadastro`, form);
  };

  loggedUser():Observable<User>{
    return this.http.get<LoggedUserResponse>(`${this.url}${this.route}/me`).pipe(
      map(res => res.user),
      tap(user => {
        const currentToken = localStorage.getItem('jwt');
        this.userSubject.next({ ...user, token: currentToken! });
      })
    );
  };

  get token(): string | null {
    return localStorage.getItem('jwt');
  };

  get currentUser(): User | null {
    return this.userSubject.value;
  };

  get userName(): string{
    return this.userSubject.value?.name ?? 'Visitante';
  }

  private clearStorage() {
    localStorage.removeItem('jwt');
  };

};
