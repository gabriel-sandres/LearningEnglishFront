import { Routes } from '@angular/router';
import { authMatchGuard } from '../core/guards/authGuard/authMatchGuard.guard';
import { StudentHomeComponent } from '../pages/student/student-home/student-home.component';

export const studentRoutes: Routes = [
  {
    path:'student',
    canMatch:[authMatchGuard],
    component: StudentHomeComponent
  },
  {
    path:'student/cronograma',
    canMatch:[authMatchGuard],
    loadComponent: () => import('../pages/student/cronograma/cronograma.component').then(c => c.CronogramaComponent)
  },
  {
    path:'student/grammar',
    canMatch:[authMatchGuard],
    loadComponent: () => import('../pages/student/grammar/grammar.component').then(c => c.GrammarComponent)
  },
  {
    path:'student/questoes',
    canMatch:[authMatchGuard],
    loadComponent: () => import('../pages/student/questoes/questoes.component').then(c => c.QuestoesComponent)
  },
  {
    path:'student/videos',
    canMatch:[authMatchGuard],
    loadComponent: () => import('../pages/student/videos/videos.component').then(c => c.VideosComponent)
  }
];
