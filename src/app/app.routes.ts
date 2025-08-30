import { Routes } from '@angular/router';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { guestRoutes } from './routes/guest.routes';
import { adminRoutes } from './routes/admin.routes';
import { studentRoutes } from './routes/student.routes';

export const routes: Routes = [

  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },

  ...guestRoutes,

  ...studentRoutes,

  ...adminRoutes,

  // 404 route
  { path: 'not-found', component: NotFoundComponent },
  { path: '**', redirectTo: '/not-found' },

];
