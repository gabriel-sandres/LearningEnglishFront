import { AfterViewInit, Component, ElementRef, HostListener, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { hasFormError } from '../../../shared/utils/hasFormError';
import { matchFieldsValidator } from '../../../shared/validators/matchFields.validator';
import { passwordRulesValidator } from '../../../shared/validators/passwordRule.validator';
import { UserRegisterPayload } from '../../../shared/types/User';

@Component({
  selector: 'app-register',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    CommonModule,
    ReactiveFormsModule,
    MatSelectModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit, AfterViewInit{

  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;

  hideLeft = signal(true);
  hideRight = signal(true);
  capsLockOn = signal<boolean>(false);
  registerForm!: FormGroup;
  hasFormError = hasFormError;
  toast = inject(ToasterService);
  authService = inject(AuthService);
  router = inject(Router);

  ngOnInit(): void {
    this.createForm();
  };

  ngAfterViewInit(): void {
    setTimeout(() => this.nameInput.nativeElement.focus());
  };

  createForm():void{

    this.registerForm = new FormGroup({
      name: new FormControl('',[Validators.required]),
      email: new FormControl('',[Validators.required, Validators.email]),
      password: new FormControl('',[Validators.required]),
      confirmPassword: new FormControl('',[Validators.required]),
      cefr: new FormControl('',[Validators.required]),
    },
    {
      validators: [
        matchFieldsValidator('password', 'confirmPassword'),
        passwordRulesValidator('password')
      ]
    });

  };

  onSubmit():void{

    if(this.registerForm.invalid) return;

    const payload = this.formatPayload();

    this.authService.register(payload).subscribe({
      next:() => {
        this.router.navigateByUrl('/login');
        this.toast.success("Cadastro realizado com sucesso!");
      },
      error:(error) => {
        this.toast.setTimerEnabled(false);
        this.toast.error(error.error.message);
      }
    });

  };

  formatPayload(): UserRegisterPayload{

    const formValue = this.registerForm.getRawValue();
    const {confirmPassword, ...payload} = formValue;

    return payload as UserRegisterPayload;
  };

  changeVisibility(event: MouseEvent, whichOne:string): void {
    whichOne === 'left' ? this.hideLeft.update(value => !value) : this.hideRight.update(value => !value);
    event.preventDefault();
    event.stopPropagation();
  };

  @HostListener('document:keydown', ['$event'])
  @HostListener('document:keyup', ['$event'])
  detectCaps(event: KeyboardEvent) {
    this.capsLockOn.set(event.getModifierState && event.getModifierState('CapsLock'));
  };

};
