import { Routes } from '@angular/router';
import { authMatchGuard } from '../core/guards/authGuard/authMatchGuard.guard';
import { AdminHomeComponent } from '../pages/admin/admin-home/admin-home.component';
import { roleMatchGuard } from '../core/guards/roleGuard/roleMatchGuard.guard';


export const adminRoutes: Routes = [
  {
    path:'admin',
    canMatch:[authMatchGuard, roleMatchGuard],
    component: AdminHomeComponent,
    data:{ roles:['admin'] }
  },
  {
    path:'admin/criar-questao',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/admin-home/trata-questoes/trata-questoes.component').then(c => c.TrataQuestoesComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/editar-questao/:id',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/admin-home/trata-questoes/trata-questoes.component').then(c => c.TrataQuestoesComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/usuarios-home',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/usuarios-home/usuarios-home.component').then(c => c.UsuariosHomeComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/criar-usuario',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/usuarios-home/trata-usuarios/trata-usuarios.component').then(c => c.TrataUsuariosComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/editar-usuario/:id',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/usuarios-home/trata-usuarios/trata-usuarios.component').then(c => c.TrataUsuariosComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/videos-home',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/videos-home/videos-home.component').then(c => c.VideosHomeComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/criar-videos',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/videos-home/trata-videos/trata-videos.component').then(c => c.TrataVideosComponent),
    data:{ roles:['admin'] }
  },
  {
    path:'admin/editar-videos/:id',
    canMatch:[authMatchGuard, roleMatchGuard],
    loadComponent: () => import('../pages/admin/videos-home/trata-videos/trata-videos.component').then(c => c.TrataVideosComponent),
    data:{ roles:['admin'] }
  }
];
