import { Component, inject, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe, NgIf } from '@angular/common';
import { RouterModule } from '@angular/router'; 
import { Observable, Subscription} from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { MATERIAL_IMPORTS } from '../../../ui/material/material.imports';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.css',
  standalone: true,
  imports: [
    AsyncPipe,
    RouterModule,        
    NgIf,
    ...MATERIAL_IMPORTS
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