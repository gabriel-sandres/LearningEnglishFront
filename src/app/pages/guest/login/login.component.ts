import { AfterViewInit, Component, ElementRef, HostListener, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { hasFormError } from '../../../shared/utils/hasFormError';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { UserLoginPayload } from '../../../shared/types/User';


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
export class LoginComponent implements OnInit, AfterViewInit{

  @ViewChild('emailInput') emailInput!: ElementRef<HTMLInputElement>;

  hide = signal(true);
  capsLockOn = signal<boolean>(false);
  loginForm!: FormGroup;
  hasFormError = hasFormError;
  toast = inject(ToasterService);
  authService = inject(AuthService);
  router = inject(Router);

  ngOnInit(): void {
    this.createForm();
  };

  ngAfterViewInit(): void {
    setTimeout(() => this.emailInput.nativeElement.focus());
  };

  createForm():void{

    this.loginForm = new FormGroup({
      email: new FormControl('',[Validators.required, Validators.email]),
      password: new FormControl('',[Validators.required]),
    })

  };

  onSubmit():void{

    if(this.loginForm.invalid) return;

    const payload = this.loginForm.value as UserLoginPayload;

    this.authService.login(payload).subscribe({
      next:() => {

        this.authService.defineUserDestination();
        this.toast.success("Login realizado com sucesso!");

      },
      error:(error) => {
        this.toast.setTimerEnabled(false);
        this.toast.error(error.error.message);
      }
    })

  };

  changeVisibility(event: MouseEvent): void {
    this.hide.update(value => !value);
    event.preventDefault();
    event.stopPropagation();
  };

  @HostListener('document:keydown', ['$event'])
  @HostListener('document:keyup', ['$event'])
  detectCaps(event: KeyboardEvent) {
    this.capsLockOn.set(event.getModifierState && event.getModifierState('CapsLock'));
  };

};
