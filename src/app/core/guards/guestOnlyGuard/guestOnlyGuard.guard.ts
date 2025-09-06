import { inject } from '@angular/core';
import { Router, UrlTree } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';
import { ToasterService } from '../../services/swal/toaster.service';

export function guestOnlyGuard(): boolean | UrlTree{

  const toaster = inject(ToasterService);
  const auth = inject(AuthService);
  const router = inject(Router);

  if(auth.token){
    toaster.setTimerEnabled(false);
    toaster.error("Você já está logado!")

    if(auth.currentUser?.privilege === 'student') return router.createUrlTree(['/student'])

    if(auth.currentUser?.privilege === 'admin') return router.createUrlTree(['/admin'])
  };

  return true;
};
