import { inject } from '@angular/core';
import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { ToasterService } from '../../services/swal/toaster.service';

export const authMatchGuard: CanMatchFn = () => {

  const toaster = inject(ToasterService);
  const auth = inject(AuthService);
  const router = inject(Router);

  if(!auth.token){
    toaster.error("Você não está logado!")
    return router.createUrlTree(['/login'])
  };

  return true;
};
