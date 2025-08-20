import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { ToasterService } from '../../services/swal/toaster.service';

export function guestOnlyGuard(): boolean | UrlTree{

  const toaster = inject(ToasterService);
  const auth = inject(AuthService);
  const router = inject(Router);

  if(auth.token){
    toaster.error("Você já está logado!")
    return router.createUrlTree(['/home'])
  };

  return true;
};
