import { Routes } from '@angular/router';
import { guestOnlyGuard } from '../core/guards/guestOnlyGuard/guestOnlyGuard.guard';
import { LoginComponent } from '../pages/guest/login/login.component';
import { GuestHomeComponent } from '../pages/guest/guest-home/guest-home.component';

export const guestRoutes: Routes = [
  {
    path:'home',
    component: GuestHomeComponent
  },
  {
    path: 'login',
    component: LoginComponent,
    canActivate: [guestOnlyGuard]
  },
  {
    path: 'register',
    loadComponent: () =>  import('../pages/guest/register/register.component').then(c => c.RegisterComponent),
    canActivate: [guestOnlyGuard]
  },
  {
    path:'password-reset',
    loadComponent: () => import('../pages/guest/password-reset/password-reset.component').then(c => c.PasswordResetComponent)
  },
  {
    path:'password-reset-final/:token',
    loadComponent: () => import('../pages/guest/password-reset-final/password-reset-final.component').then(c => c.PasswordResetFinalComponent)
  }
];
