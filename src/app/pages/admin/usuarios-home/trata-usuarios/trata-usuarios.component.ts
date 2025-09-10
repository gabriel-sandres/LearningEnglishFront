import { Component, inject, OnInit, signal } from '@angular/core';
import { LayoutComponent } from "../../../../shared/components/layout/layout.component";
import { ActivatedRoute, Router } from '@angular/router';
import { UsersService } from '../../../../core/services/admin/users/users.service';
import { filter, map, take } from 'rxjs';

@Component({
  selector: 'app-trata-usuarios',
  imports: [LayoutComponent],
  templateUrl: './trata-usuarios.component.html',
  styleUrl: './trata-usuarios.component.scss'
})
export class TrataUsuariosComponent implements OnInit{

  router = inject(Router);
  route = inject(ActivatedRoute);
  isEdit = signal<boolean>(false);
  usersService = inject(UsersService);

  ngOnInit(){
    this.checkIfIsEdit();
  };

  checkIfIsEdit(): void {
    const user = history.state['user'];

    if (user) {
      this.isEdit.set(true);
      console.log(user);
    } else {
      console.log('Não é edição');
    };

  };

}
