import { HttpHandlerFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../services/auth/auth.service';

export function authInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn) {

  const authService = inject(AuthService);

  const token = authService.token;

    if (token) {
      const cloned = req.clone({
        withCredentials: true,
        setHeaders: {
          Authorization: `Bearer ${token}`
        },
      });

      return next(cloned);
    }

    return next(req.clone({ withCredentials: true }));

};
