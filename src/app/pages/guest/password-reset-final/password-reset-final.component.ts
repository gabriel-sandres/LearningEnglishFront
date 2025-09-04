import { CommonModule } from '@angular/common';
import { Component, ElementRef, inject, OnInit, signal, ViewChild, AfterViewInit, HostListener } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { hasFormError } from '../../../shared/utils/hasFormError';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { AuthService } from '../../../core/services/auth/auth.service';
import { matchFieldsValidator } from '../../../shared/validators/matchFields.validator';
import { passwordRulesValidator } from '../../../shared/validators/passwordRule.validator';
import { jwtDecode } from 'jwt-decode';

interface JwtPayload {
  id?: string;
};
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
  capsLockOn = signal<boolean>(false);
  redefineForm!: FormGroup;
  hasFormError = hasFormError;
  toast = inject(ToasterService);
  authService = inject(AuthService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  token!:string | null;

  ngOnInit(): void {
    this.createForm();
    this.setToken();
  };

  ngAfterViewInit(): void {
    setTimeout(() => this.passwordInput.nativeElement.focus());
    this.passwordInput.nativeElement.addEventListener('key', () => {

    })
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

    const {password} = this.redefineForm.value;
    const id = this.extractIdFromToken(this.token);

    const payload = {password, id};

    this.authService.redefinePassword(payload, this.token).subscribe({
      next:() => {

        if(this.authService.currentUser?.token) this.authService.clearStorage();

        this.router.navigateByUrl('/login');
        this.toast.success("Senha modificada com sucesso!");
      },
      error:(error) => {
        this.toast.setTimerEnabled(false);
        this.toast.error(error.error.message);
      }
    })

  };

  extractIdFromToken(token: string | null): string | null{
    if (!token) return null;

    try {
      const decoded = jwtDecode<JwtPayload>(token);
      return decoded.id ?? null;
    } catch (e) {
      console.error('Erro ao decodificar token', e);
      return null;
    };

  };

  changeVisibility(event: MouseEvent, whichOne:string): void {
    whichOne === 'left' ? this.hideLeft.update(value => !value) : this.hideRight.update(value => !value);
    event.preventDefault();
    event.stopPropagation();
  };

  setToken():void{
    const tokenNaUrlSujo = this.route.snapshot.paramMap.get('token');
    const tokenLimpo = tokenNaUrlSujo?.slice(tokenNaUrlSujo.lastIndexOf(':')+1);
    this.token = tokenLimpo!;
  };

  @HostListener('document:keydown', ['$event'])
  @HostListener('document:keyup', ['$event'])
  detectCaps(event: KeyboardEvent) {
    this.capsLockOn.set(event.getModifierState && event.getModifierState('CapsLock'));
  };

};
