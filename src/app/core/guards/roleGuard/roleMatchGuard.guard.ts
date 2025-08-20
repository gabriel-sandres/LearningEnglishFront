import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { ToasterService } from '../../services/swal/toaster.service';

export const roleMatchGuard: CanMatchFn = (route) => {

  const toaster = inject(ToasterService);
  const router = inject(Router);
  const auth   = inject(AuthService);
  const allowed: string[] = (route.data as any)?.roles ?? [];

  const user = auth.currentUser;

  if (!user) {
    toaster.error("Você não está logado!")
    return router.createUrlTree(['/home']);
  };

  if(!allowed.includes(user.privilege)){
    toaster.error("Você não possui permissão!")
    return router.createUrlTree(['/home'])
  };

  return true
};

