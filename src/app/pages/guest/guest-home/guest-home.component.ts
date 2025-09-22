import { Component } from '@angular/core';
import { GuestHeaderComponent } from "./guest-header/guest-header.component";
import { GuestFooterComponent } from "./guest-footer/guest-footer.component";

@Component({
  selector: 'app-guest-home',
  imports: [GuestHeaderComponent, GuestFooterComponent],
  templateUrl: './guest-home.component.html',
  styleUrl: './guest-home.component.scss'
})
export class GuestHomeComponent {

}
