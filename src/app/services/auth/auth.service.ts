import { Injectable, Inject, NgZone } from '@angular/core';
import { BehaviorSubject, Subject } from 'rxjs';
import { Router } from '@angular/router';
import { IDLE_TIME } from '../../app.config';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(false);
  private timeoutId: any;

  isLoggedIn$ = this.loggedIn.asObservable();
  logoutEvent$ = new Subject<void>();

  constructor(
    private ngZone: NgZone,
    private router: Router,
    @Inject(IDLE_TIME) public readonly idleTime: number
  ) {
    this.initListener();
  }

  login() {
    this.loggedIn.next(true);
    localStorage.setItem('isLoggedIn', 'true');
    this.resetTimer();
  }

  logout() {
    this.loggedIn.next(false);
    localStorage.removeItem('isLoggedIn');
    clearTimeout(this.timeoutId);

    this.logoutEvent$.next();

    this.router.navigate(['/login']);
  }

  checkLogin() {
    const isStored = localStorage.getItem('isLoggedIn') === 'true';
    this.loggedIn.next(isStored);
  }

  // Detectar Inactividad       
  private initListener() {
    ['mousemove', 'keydown', 'click'].forEach(evt => {
      window.addEventListener(evt, () => this.resetTimer());
    });
  }

  // Reiniciar Temporizador
  private resetTimer() {
    clearTimeout(this.timeoutId);
    this.ngZone.runOutsideAngular(() => {
      this.timeoutId = setTimeout(() => {
        this.ngZone.run(() => this.logout());
      }, this.idleTime * 60 * 1000);
    });
  }
}
