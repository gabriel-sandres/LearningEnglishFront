import { Component } from '@angular/core';
import { GuestHeaderComponent } from './guest-header/guest-header.component';
import { GuestFooterComponent } from './guest-footer/guest-footer.component';
import { GuestHeroComponent } from './guest-hero/guest-hero.component';
import { GuestFeaturesComponent } from './guest-features/guest-features.component';
import { GuestHowItWorksComponent } from './guest-how-it-works/guest-how-it-works.component';
import { GuestUserAreasComponent } from './guest-user-areas/guest-user-areas.component';
import { GuestTestimonialsComponent } from './guest-testimonials/guest-testimonials.component';
import { GuestFaqComponent } from './guest-faq/guest-faq.component';
import { GuestCtaComponent } from './guest-cta/guest-cta.component';

@Component({
  selector: 'app-guest-home',
  standalone: true,
  imports: [
    GuestHeaderComponent,
    GuestHeroComponent,
    GuestFeaturesComponent,
    GuestHowItWorksComponent,
    GuestUserAreasComponent,
    GuestTestimonialsComponent,
    GuestFaqComponent,
    GuestCtaComponent,
    GuestFooterComponent
  ],
  templateUrl: './guest-home.component.html',
  styleUrl: './guest-home.component.scss'
})
export class GuestHomeComponent { }

