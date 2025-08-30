import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/components/header/header.component";
import { FooterComponent } from "./shared/components/footer/footer.component";
import { filter } from 'rxjs';
import { LoadingService } from './core/services/loading/loading.service';
import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterOutlet,
    HeaderComponent,
    FooterComponent,
    MatProgressSpinnerModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit{

 loadingService = inject(LoadingService);
 isLoading$ = this.loadingService.isLoading$;

 router = inject(Router);
 hideHeader = signal<boolean>(false);
 hideFooter = signal<boolean>(false);

 routesWithNoHeader:string[] = ["/login","/register","/not-found", "/password-reset", "/student/cronograma"];
 routesWithNoFooter:string[] = ["/login","/register","/not-found", "/password-reset", "/student/cronograma"];

 //Casos especiais onde a rota recebe atributos dinamicos
 hideHeaderSpecial = signal<boolean>(false);
 hideFooterSpecial = signal<boolean>(false);

 ngOnInit(): void {
   this.checkCurrentRoute();
 };

 checkCurrentRoute(): void{

  this.router.events.pipe(
    filter(event => event instanceof NavigationEnd)
  ).subscribe((event: NavigationEnd) => {
    const url = event.urlAfterRedirects;

    this.hideHeader.set(this.routesWithNoHeader.some((route) => route === url));
    this.hideFooter.set(this.routesWithNoFooter.some((route) => route === url));

    this.hideHeaderSpecial.set(url.includes("/password-reset-final"))
    this.hideFooterSpecial.set(url.includes("/password-reset-final"))

  });

 };

};
