import { Component, inject, OnInit } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import {MatIconModule} from '@angular/material/icon';
import { TabelaListagemComponent } from "../../../shared/components/tabela-listagem/tabela-listagem.component";
import { UsersService } from '../../../core/services/admin/users/users.service';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { Observable } from 'rxjs';
import { User } from '../../../shared/types/User';

@Component({
  selector: 'app-usuarios-home',
  imports: [
    LayoutComponent,
    MatIconModule,
    TabelaListagemComponent
],
  templateUrl: './usuarios-home.component.html',
  styleUrl: './usuarios-home.component.scss'
})
export class UsuariosHomeComponent implements OnInit {

  userService = inject(UsersService);
  toast = inject(ToasterService);

  columns = [
    { key: 'id', label: 'id' },
    { key: 'name', label: 'Nome' },
    { key: 'email', label: 'E-mail' },
    { key:"privilege", label:'Privilégio' },
    { key: 'cefr', label: 'CEFR' },
    { key: 'studyTimeSeconds', label: 'Tempo de estudo' },
    { key: 'firstAccess', label: 'Primeiro Acesso' },
    { key: 'timeline', label: 'Cronograma', visible: false },
  ];
  users$!: Observable<User[]>;

  ngOnInit(): void {
    this.getUsers();
  };

  getUsers():void{
    this.users$ = this.userService.getAllUsers();
  };

  onEditUser(user: User) {
    console.log('Editar:', user);
    // lógica real aqui
  }

  onDeleteUser(user: User) {
    console.log('Deletar:', user);
    // lógica real aqui
  }

};
