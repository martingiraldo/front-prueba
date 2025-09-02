import { Routes } from '@angular/router';
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { MachinesComponent } from './components/machines/machines.component';
import { MachineFormComponent } from './components/machine-form/machine-form.component'
import { MaintenanceWizardComponent } from './components/maintenance-wizard/maintenance-wizard.component';
import { LoginComponent } from './components/login/login.component';
import { SparepartFormComponent } from './components/sparepart-form/sparepart-form.component';
import { UserFormComponent } from './components/user-form/user-form.component';
import { UserListComponent } from './components/user-list/user-list.component';
import { SparepartListComponent } from './components/sparepart-list/sparepart-list.component';
import { MaintenanceListComponent } from './components/maintenance-list/maintenance-list.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'dashboard',
    component: DashboardComponent
  },
  {
    path: 'machines',
    component: MachinesComponent
  },
  {
    path: 'machines-form',
    component: MachineFormComponent
  },
  {
    path: 'machines-form/edit/:id',
    component: MachineFormComponent
  },
  {
    path: 'maintenance-wizard',
    component: MaintenanceWizardComponent
  },
  {
    path: 'maintenance-list',
    component: MaintenanceListComponent
  },
  {
    path: 'sparepart-form',
    component: SparepartFormComponent
  },
  {
    path: 'sparepart-form/edit/:id',
    component: SparepartFormComponent
  },
  {
    path: 'user-form',
    component: UserFormComponent
  },
  {
    path: 'user-form/edit/:id',
    component: UserFormComponent
  },
  {
    path: 'user-list',
    component: UserListComponent
  },
  {
    path: 'sparepart-list',
    component: SparepartListComponent
  },
  {
    path: '**',
    redirectTo: '/login'
  }
]; 