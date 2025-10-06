import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatDialogModule } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSortModule } from '@angular/material/sort';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';

export const MATERIAL_IMPORTS = [
  // Tablas y ordenamiento
  MatTableModule,
  MatSortModule,
  MatPaginatorModule,

  // Formularios y controles de entrada
  MatFormFieldModule,
  MatInputModule,
  MatSelectModule,
  MatDatepickerModule,
  MatNativeDateModule,

  // Botones e íconos
  MatButtonModule,
  MatIconModule,

  // Contenedores visuales
  MatCardModule,

  // Diálogos y notificaciones
  MatDialogModule,

  // Layout y navegación
  MatSidenavModule,
  MatListModule,
  MatToolbarModule,
];