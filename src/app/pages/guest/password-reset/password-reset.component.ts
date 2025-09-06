import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { CommonModule, Location } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { hasFormError } from '../../../shared/utils/hasFormError';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-password-reset',
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    CommonModule,
    ReactiveFormsModule,
    MatTooltipModule
  ],
  templateUrl: './password-reset.component.html',
  styleUrl: './password-reset.component.scss'
})
export class PasswordResetComponent implements OnInit{

  resetForm!: FormGroup;
  hasFormError = hasFormError;
  toast = inject(ToasterService);
  authService = inject(AuthService);
  router = inject(Router);
  location = inject(Location);

  ngOnInit(): void {
    this.createForm();
  };

  createForm():void{

    this.resetForm = new FormGroup({
      email: new FormControl('',[Validators.required, Validators.email])
    })

  };

  onSubmit():void{

    if(this.resetForm.invalid) return;

    const payload = this.resetForm.value as string;

    this.authService.resetPassword(payload).subscribe({
      next:() => {

        Swal.fire({
          title: "Sucesso!",
          text: "Verifique seu email!",
          icon: "success"
        });

      },
      error:(error) => {
        this.toast.setTimerEnabled(false);
        this.toast.error(error.error.message);
      }
    })

  };

  redirect():void{
    return this.location.back();
  };

};
