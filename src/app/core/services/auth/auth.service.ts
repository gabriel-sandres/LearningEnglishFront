import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { BehaviorSubject, catchError, map, Observable, tap, throwError } from 'rxjs';
import { RedefinePasswordResponse, User, UserLoginPayload, UserLoginResponse, UserRegisterPayload, UserRegisterResponse } from '../../../shared/types/User';
import { Router } from '@angular/router';
import { ToasterService } from '../swal/toaster.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  url = environment.apiUrl;
  route = 'users'
  http = inject(HttpClient);
  router = inject(Router);
  toast = inject(ToasterService);

  private userSubject = new BehaviorSubject<User | null>(null);
  public readonly user$ = this.userSubject.asObservable();

  constructor(){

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

  loggedUser(): Observable<User> {
    return this.http.get<User>(`${this.url}${this.route}/me`).pipe(
      tap(user => {
        this.userSubject.next(user);
      }),
      catchError(err => {
        if (err.status === 401) {
          this.clearStorage();
          this.toast.setTimerEnabled(false);
          this.toast.error("Token expirado, faca login novamente!");
          this.router.navigateByUrl('/login');
        }
        return throwError(() => err);
      })
    );
  };

  resetPassword(email:string): Observable<{message:string}>{
    return this.http.post<{message:string}>(`${this.url}${this.route}/recuperarSenha`, email);
  };

  redefinePassword(obj:{id:string | null, password:string}, token:string | null): Observable<RedefinePasswordResponse>{
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.post<RedefinePasswordResponse>(`${this.url}${this.route}/redefinirSenha`, obj, { headers });
  };

  defineUserDestination():void{
    const firstAccess = this.currentUser?.firstAccess

      if (this.currentUser) {

        if (this.currentUser.privilege === 'student') {
          firstAccess ? this.router.navigateByUrl('/student/cronograma') : this.router.navigateByUrl('/student');
        };

        if (this.currentUser.privilege === 'admin') this.router.navigateByUrl('/admin');
      };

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

  clearStorage():void {
    localStorage.removeItem('jwt');
  };

};
