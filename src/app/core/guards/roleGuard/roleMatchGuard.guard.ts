import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { ToasterService } from '../../services/swal/toaster.service';
import { map, tap } from 'rxjs';

export const roleMatchGuard: CanMatchFn = (route) => {

  const toaster = inject(ToasterService);
  const router = inject(Router);
  const auth = inject(AuthService);
  const allowed: string[] = (route.data as any)?.roles ?? [];

  const privilege = auth.currentUser?.privilege;

  if (!privilege) {
    toaster.error("Você não está logado!");
    return router.createUrlTree(['/login']);
  }

  if (!allowed.includes(privilege)) {
    toaster.error("Você não possui permissão!");
    return router.createUrlTree(['/student']);
  }

  return true;

};

