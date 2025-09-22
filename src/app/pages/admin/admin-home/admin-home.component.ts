import { Component } from '@angular/core';
import { LayoutComponent } from "../../../shared/components/layout/layout.component";
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-admin-home',
  imports: [
    LayoutComponent,
    MatIconModule,
    RouterModule
  ],
  templateUrl: './admin-home.component.html',
  styleUrl: './admin-home.component.scss'
})
export class AdminHomeComponent {

}
