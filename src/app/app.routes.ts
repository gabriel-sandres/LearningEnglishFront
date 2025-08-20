import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { authMatchGuard } from './core/guards/authGuard/authMatchGuard.guard';
import { roleMatchGuard } from './core/guards/roleGuard/roleMatchGuard.guard';
import { guestOnlyGuard } from './core/guards/guestOnlyGuard/guestOnlyGuard.guard';

export const routes: Routes = [

  {
    path:'',
    redirectTo:'/home',
    pathMatch:'full'
  },
  {
    path:'home',
    component: HomeComponent
  },
  { path: 'login',
    loadComponent: () =>  import('./pages/login/login.component').then(c => c.LoginComponent),
    canActivate: [guestOnlyGuard]
  },
  { path: 'register',
    loadComponent: () =>  import('./pages/register/register.component').then(c => c.RegisterComponent),
    canActivate: [guestOnlyGuard]
  },
  {
    path:'password-reset',
    canMatch:[authMatchGuard],
    loadComponent: () => import('./pages/password-reset/password-reset.component').then(c => c.PasswordResetComponent)
  },
  {
    path:'admin',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('./pages/admin/admin-home/admin-home.component').then(c => c.AdminHomeComponent),
    data:{ roles:['admin'] }
  },

  // 404 route
  { path: 'not-found', component: NotFoundComponent },
  { path: '**', redirectTo: '/not-found' },

];
