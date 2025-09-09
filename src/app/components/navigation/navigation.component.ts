import { Component, inject, ViewChild, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { MatMenuModule } from '@angular/material/menu';
import { NgIf } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { AuthService } from '../../services/auth/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatMenuModule,
    AsyncPipe,
    RouterModule,        
    NgIf
  ],
})

export class NavigationComponent implements OnInit {
  private breakpointObserver = inject(BreakpointObserver);
  private sub!: Subscription;
  submenuMaestros = false;
  isLoggedIn = false;
 
  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay()
    );

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Sincronizar Estado del Servicio
    this.authService.isLoggedIn$.subscribe(status => {
      this.isLoggedIn = status;
    });

    // Para Cerrar los Menus
    this.sub = this.authService.logoutEvent$.subscribe(() => {
      this.submenuMaestros = false;
    });

    // Eestado Inicial Desde LocalStorage
    this.authService.checkLogin();
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  alternarSubmenuMaestros() {
    this.submenuMaestros = !this.submenuMaestros;
  }

  logout() {
    this.authService.logout();
    this.submenuMaestros = false;
  }
}
