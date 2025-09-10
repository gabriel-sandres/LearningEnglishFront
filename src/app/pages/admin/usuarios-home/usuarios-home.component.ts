import { Component, inject, OnInit } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import { MatIconModule } from '@angular/material/icon';
import { TabelaListagemComponent } from "../../../shared/components/tabela-listagem/tabela-listagem.component";
import { UsersService } from '../../../core/services/admin/users/users.service';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { User } from '../../../shared/types/User';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-usuarios-home',
  imports: [
    LayoutComponent,
    MatIconModule,
    TabelaListagemComponent,
    RouterModule
],
  templateUrl: './usuarios-home.component.html',
  styleUrl: './usuarios-home.component.scss'
})
export class UsuariosHomeComponent implements OnInit {

  usersService = inject(UsersService);
  toast = inject(ToasterService);
  router = inject(Router);

  columns = [
    { key: 'id', label: 'id', visible: true },
    { key: 'name', label: 'Nome', visible: true },
    { key: 'email', label: 'E-mail', visible: true },
    { key:"privilege", label:'Privilégio', visible: true },
    { key: 'cefr', label: 'CEFR', visible: true },
    { key: 'studyTimeSeconds', label: 'Tempo de estudo', visible: true },
    { key: 'firstAccess', label: 'Primeiro Acesso', visible: true  },
    { key: 'timeline', label: 'Cronograma', visible: false },
  ];

  ngOnInit(): void {
    this.usersService.loadUsers();
  };

  onEditUser(user: User) {
    this.router.navigate([`/admin/editar-usuario/${user.id}`], {
      state: { user }
    });
  };

  onDeleteUser(user: User) {
      Swal.fire({
        title: "Deseja continuar com a exclusão?",
        icon: "warning",
        showCancelButton: true,
        cancelButtonText:"NÃO",
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "SIM"
      }).then((result) => {
        if (result.isConfirmed) {
          this.usersService.deleteUser(user.id).subscribe({
            next: () => {
              Swal.fire({
                title: "Deletado!",
                text: "O usuário foi deletado.",
                icon: "success"
              });
            },
            error: (err) => {
              Swal.fire({
                title: "Erro!",
                text: err.error.message,
                icon: "error"
              });
            }
          });
        }
      });
  };

};
