import { Component, inject, OnInit, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { UserLoginPayload } from '../../shared/types/User';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { hasFormError } from '../../shared/utils/hasFormError';
import { ToasterService } from '../../core/services/swal/toaster.service';
import { AuthService } from '../../core/services/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent implements OnInit{

  hide = signal(true);
  loginForm!: FormGroup;
  hasFormError = hasFormError;
  toast = inject(ToasterService);
  authService = inject(AuthService);
  router = inject(Router);

  ngOnInit(): void {
    this.createForm();
  };

  createForm():void{

    this.loginForm = new FormGroup({
      email: new FormControl('',[Validators.required, Validators.email]),
      password: new FormControl('',[Validators.required, Validators.minLength(6)]),
    })

  };

  onSubmit():void{

    if(this.loginForm.invalid) return;

    const payload = this.loginForm.value as UserLoginPayload;

    this.authService.login(payload).subscribe({
      next:() => {

        this.router.navigateByUrl('/');
        this.toast.success("Login realizado com sucesso!");

      },
      error:(error) => {
        this.toast.error(error.error.message);
      }
    })

  };

  changeVisibility(event: MouseEvent): void {
    this.hide.update(value => !value);
    event.preventDefault();
    event.stopPropagation();
  };

};
