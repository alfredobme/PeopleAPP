import { Injectable, Inject  } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, of, map } from 'rxjs';
import { API_URL } from '../../app.config';

@Injectable({
  providedIn: 'root'
})
export class UsuariosService {
  private baseUrl: string;
  
  constructor(
    private http: HttpClient,
    @Inject(API_URL) apiUrl: string
  ) {
    this.baseUrl = `${apiUrl}/Usuarios/Login`;
  }


  obtenerToken(usuario: string, clave: string): Observable<string> {
    const credentials = btoa(`${usuario}:${clave}`);

    return this.http.post<any>(this.baseUrl, {}, {
      headers: { Authorization: `Basic ${credentials}` }
    }).pipe(
      map(res => {
        if (res.token) {
          localStorage.setItem('authToken', res.token);
          return "OK";
        }
        return "Errror Validando Credenciales. Verifique Con El Administrador."
      }),
      catchError(error => {
        if (error.status === 0){
           return of("No Hay Conexion Con El Servidor. Verifique Con El Administrador.");
        }else if (error.error.message === "Usuario o contraseña incorrectos") {
          return of(error.error.message);
        } else {
          return of("Errror Validando Credenciales. Verifique Con El Administrador.");
        }
      })
    );
  }
}
