import { inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { AuthService } from './services/auth/auth.service';

export function initApp(): Promise<void> {
  const authService = inject(AuthService);

  if (authService.token) {
    return firstValueFrom(authService.loggedUser())
      .catch(err => {
        authService.logout();
      })
      .then(() => void 0);
  }

  return Promise.resolve();
};
