import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { MachineService } from '../../services/machines.service';

export interface MiningMachine {
  _id: number;
  name: string;
  type: string;
  status: string;
  location: string;
  lastMaintenance: string;
  nextMaintenance: string;
  model: number;
  serialNumber: number;
  client: string;
  operatingHours: number,
  description: string
}

@Component({
  selector: 'app-machines',
  standalone: true,
  imports: [CommonModule, FormsModule, MaterialModule],
  templateUrl: './machines.component.html',
  styleUrl: './machines.component.css'
})
export class MachinesComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  machines: MiningMachine[] = [];
  filteredMachines: MiningMachine[] = [];
  displayedMachines: MiningMachine[] = [];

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
    private readonly machineService: MachineService
  ) { }

  ngOnInit() {
    this.loadMachines();
    this.extractAvailableLocations();
  }

  onEdit(machineId: number) {
    this.router.navigate(['/machines-form/edit', machineId]);
  }

  async loadMachines() {
    // Datos de ejemplo de máquinas de minería
    this.machines = await this.machineService.filtrerMachine();
    this.totalItems = this.machines.length;
    this.applyFilters();
  }

  extractAvailableLocations() {
    // Extraer ubicaciones únicas de las máquinas
    this.availableLocations = [...new Set(this.machines.map(machine => machine.location))];
  }

  applyFilters() {
    this.filteredMachines = this.machines.filter(machine => {
      // Filtro de búsqueda por texto
      const searchMatch = !this.searchTerm ||
        machine.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        machine.type.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        machine.location.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
        machine.description.toLowerCase().includes(this.searchTerm.toLowerCase());

      // Filtro por estado
      const statusMatch = !this.statusFilter || machine.status === this.statusFilter;

      // Filtro por criticidad
      // const criticalityMatch = !this.criticalityFilter || machine.criticality === this.criticalityFilter;

      // Filtro por ubicación
      const locationMatch = !this.locationFilter || machine.location === this.locationFilter;

      return searchMatch && statusMatch && locationMatch;
    });

    this.totalItems = this.filteredMachines.length;
    this.currentPage = 0; // Resetear a la primera página
    this.updateDisplayedMachines();
  }

  onSearchChange() {
    this.applyFilters();
  }

  onFilterChange() {
    this.applyFilters();
  }

  clearFilters() {
    this.searchTerm = '';
    this.statusFilter = '';
    this.criticalityFilter = '';
    this.locationFilter = '';
    this.applyFilters();
  }

  getActiveFiltersCount(): number {
    let count = 0;
    if (this.searchTerm) count++;
    if (this.statusFilter) count++;
    if (this.criticalityFilter) count++;
    if (this.locationFilter) count++;
    return count;
  }

  updateDisplayedMachines() {
    const startIndex = this.currentPage * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    this.displayedMachines = this.filteredMachines.slice(startIndex, endIndex);
  }

  onPageChange(event: PageEvent) {
    this.currentPage = event.pageIndex;
    this.pageSize = event.pageSize;
    this.updateDisplayedMachines();
  }

  getStatusColor(status: string): string {
    switch (status) {
      case 'active': return 'blue';
      case 'maintenance': return 'orange';
      case 'operation': return 'green';
      case 'inactive': return 'gray';
      default: return 'gray';
    }
  }

  getStatusText(status: string): string {
    switch (status) {
      case 'active': return 'Activa';
      case 'maintenance': return 'En Mantenimiento';
      case 'operation': return 'En Operacion';
      case 'inactive': return 'Inactiva';
      default: return 'Desconocido';
    }
  }

  getEfficiencyColor(efficiency: number): string {
    if (efficiency >= 90) return 'green';
    if (efficiency >= 70) return 'blue';
    return 'red';
  }

  getCriticalityColor(criticality: string): string {
    switch (criticality) {
      case 'low': return 'green';
      case 'medium': return 'blue';
      case 'high': return 'red';
      case 'critical': return 'purple';
      default: return 'gray';
    }
  }

  getCriticalityText(criticality: string): string {
    switch (criticality) {
      case 'low': return 'Baja';
      case 'medium': return 'Media';
      case 'high': return 'Alta';
      case 'critical': return 'Crítica';
      default: return 'Desconocida';
    }
  }

  getDaysUntilMaintenance(nextMaintenance: string): number {
    const today = new Date();
    const nextDate = new Date(nextMaintenance);
    const diffTime = nextDate.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  }

  getMaintenanceAlertClass(daysUntil: number): string {
    if (daysUntil <= 0) return 'overdue';
    if (daysUntil <= 7) return 'urgent';
    if (daysUntil <= 14) return 'warning';
    return 'normal';
  }

  onMaintenance(): void {
    this.router.navigate(['/maintenance-wizard']);
  }
}
