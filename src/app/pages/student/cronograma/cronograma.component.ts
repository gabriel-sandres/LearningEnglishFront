import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-cronograma',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './cronograma.component.html',
  styleUrl: './cronograma.component.scss'
})
export class CronogramaComponent implements OnInit {

  form!: FormGroup;
  toaster = inject(ToasterService);
  router = inject(Router);

  duracoes = [
    { valor: 3, label: '3 MESES' },
    { valor: 6, label: '6 MESES' },
    { valor: 12, label: '12 MESES' }
  ];

  ngOnInit(): void {
    this.createForm();
  };

  createForm():void{

    this.form = new FormGroup({
      duracao: new FormControl(3, Validators.required)
    });

  };

  onSubmit():void{

    if(this.form.invalid) return;

    this.toaster.success("Cronograma definido com sucesso!");
    this.router.navigateByUrl('/student');
  };

};
