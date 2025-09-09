import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { PaisesService } from '../../services/paises/paises.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-paises-detalle',
  imports: [
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    CommonModule,
    ReactiveFormsModule,
  ],
  templateUrl: './paises-detalle.component.html',
  styleUrl: './paises-detalle.component.css'
})
export class PaisesDetalleComponent {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private paisesService: PaisesService, 
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<PaisesDetalleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number; nombre: string }
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [{ value: this.data.id, disabled: true }],
      nombre: [this.data.nombre, [Validators.required]],
    });
  }

  modificarPais() {
    if (this.form.valid) {
      const pais = {
        id: this.data.id,
        nombre: this.form.get('nombre')?.value
      };

      this.paisesService.modificarPais(pais.id, pais).subscribe({
        next: () => {
          this.snackBar.open('¡ País Modificado !', '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-successful-toast']
          });
          this.dialogRef.close(true);
        },
        error: () => {
          this.snackBar.open('¡ Error Modificando País !', '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-error-toast']
          });
        }
      });
    } else {
      this.form.markAllAsTouched();
      this.snackBar.open('¡ Valide los datos del formulario !', '', {
        duration: 3000,
        horizontalPosition: 'right',
        verticalPosition: 'top',
        panelClass: ['custom-error-toast']
      });
    }
  }

  eliminarPais() {
    this.paisesService.eliminarPais(this.data.id).subscribe({
        next: () => {
          this.snackBar.open('¡ País Eliminado !', '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-successful-toast']
          });
          this.dialogRef.close(true); 
        },
        error: (error) => {
          let mensajeError = 'Error Modificando País';
          if (error.error.message === "Validar Datos2") mensajeError = "País no se puede eliminar. Código Usado En Otras Tablas";

          this.snackBar.open(`¡ ${mensajeError} !`, '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-error-toast']
          });
        }
      });
  }
}
