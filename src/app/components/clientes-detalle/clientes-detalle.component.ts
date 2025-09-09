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
import { ClientesService } from '../../services/clientes/clientes.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PaisesService } from '../../services/paises/paises.service';

@Component({
  selector: 'app-clientes-detalle',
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
  templateUrl: './clientes-detalle.component.html',
  styleUrl: './clientes-detalle.component.css'
})
export class ClientesDetalleComponent {
  form!: FormGroup;
  paises: any[] = [];

  constructor(
    private fb: FormBuilder,
    private clientesService: ClientesService, 
    private paisesService: PaisesService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<ClientesDetalleComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { 
      id: number; 
      identificacion: number
      nombres: string 
      apellidos: string 
      direccion: string 
      telefono: string 
      paisId: number
    }
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      id: [{ value: this.data.id, disabled: true }],
      identificacion: [this.data.identificacion, [Validators.required]],
      nombres: [this.data.nombres, [Validators.required]],
      apellidos: [this.data.apellidos, [Validators.required]],
      direccion: [this.data.direccion, [Validators.required]],
      telefono: [this.data.telefono, [Validators.required]],
      paisId: [this.data.paisId, [Validators.required]]
    });

    this.traerPaises();
  }

  traerPaises() {
    this.paisesService.traerPaises().subscribe(response => {
      this.paises = response;
    });
  }

  modificarCliente() {
    if (this.form.valid) {
      const cliente = {
        id: this.data.id,
        identificacion: this.form.get('identificacion')?.value,
        nombres: this.form.get('nombres')?.value,
        apellidos: this.form.get('apellidos')?.value,
        direccion: this.form.get('direccion')?.value,
        telefono: this.form.get('telefono')?.value,
        paisId: this.form.get('paisId')?.value
      };

      this.clientesService.modificarCliente(cliente.id, cliente).subscribe({
        next: () => {
          this.snackBar.open('¡ Cliente Modificado !', '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-successful-toast']
          });
          this.dialogRef.close(true);
        },
        error: (error) => {
          let mensajeError = 'Error Modificando Cliente';
          if (error.error.message === "Validar Datos3") mensajeError = "Error, La Identificación Existe En Otro Cliente";

          this.snackBar.open(`¡ ${mensajeError} !`, '', {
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

  eliminarCliente() {
    this.clientesService.eliminarCliente(this.data.id).subscribe({
        next: () => {
          this.snackBar.open('¡ Cliente Eliminado !', '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-successful-toast']
          });
          this.dialogRef.close(true); 
        },
        error: () => {
          this.snackBar.open('¡ Error Eliminando Cliente !', '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-error-toast']
          });
        }
      });
  }
}
