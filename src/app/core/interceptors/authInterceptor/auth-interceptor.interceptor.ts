import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';
import { map, switchMap, take } from 'rxjs';

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {

  const token$ = inject(AuthService).token$;

  return token$.pipe(
    take(1),
    switchMap(token => {

      if (!token || req.headers.has('Authorization')) {
        return next(req);
      };

      return next(req.clone({
            setHeaders: { Authorization: `Bearer ${token}` },
          })
        );

      })
  );

};
