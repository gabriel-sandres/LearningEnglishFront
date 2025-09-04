import { Component, inject, OnInit } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { map } from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [
    CommonModule,
    MatIconModule,
    MatTooltipModule,
    RouterModule
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent implements OnInit {

  authService = inject(AuthService);
  toaster = inject(ToasterService);
  router = inject(Router);
  breakpoint = inject(BreakpointObserver);
  greetingMessage!:string;
  privilege = this.authService.currentUser?.privilege;

  isSmall$ = this.breakpoint.observe([Breakpoints.Handset, Breakpoints.Tablet]).pipe(
    map(r => r.matches)
  );

  ngOnInit():void{
    this.defineGreetingMessage();
  };

  defineGreetingMessage():void{

    if(this.privilege === 'student'){
      this.greetingMessage = `Seja bem vindo, student ${this.authService.userName}!`
    }else if(this.privilege === 'admin'){
      this.greetingMessage = `Seja bem vindo, admin ${this.authService.userName}!`
    };

  };

  logOff():void{

    Swal.fire({
      title: "Você tem certeza?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      cancelButtonText:"Cancelar",
      confirmButtonText: "Sim, deslogar!"
    }).then((result) => {
      if (result.isConfirmed) {
        this.authService.logout().subscribe();
        this.toaster.info("Deslogado com sucesso!");
      }
    });

  };

  redirectToPasswordReset():void{
    this.router.navigateByUrl('/password-reset');
  };

  redirectToCronograma():void{
    this.router.navigateByUrl('/student/cronograma');
  };

};
