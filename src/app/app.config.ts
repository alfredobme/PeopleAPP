import { ApplicationConfig, provideZoneChangeDetection, InjectionToken  } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors  } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { routes } from './app.routes';

export const API_URL = new InjectionToken<string>('API_URL');
export const IDLE_TIME = new InjectionToken<number>('IDLE_TIME');

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(),
    provideAnimationsAsync(),
    { provide: API_URL, useValue: 'http://localhost:5041/api' },
    { provide: IDLE_TIME, useValue: 5 }
  ]
};
