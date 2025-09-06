import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { ToasterService } from '../../../core/services/swal/toaster.service';
import { Router } from '@angular/router';
import { CronogramaService } from '../../../core/services/student/cronograma/cronograma.service';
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
  cronogramaService = inject(CronogramaService);
  router = inject(Router);

  timeLines = [
    { valor: 3, label: '3 MESES' },
    { valor: 6, label: '6 MESES' },
    { valor: 12, label: '12 MESES' }
  ];

  ngOnInit(): void {
    this.createForm();
  };

  createForm():void{

    this.form = new FormGroup({
      timeline: new FormControl(3, Validators.required)
    });

  };

  onSubmit():void{

    if(this.form.invalid) return;

    const payload = this.form.value as number;

    this.cronogramaService.setTimeLine(payload).subscribe({
      next:()=>{
        this.toaster.success("Cronograma definido com sucesso!");
        this.router.navigateByUrl('/student');

      },
      error:(err) => {

        this.toaster.setTimerEnabled(false);
        this.toaster.error(err.error.message);
      }
    });

  };

};
