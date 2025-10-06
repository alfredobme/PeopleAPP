import { Component, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableDataSource } from '@angular/material/table';
import { MatSort } from '@angular/material/sort';
import { MatPaginator } from '@angular/material/paginator';
import { MatDialog } from '@angular/material/dialog';
import { MATERIAL_IMPORTS } from '../../../ui/material/material.imports';
import { ClienteUpdate } from '../../models/cliente-update.model';
import { ClientesService } from '../../services/clientes/clientes.service';
import { ClientesNuevoComponent } from '../clientes-nuevo/clientes-nuevo.component';
import { ClientesDetalleComponent } from '../clientes-detalle/clientes-detalle.component';

@Component({
  selector: 'app-clientes-listado',
  standalone: true,
  imports: [CommonModule, ...MATERIAL_IMPORTS],
  templateUrl: './clientes-listado.component.html',
  styleUrl: './clientes-listado.component.css'
})
export class ClientesListadoComponent implements AfterViewInit {
  displayedColumns: string[] = ['identificacion', 'nombres', 'apellidos', 'direccion', 'telefono', 'pais', 'actions'];
  dataSource = new MatTableDataSource<ClienteUpdate>();

  @ViewChild(MatSort) sort!: MatSort;
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private clientesService: ClientesService, 
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {
    this.traerClientes();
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

  traerClientes() {
    this.clientesService.traerClientes().subscribe(response => {
      this.dataSource.data = response;
    });

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }
  
  clienteDetalle(cliente: any) {
    const dialogRef = this.dialog.open(ClientesDetalleComponent, {
      width: '800px',
      data: {
        id: cliente.id,
        identificacion: cliente.identificacion,
        nombres: cliente.nombres,
        apellidos: cliente.apellidos,
        direccion: cliente.direccion,
        telefono: cliente.telefono,
        paisId: cliente.paisId
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.traerClientes();
      }
    });
  }

  nuevoCliente() {
    const dialogRef = this.dialog.open(ClientesNuevoComponent, {
      width: '900px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result === true) {
        this.traerClientes();
      }
    });
  }
}
