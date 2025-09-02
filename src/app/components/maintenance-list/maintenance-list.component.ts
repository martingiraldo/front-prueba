import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { MaintenanceService } from '../../services/maintenance.service';
import { StatusModalComponent } from '../status-modal/status-modal.component';
import { MatDialog } from '@angular/material/dialog';
import { MaintenanceModalComponent } from '../maintenance-modal/maintenance-modal.component';

export interface MiningMaintenance {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

@Component({
  selector: 'app-maintenance-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MaterialModule],
  templateUrl: './maintenance-list.component.html',
  styleUrl: './maintenance-list.component.css'
})
export class MaintenanceListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['demo-position', 'demo-name', 'demo-location', 'demo-estimateduration', 'demo-priority', 'demo-status', 'demo-options'];
  maintenance: MiningMaintenance[] = [];


  // Filtros de búsqueda
  searchTerm: string = '';
  statusFilter: string = '';
  criticalityFilter: string = '';
  locationFilter: string = '';

  // Ubicaciones disponibles para el filtro
  availableLocations: string[] = [];

  // Paginación
  pageSize = 6;
  pageSizeOptions = [3, 6, 9, 12];
  currentPage = 0;
  totalItems = 0;

  // Hacer Math disponible en el template
  Math = Math;

  constructor(
    private readonly router: Router,
    private readonly maintenanceService: MaintenanceService,
    private readonly dialog: MatDialog
  ) { }

  async ngOnInit() {
    this.filterMaintenance();
  }

  async filterMaintenance() {
    this.maintenance = await this.maintenanceService.filtrerMaintenance();

    // Agregar posición
    this.maintenance = this.maintenance.map((maintenance, index) => ({
      ...maintenance,
      position: index + 1
    }));
  }


  async onEdit(userId: string) {
    const data = await this.maintenanceService.getMaintenanceById(userId).toPromise();
    const dialogRef = this.dialog.open(MaintenanceModalComponent, {
      width: '900px',
      maxWidth: '95vw',
      height: '50vw',
      data: data
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Datos guardados:', result);
      }
    });
  }

  onFinishMaintenance(maintenanceId: string) {
    const dialogRef = this.dialog.open(StatusModalComponent, {
      width: '400px',
      data: { maintenanceId }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        console.log('Datos guardados:', result);
      }
    });
  }

  getActive(active: boolean): string {
    switch (active) {
      case true: return 'Activo';
      case false: return 'Inactivo';
      default: return 'Desconocido';
    }
  }

  getRole(role: string): string {
    switch (role) {
      case 'admin': return 'Usuario';
      case 'coordinator': return 'Coordinador';
      case 'technical': return 'Técnico';
      default: return 'Desconocido';
    }
  }

  onMaintenance(): void {
    this.router.navigate(['/maintenance-wizard']);
  }
}
