import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { ToasterService } from '../../core/services/swal/toaster.service';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    MatButtonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  toaster = inject(ToasterService);

  click():void{
    this.toaster.success("Swal esta funcionando!")
  };

}
