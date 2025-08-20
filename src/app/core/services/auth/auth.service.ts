import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, distinctUntilChanged, map, Observable, tap } from 'rxjs';
import { User, UserLoginPayload, UserLoginResponse, UserRegisterPayload, UserRegisterResponse } from '../../../shared/types/User';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  url = environment.apiUrl;
  route = 'users'
  http = inject(HttpClient);

  private userSubject = new BehaviorSubject<User | null>(null);
  public readonly user$ = this.userSubject.asObservable();

  public readonly userName$ = this.userSubject.pipe(
    map(user => user?.name ?? null),
    distinctUntilChanged()
  );

  public readonly token$  = this.userSubject.pipe(
    map(value => value?.token ?? localStorage.getItem('jwt')),
    distinctUntilChanged()
  );

  constructor() {

    const raw = localStorage.getItem('user');
    if (raw) {
      try {
        const user = JSON.parse(raw);
        this.userSubject.next(user);
      } catch {
        localStorage.removeItem('user');
        localStorage.removeItem('jwt');
      }
    };

    this.token$.subscribe(token => {
      if (token) localStorage.setItem('jwt', token);
      else localStorage.removeItem('jwt');
    });

    this.user$.subscribe(user => {
      if (user) localStorage.setItem('user', JSON.stringify(user));
      else {
        localStorage.removeItem('user');
        localStorage.removeItem('jwt');
      }
    });

  };

  login(form: UserLoginPayload): Observable<User>{
    return this.http.post<UserLoginResponse>(`${this.url}${this.route}/login`, form).pipe(
      map(res => res.user),
      tap(user => {
        this.userSubject.next(user)
      })
    );
  };

  logout(): void {
    this.userSubject.next(null);
    localStorage.removeItem('user');
    localStorage.removeItem('jwt');
  };

  register(form:UserRegisterPayload):Observable<UserRegisterResponse>{
    return this.http.post<UserRegisterResponse>(`${this.url}${this.route}/cadastro`, form);
  };

  get token(): string | null {
    return this.userSubject.value?.token ?? localStorage.getItem('jwt');
  };

  get currentUser(): User | null {
    return this.userSubject.value;
  };

};
