import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./shared/components/header/header.component";
import { FooterComponent } from "./shared/components/footer/footer.component";
import { distinctUntilChanged, filter, map, shareReplay, startWith } from 'rxjs';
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
export class AppComponent{

 loadingService = inject(LoadingService);
 isLoading$ = this.loadingService.isLoading$;

 router = inject(Router);

  headerExcludedRoutes:string[] = ["/home", "/login","/register","/not-found", "/password-reset", "/student/cronograma", "/password-reset-final", "/student/grammar", "/student/videos"];
  footerExcludedRoutes:string[] = ["/home", "/login","/register","/not-found", "/password-reset", "/student/cronograma", "/password-reset-final"];

 readonly url$ = this.router.events.pipe(
    filter((e): e is NavigationEnd => e instanceof NavigationEnd),
    map(e => e.urlAfterRedirects),
    startWith(this.router.url),
    distinctUntilChanged(),
    shareReplay({ bufferSize: 1, refCount: true })
  );

  private matches(url: string, route: string) {
    // Remove query parameters for comparison
    const urlWithoutQuery = url.split('?')[0];
    return urlWithoutQuery === route || urlWithoutQuery.startsWith(route + '/');
  }

  readonly isAdmin$ = this.url$.pipe(
    map(url => url === '/admin' || url.startsWith('/admin/'))
  );

  readonly hideHeader$ = this.url$.pipe(
    map(url => this.headerExcludedRoutes.some(r => this.matches(url, r)))
  );

  readonly hideFooter$ = this.url$.pipe(
    map(url => this.footerExcludedRoutes.some(r => this.matches(url, r)))
  );

};


