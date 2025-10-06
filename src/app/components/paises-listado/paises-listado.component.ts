import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../ui/material/material.imports';
import { Pais } from '../../models/pais.model';
import { PaisesService } from '../../services/paises/paises.service';
import { PaisesNuevoComponent } from '../paises-nuevo/paises-nuevo.component';
import { PaisesDetalleComponent } from '../paises-detalle/paises-detalle.component';

@Component({
  selector: 'app-paises-listado',
  standalone: true,
  imports: [
    CommonModule,
    ...MATERIAL_IMPORTS
  ],
  templateUrl: './paises-listado.component.html',
  styleUrl: './paises-listado.component.css'
})
export class PaisesListadoComponent implements AfterViewInit {
  displayedColumns: string[] = ['id', 'nombre', 'actions'];
  dataSource = new MatTableDataSource<Pais>();

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private paisesService: PaisesService, 
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.traerPaises();
  }
  
  ngAfterViewInit() {
    this.dataSource.sort = this.sort;
    this.dataSource.paginator = this.paginator;
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  traerPaises() {
    this.paisesService.traerPaises().subscribe(response => {
      this.dataSource.data = response;
    });

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  
  nuevoPais() {
    const dialogRef = this.dialog.open(PaisesNuevoComponent, {
      width: '900px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.traerPaises();
      }
    });
  }

  abrirDetalle(area: any) {
    const dialogRef = this.dialog.open(PaisesDetalleComponent, {
      width: '400px',
      data: {
        id: area.id,
        nombre: area.nombre
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.traerPaises();
      }
    });
  }
}
