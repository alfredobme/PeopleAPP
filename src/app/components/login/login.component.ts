import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { MATERIAL_IMPORTS } from '../../../ui/material/material.imports';
import { AuthService } from '../../services/auth/auth.service';
import { UsuariosService } from '../../services/usuarios/usuarios.service';

@Component({
  selector: 'app-login',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ...MATERIAL_IMPORTS
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  loginForm: FormGroup;
  hide = true;

  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private authService: AuthService,
    private snackBar: MatSnackBar,
    private usuariosService: UsuariosService
  ) {
    this.loginForm = this.fb.group({
      usuario: ['', Validators.required],
      clave: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      const { usuario, clave } = this.loginForm.value;

      this.usuariosService.obtenerToken(usuario, clave).subscribe(respuesta => {
        if (respuesta === "OK") {
          this.authService.login();
          this.router.navigate(['/dashboard']);
      } else {
          this.snackBar.open(`! ${respuesta} !`, '', {
            duration: 3500,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-error-toast']
          });
        }
      });
    }
  }
}