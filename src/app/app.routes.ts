import { Routes } from '@angular/router';
import { AuthGuard } from './services/guards/auth.guard';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { ClientesListadoComponent } from './components/clientes-listado/clientes-listado.component';
import { PaisesListadoComponent } from './components/paises-listado/paises-listado.component';
import { LoginComponent } from './components/login/login.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  { path: 'clienteslistado', component: ClientesListadoComponent, canActivate: [AuthGuard] },
  { path: 'paiseslistado', component: PaisesListadoComponent, canActivate: [AuthGuard]},
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' }
];