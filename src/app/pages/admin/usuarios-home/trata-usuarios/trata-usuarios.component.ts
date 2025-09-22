import { AfterViewInit, Component, computed, ElementRef, HostListener, inject, OnInit, signal, ViewChild } from '@angular/core';
import { LayoutComponent } from "../../../../shared/components/layout/layout.component";
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsersService } from '../../../../core/services/admin/users/users.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { matchFieldsValidator } from '../../../../shared/validators/matchFields.validator';
import { passwordRulesValidator } from '../../../../shared/validators/passwordRule.validator';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { hasFormError } from '../../../../shared/utils/hasFormError';
import { ToasterService } from '../../../../core/services/swal/toaster.service';
import { UserCreatePayload, UserEditPayload } from '../../../../shared/types/User';

@Component({
  selector: 'app-trata-usuarios',
  imports: [
    LayoutComponent,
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
  templateUrl: './trata-usuarios.component.html',
  styleUrl: './trata-usuarios.component.scss'
})
export class TrataUsuariosComponent implements OnInit, AfterViewInit{

  @ViewChild('nameInput') nameInput!: ElementRef<HTMLInputElement>;

  hideLeft = signal(true);
  hideRight = signal(true);
  capsLockOn = signal<boolean>(false);
  router = inject(Router);
  route = inject(ActivatedRoute);
  hasFormError = hasFormError;
  toast = inject(ToasterService);

  isEdit = signal<boolean>(false);
  title = computed(() => this.isEdit() ? 'EDITE O USUÁRIO' : 'CRIE UM USUÁRIO');
  user = history.state['user'];

  usersService = inject(UsersService);
  userForm!: FormGroup

  ngOnInit(){
    this.createForm();
    this.checkIfIsEdit();
  };

  ngAfterViewInit(): void {
    setTimeout(() => this.nameInput.nativeElement.focus());
  };

  createForm():void{

    this.userForm = new FormGroup({
      name: new FormControl('',[Validators.required]),
      email: new FormControl('',[Validators.required, Validators.email]),
      password: new FormControl('', [Validators.required] ),
      confirmPassword: new FormControl('', [Validators.required]),
      cefr: new FormControl('',[Validators.required]),
      privilege: new FormControl('')
    },
    {
      validators:[
          matchFieldsValidator('password', 'confirmPassword'),
          passwordRulesValidator('password')
        ]
    });

  };

  checkIfIsEdit(): void {

    if (this.user) {
      this.isEdit.set(true);
      this.userForm.patchValue(this.user);

      this.userForm.get('password')?.disable();
      this.userForm.get('confirmPassword')?.disable();
      this.userForm.clearValidators();

      this.userForm.updateValueAndValidity();
    } else {
      console.log('Não é edição');
    };

  };

  onSubmit():void{

    if(this.userForm.invalid) return;

    if(this.isEdit()) this.editUser();
    else this.createUser();

  };

  formatPayload(): any {

    const formValue = this.userForm.getRawValue();
    const {confirmPassword, ...payload} = formValue;

    return payload ;
  };

  createUser():void{
     let payload = this.formatPayload() as UserCreatePayload;

      this.usersService.createUser(payload).subscribe({
          next:() => {
            this.router.navigateByUrl('/admin/usuarios-home');
            this.toast.success("Criacão realizada com sucesso!");
          },
          error:(error) => {
            this.toast.setTimerEnabled(false);
            this.toast.error(error.error.message);
          }
      });
  };

  editUser():void{
    let payload = this.formatPayload() as UserEditPayload;
    let {password,...payloadFinal} = payload
    payloadFinal.id = this.user.id;

      this.usersService.editUser(payloadFinal).subscribe({
        next:() => {
          this.router.navigateByUrl('/admin/usuarios-home');
          this.toast.success("Usuário editado com sucesso!");
        },
        error:(error) => {
          this.toast.setTimerEnabled(false);
          this.toast.error(error.error.message);
        }
    });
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
