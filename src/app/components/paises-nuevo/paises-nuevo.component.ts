import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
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
  selector: 'app-paises-nuevo',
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
