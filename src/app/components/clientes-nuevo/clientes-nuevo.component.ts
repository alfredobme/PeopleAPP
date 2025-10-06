import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../ui/material/material.imports';
import { ClientesService } from '../../services/clientes/clientes.service';
import { PaisesService } from '../../services/paises/paises.service';

@Component({
  selector: 'app-clientes-nuevo',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ...MATERIAL_IMPORTS
  ],
  templateUrl: './clientes-nuevo.component.html',
  styleUrl: './clientes-nuevo.component.css'
})
export class ClientesNuevoComponent {
  form!: FormGroup;
  paises: any[] = [];

  constructor(
    private fb: FormBuilder,
    private clientesService: ClientesService, 
    private paisesService: PaisesService, 
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<ClientesNuevoComponent>
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      identificacion: ['', [Validators.required, ]],
      nombres: ['', [Validators.required]],
      apellidos: ['', [Validators.required]],
      direccion: ['', [Validators.required]],
      telefono: ['', [Validators.required]],
      paisId: ['', [Validators.required]],      
      salario: ['', [Validators.required]],
    });

    this.traerPaises();
  }

  traerPaises() {
    this.paisesService.traerPaises().subscribe(response => {
      this.paises = response;
    });
  }

  grabarCliente() {
    if (this.form.valid) {
      this.clientesService.crearCliente(this.form.value).subscribe({
        next: () => {
          this.snackBar.open(`! Cliente Creado !`, '', {
            duration: 3000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-successful-toast']
          });
          this.dialogRef.close(true);
        },  
        error: (error) => {
            let mensajeError = 'Error al crear cliente';
            if (error.error.message === "Validar Datos1") mensajeError = 'Cliente ya Existe';

            this.snackBar.open(`¡ ${mensajeError} !`, '', {
              duration: 3000,
              horizontalPosition: 'right',
              verticalPosition: 'top',
              panelClass: ['custom-error-toast']
            });
          }
      });
    }else{
        this.form.markAllAsTouched();

        this.snackBar.open(`! Valide los datos del formulario !`, '', {
          duration: 3000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['custom-error-toast']
        });
    }
  }
}