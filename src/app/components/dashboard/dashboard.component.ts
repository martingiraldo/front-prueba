import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';

// Interfaz para máquinas de minería
interface MiningMachine {
  id: number;
  name: string;
  type: string;
  status: 'active' | 'maintenance' | 'inactive' | 'repair';
  location: string;
  lastMaintenance: string;
  nextMaintenance: string;
  efficiency: number;
  description: string;
  operatingHours: number;
  criticality: 'low' | 'medium' | 'high' | 'critical';
  imageUrl?: string;
}

// Interfaz para tareas de mantenimiento
interface MaintenanceTask {
  id: number;
  machineId: number;
  machineName: string;
  taskType: 'preventive' | 'corrective' | 'emergency';
  description: string;
  scheduledDate: string;
  completedDate?: string;
  status: 'scheduled' | 'in-progress' | 'completed' | 'overdue';
  technician: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  estimatedDuration: number; // en horas
  actualDuration?: number;
}

// Interfaz para repuestos
interface SparePart {
  id: number;
  name: string;
  partNumber: string;
  machineId: number;
  machineName: string;
  quantity: number;
  unitCost: number;
  lastUsed: string;
  supplier: string;
  criticality: 'low' | 'medium' | 'high' | 'critical';
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatGridListModule,
    MatProgressBarModule,
    MatSnackBarModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  // Datos de máquinas de minería (simulados)
  machines: MiningMachine[] = [
    {
      id: 1,
      name: 'Excavadora CAT 320',
      type: 'Excavadora Hidráulica',
      status: 'active',
      location: 'Pit Norte - Nivel 3',
      lastMaintenance: '2024-01-15',
      nextMaintenance: '2024-02-15',
      efficiency: 95,
      description: 'Excavadora hidráulica de 20 toneladas para extracción de mineral',
      operatingHours: 1240,
      criticality: 'high'
    },
    {
      id: 2,
      name: 'Cargador Frontal 950K',
      type: 'Cargador Frontal',
      status: 'active',
      location: 'Pit Sur - Nivel 2',
      lastMaintenance: '2024-01-18',
      nextMaintenance: '2024-02-18',
      efficiency: 92,
      description: 'Cargador frontal de alta capacidad para transporte de material',
      operatingHours: 1180,
      criticality: 'high'
    },
    {
      id: 3,
      name: 'Bulldozer D6T',
      type: 'Bulldozer',
      status: 'maintenance',
      location: 'Taller Central',
      lastMaintenance: '2024-01-25',
      nextMaintenance: '2024-02-25',
      efficiency: 0,
      description: 'Bulldozer de orugas para nivelación de terrenos',
      operatingHours: 980,
      criticality: 'medium'
    },
    {
      id: 4,
      name: 'Grúa Móvil LTM 1100',
      type: 'Grúa Móvil',
      status: 'active',
      location: 'Pit Este - Nivel 1',
      lastMaintenance: '2024-01-22',
      nextMaintenance: '2024-02-22',
      efficiency: 89,
      description: 'Grúa móvil telescópica para movimientos de carga pesada',
      operatingHours: 1100,
      criticality: 'critical'
    },
    {
      id: 5,
      name: 'Taladro de Roca Atlas Copco',
      type: 'Taladro de Roca',
      status: 'active',
      location: 'Pit Oeste - Nivel 4',
      lastMaintenance: '2024-01-21',
      nextMaintenance: '2024-02-21',
      efficiency: 93,
      description: 'Taladro de roca neumático para perforación',
      operatingHours: 1350,
      criticality: 'high'
    },
    {
      id: 6,
      name: 'Camión Volquete CAT 777',
      type: 'Camión Volquete',
      status: 'repair',
      location: 'Taller de Camiones',
      lastMaintenance: '2024-01-10',
      nextMaintenance: '2024-02-10',
      efficiency: 0,
      description: 'Camión volquete de 100 toneladas para transporte de mineral',
      operatingHours: 2100,
      criticality: 'critical'
    }
  ];

  // Tareas de mantenimiento recientes
  recentMaintenanceTasks: MaintenanceTask[] = [
    {
      id: 1,
      machineId: 3,
      machineName: 'Bulldozer D6T',
      taskType: 'preventive',
      description: 'Cambio de aceite hidráulico y filtros',
      scheduledDate: '2024-01-25',
      completedDate: '2024-01-25',
      status: 'completed',
      technician: 'Carlos Méndez',
      priority: 'medium',
      estimatedDuration: 4,
      actualDuration: 3.5
    },
    {
      id: 2,
      machineId: 6,
      machineName: 'Camión Volquete CAT 777',
      taskType: 'corrective',
      description: 'Reparación del sistema de frenos',
      scheduledDate: '2024-01-28',
      status: 'in-progress',
      technician: 'Ana Rodríguez',
      priority: 'critical',
      estimatedDuration: 8
    },
    {
      id: 3,
      machineId: 1,
      machineName: 'Excavadora CAT 320',
      taskType: 'preventive',
      description: 'Inspección general y lubricación',
      scheduledDate: '2024-02-15',
      status: 'scheduled',
      technician: 'Luis García',
      priority: 'high',
      estimatedDuration: 6
    }
  ];

  // Repuestos más utilizados
  topSpareParts: SparePart[] = [
    {
      id: 1,
      name: 'Filtro de Aceite Hidráulico',
      partNumber: 'CAT-123456',
      machineId: 1,
      machineName: 'Excavadora CAT 320',
      quantity: 15,
      unitCost: 45000,
      lastUsed: '2024-01-20',
      supplier: 'CAT Parts',
      criticality: 'high'
    },
    {
      id: 2,
      name: 'Pastillas de Freno',
      partNumber: 'CAT-789012',
      machineId: 6,
      machineName: 'Camión Volquete CAT 777',
      quantity: 8,
      unitCost: 120000,
      lastUsed: '2024-01-28',
      supplier: 'CAT Parts',
      criticality: 'critical'
    },
    {
      id: 3,
      name: 'Correa de Ventilador',
      partNumber: 'CAT-345678',
      machineId: 2,
      machineName: 'Cargador Frontal 950K',
      quantity: 12,
      unitCost: 28000,
      lastUsed: '2024-01-22',
      supplier: 'CAT Parts',
      criticality: 'medium'
    }
  ];

  constructor(
    private router: Router,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
    // Inicialización del componente
  }

  // Métodos para estadísticas de máquinas
  getTotalMachines(): number {
    return this.machines.length;
  }

  getActiveMachines(): number {
    return this.machines.filter(m => m.status === 'active').length;
  }

  getMaintenanceMachines(): number {
    return this.machines.filter(m => m.status === 'maintenance').length;
  }

  getRepairMachines(): number {
    return this.machines.filter(m => m.status === 'repair').length;
  }

  getInactiveMachines(): number {
    return this.machines.filter(m => m.status === 'inactive').length;
  }

  getMaintenancePending(): number {
    const today = new Date();
    const sevenDaysFromNow = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000));

    return this.machines.filter(machine => {
      const nextMaintenance = new Date(machine.nextMaintenance);
      return nextMaintenance <= sevenDaysFromNow && machine.status === 'active';
    }).length;
  }

  getUpcomingAlerts(): number {
    const today = new Date();
    const fourteenDaysFromNow = new Date(today.getTime() + (14 * 24 * 60 * 60 * 1000));

    return this.machines.filter(machine => {
      const nextMaintenance = new Date(machine.nextMaintenance);
      return nextMaintenance <= fourteenDaysFromNow && machine.status === 'active';
    }).length;
  }

  getCriticalMachines(): number {
    return this.machines.filter(m => m.criticality === 'critical').length;
  }

  getTotalOperatingHours(): number {
    return this.machines.reduce((total, machine) => total + machine.operatingHours, 0);
  }

  // Métodos para tareas de mantenimiento
  getScheduledTasks(): number {
    return this.recentMaintenanceTasks.filter(t => t.status === 'scheduled').length;
  }

  getInProgressTasks(): number {
    return this.recentMaintenanceTasks.filter(t => t.status === 'in-progress').length;
  }

  getCompletedTasks(): number {
    return this.recentMaintenanceTasks.filter(t => t.status === 'completed').length;
  }

  getOverdueTasks(): number {
    const today = new Date();
    return this.recentMaintenanceTasks.filter(task => {
      const scheduledDate = new Date(task.scheduledDate);
      return scheduledDate < today && task.status !== 'completed';
    }).length;
  }

  // Métodos para repuestos
  getTotalSpareParts(): number {
    return this.topSpareParts.reduce((total, part) => total + part.quantity, 0);
  }

  getTotalSparePartsValue(): number {
    return this.topSpareParts.reduce((total, part) => total + (part.quantity * part.unitCost), 0);
  }

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  }

  // Métodos para las acciones del dashboard
  onAddMachine(): void {
    this.router.navigate(['/machines-form']);
    // this.snackBar.open('Redirigiendo a gestión de máquinas...', 'Cerrar', {
    //   duration: 3000,
    //   horizontalPosition: 'center',
    //   verticalPosition: 'top'
    // });
  }

  onViewMachines(): void {
    this.router.navigate(['/machines']);
  }

  onScheduleMaintenance(): void {
    this.router.navigate(['/maintenance-wizard']);
  }

  onViewLisMaintenance(): void {
    this.router.navigate(['/maintenance-list']);
  }

  onViewUser(): void {
    this.router.navigate(['/user-form']);
  }
  
  onViewListUser(): void {
    this.router.navigate(['/user-list']);
  }

  onViewSparepart(): void {
    this.router.navigate(['/sparepart-form']);
  }
  onViewListSparepart(): void {
    this.router.navigate(['/sparepart-list']);
  }

  onViewMaintenanceHistory(): void {
    this.snackBar.open('Funcionalidad de historial de mantenimientos próximamente', 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }

  onManageSpareParts(): void {
    this.snackBar.open('Funcionalidad de gestión de repuestos próximamente', 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }

  onGenerateReport(): void {
    this.snackBar.open('Generando reporte de mantenimientos...', 'Cerrar', {
      duration: 3000,
      horizontalPosition: 'center',
      verticalPosition: 'top'
    });
  }
}
