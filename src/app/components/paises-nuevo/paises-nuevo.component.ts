import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatDialogRef } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../ui/material/material.imports';
import { PaisesService } from '../../services/paises/paises.service';

@Component({
  selector: 'app-paises-nuevo',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ...MATERIAL_IMPORTS
  ],
  templateUrl: './paises-nuevo.component.html',
  styleUrl: './paises-nuevo.component.css'
})
export class PaisesNuevoComponent {
  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private paisesService: PaisesService, 
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<PaisesNuevoComponent>
  ) {}

  ngOnInit(): void {
    this.form = this.fb.group({
      nombre: ['', [Validators.required, ]],
    });
  }

  grabarPais() {
    if (this.form.valid) {
      this.paisesService.crearPais(this.form.value).subscribe({
        next: () => {
          this.snackBar.open(`! País Creado !`, '', {
            duration: 4000,
            horizontalPosition: 'right',
            verticalPosition: 'top',
            panelClass: ['custom-successful-toast']
          });
          this.dialogRef.close(true);
        },  
        error: (err) => {
            this.snackBar.open('! Error al crear País ¡', '', {
              duration: 4000,
              horizontalPosition: 'right',
              verticalPosition: 'top',
              panelClass: ['custom-error-toast']
            });
          }
      });
    }else{
        this.form.markAllAsTouched();

        this.snackBar.open(`! Valide los datos del formulario !`, '', {
          duration: 4000,
          horizontalPosition: 'right',
          verticalPosition: 'top',
          panelClass: ['custom-error-toast']
        });
    }
  }
}
