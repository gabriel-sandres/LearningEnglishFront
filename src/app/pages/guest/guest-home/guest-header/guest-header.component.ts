import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-guest-header',
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './guest-header.component.html',
  styleUrl: './guest-header.component.scss'
})
export class GuestHeaderComponent {

  router = inject(Router);

  redirecLogin():void{
    this.router.navigateByUrl('/login');
  };

  redirectRegister():void{
    this.router.navigateByUrl('/register')
  };

};
