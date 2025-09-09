import { Injectable, Inject  } from '@angular/core';
import { HttpClient, HttpHeaders  } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { Router } from '@angular/router';
import { ClienteCreate } from '../../models/cliente-create.model';
import { ClienteUpdate } from '../../models/cliente-update.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { API_URL } from '../../app.config';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {
  private baseUrl: string;
   
  constructor(
    private http: HttpClient,
    private router: Router,
    private snackBar: MatSnackBar,
    @Inject(API_URL) apiUrl: string
  ) {
    this.baseUrl = `${apiUrl}/Clientes`;
  }

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken') ?? '';
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  private handleError(error: any): void {
    if (error.status === 401) {
      localStorage.removeItem('authToken');
      localStorage.removeItem('isLoggedIn');

      this.snackBar.open('¡ Las Credenciales han expirado. Inicie sesión nuevamente !', '', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: ['custom-error-toast']
      });

      this.router.navigate(['/login']);
    }
  }

  traerClientes(): Observable<ClienteUpdate[]> {
    return this.http.get<ClienteUpdate[]>(this.baseUrl, { headers: this.getHeaders() })
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            this.handleError(error);
            return of([]);
          }
          return throwError(() => error);
        })
      );
  }


  modificarCliente1(id: number, data: ClienteUpdate): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data, { headers: this.getHeaders() })
      .pipe(
        catchError((error) => throwError(() => error))
      );
  } 
  
  
  modificarCliente(id: number, data: ClienteUpdate): Observable<any> {
    return this.http.put(`${this.baseUrl}/${id}`, data, { headers: this.getHeaders() })
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            this.handleError(error);
            return of(null); 
          }
          return throwError(() => error);
        })
      );
  }
    
  eliminarCliente(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`, { headers: this.getHeaders() })
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            this.handleError(error);
            return of(null);
          }
          return throwError(() => error);
        })
      );
  }

  crearCliente(data: ClienteCreate): Observable<any> {
    return this.http.post(this.baseUrl, data, { headers: this.getHeaders() })
      .pipe(
        catchError((error) => {
          if (error.status === 401) {
            this.handleError(error);
            return of(null); 
          }
          return throwError(() => error);
        })
      );
  }
}
