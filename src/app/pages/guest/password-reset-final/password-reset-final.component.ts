import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnInit, signal, ViewChild, AfterViewInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink, Router } from '@angular/router';
import { hasFormError } from '../../../shared/utils/hasFormError';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { AuthService } from '../../../core/services/auth/auth.service';
import { matchFieldsValidator } from '../../../shared/validators/matchFields.validator';
import { passwordRulesValidator } from '../../../shared/validators/passwordRule.validator';


@Component({
  selector: 'app-password-reset-final',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    CommonModule,
    ReactiveFormsModule,
    MatTooltipModule
  ],
  templateUrl: './password-reset-final.component.html',
  styleUrl: './password-reset-final.component.scss'
})
export class PasswordResetFinalComponent implements OnInit, AfterViewInit{

  @ViewChild('passwordInput') passwordInput!: ElementRef<HTMLInputElement>;

  hideLeft = signal(true);
  hideRight = signal(true);
  redefineForm!: FormGroup;
  hasFormError = hasFormError;
  toast = inject(ToasterService);
  authService = inject(AuthService);
  router = inject(Router);

  ngOnInit(): void {
    this.createForm();
  };

  ngAfterViewInit(): void {
    setTimeout(() => this.passwordInput.nativeElement.focus());
  };

  createForm():void{

    this.redefineForm = new FormGroup({
      password: new FormControl('',[Validators.required]),
      confirmPassword: new FormControl('',[Validators.required])
    },
    {
      validators: [
        matchFieldsValidator('password', 'confirmPassword'),
        passwordRulesValidator('password')
      ]
    }
    );

  };

  onSubmit():void{

    if(this.redefineForm.invalid) return;

    const payload = this.redefineForm.value;

    //MUDAR AQUI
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

  changeVisibility(event: MouseEvent, whichOne:string): void {
    whichOne === 'left' ? this.hideLeft.update(value => !value) : this.hideRight.update(value => !value);
    event.preventDefault();
    event.stopPropagation();
  };

};
