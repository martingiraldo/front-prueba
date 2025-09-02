import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, FormArray, FormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { MatStepperModule } from '@angular/material/stepper';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { SparepartService } from '../../services/sparepart.service';
import { MachineService } from '../../services/machines.service';
import { UserService } from '../../services/user.service';
import { MaintenanceService } from '../../services/maintenance.service';

// Interfaces para el wizard
interface MaintenanceData {
  machineId: number;
  machineName: string;
  taskType: 'preventive' | 'corrective' | 'emergency';
  description: string;
  scheduledDate: string;
  estimatedDuration: number;
  priority: 'low' | 'medium' | 'high' | 'critical';
  technician: UserNames;
  location: string;
  notes: string;
}

interface SparePart {
  _id: string;
  name: string;
  partNumber: string;
  quantity: number;
  unitCost: number;
  supplier: string;
}
interface MachinesNames {
  _id: string;
  name: string;
  location: string;
}
interface UserNames {
  _id: string;
  name: string;
}

interface MaintenanceWizardData {
  maintenanceData: MaintenanceData;
  spareParts: SparePart[];
  totalCost: number;
}

@Component({
  selector: 'app-maintenance-wizard',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, MaterialModule, MatStepperModule],
  templateUrl: './maintenance-wizard.component.html',
  styleUrl: './maintenance-wizard.component.css'
})
export class MaintenanceWizardComponent implements OnInit {

  // Datos de ejemplo
  machines: MachinesNames[] = [];

  technicians: UserNames[] = [];

  availableSpareParts: SparePart[] = [];

  // Formularios
  maintenanceForm: FormGroup;
  sparePartsForm: FormGroup;

  // Estado del wizard
  currentStep = 0;
  wizardData: MaintenanceWizardData | null = null;

  constructor(
    private readonly fb: FormBuilder,
    private readonly snackBar: MatSnackBar,
    private readonly router: Router,
    private readonly sparepartService: SparepartService,
    private readonly machineService: MachineService,
    private readonly userService: UserService,
    private readonly maintenanceService: MaintenanceService
  ) {
    this.maintenanceForm = this.fb.group({
      machineId: ['', Validators.required],
      taskType: ['preventive', Validators.required],
      description: ['', [Validators.required, Validators.minLength(10)]],
      scheduledDate: ['', Validators.required],
      estimatedDuration: ['', [Validators.required, Validators.min(1), Validators.max(24)]],
      priority: ['medium', Validators.required],
      technician: ['', Validators.required],
      notes: ['']
    });

    this.sparePartsForm = this.fb.group({
      selectedParts: this.fb.array([])
    });
  }

  ngOnInit(): void {
    this.filterSpareparts();
    this.filterMachineNames();
    this.filterUsersNames();
    // Inicialización del componente

  }

  async filterSpareparts() {
    this.availableSpareParts = await this.sparepartService.filtrerSparepart();
  }
  async filterMachineNames() {
    this.machines = await this.machineService.getMachineNames();
  }
  async filterUsersNames() {
    this.technicians = await this.userService.getUserNames();
  }

  // Métodos para el primer paso - Datos del mantenimiento
  getSelectedMachine() {
    const machineId = this.maintenanceForm.get('machineId')?.value;
    return this.machines.find(m => m._id === machineId);
  }

  getSelectedMachineLocation() {
    const machine = this.getSelectedMachine();
    return machine?.location || '';
  }

  // Métodos para el segundo paso - Repuestos
  get selectedPartsArray() {
    return this.sparePartsForm.get('selectedParts') as FormArray;
  }

  addSparePart(part: SparePart) {
    console.log(part);

    const existingPart = this.selectedPartsArray.controls.find(
      control => control.value.partNumber === part.partNumber
    );

    if (existingPart) {
      const currentQuantity = existingPart.value.quantity;
      existingPart.patchValue({ quantity: currentQuantity + 1 });
    } else {
      const partForm = this.fb.group({
        name: [part.name],
        partNumber: [part.partNumber],
        quantity: [1, [Validators.required, Validators.min(1), Validators.max(part.quantity)]],
        unitCost: [part.unitCost],
        supplier: [part.supplier],
        maxAvailable: [part.quantity]
      });
      this.selectedPartsArray.push(partForm);
    }
  }

  removeSparePart(index: number) {
    this.selectedPartsArray.removeAt(index);
  }

  updatePartQuantity(index: number, newQuantity: number) {
    const partControl = this.selectedPartsArray.at(index);
    partControl.patchValue({ quantity: newQuantity });
  }

  getPartTotalCost(part: any): number {
    return part.quantity * part.unitCost;
  }

  getTotalSparePartsCost(): number {
    return this.selectedPartsArray.controls.reduce((total, control) => {
      const part = control.value;
      return total + (part.quantity * part.unitCost);
    }, 0);
  }

  // Métodos para el tercer paso - Confirmar
  prepareWizardData(): MaintenanceWizardData {
    const maintenanceData = this.maintenanceForm.value;
    const selectedMachine = this.getSelectedMachine();

    return {
      maintenanceData: {
        ...maintenanceData,
        machineName: selectedMachine?.name || '',
        location: selectedMachine?.location || ''
      },
      spareParts: this.selectedPartsArray.value,
      totalCost: this.getTotalSparePartsCost()
    };
  }

  // Navegación del wizard
  nextStep() {
    if (this.currentStep === 0) {
      if (this.maintenanceForm.valid) {
        this.currentStep = 1;
      } else {
        this.markFormGroupTouched(this.maintenanceForm);
        this.snackBar.open('Por favor completa todos los campos requeridos', 'Cerrar', {
          duration: 3000
        });
      }
    } else if (this.currentStep === 1) {
      this.currentStep = 2;
      this.wizardData = this.prepareWizardData();
    }
  }

  previousStep() {
    if (this.currentStep > 0) {
      this.currentStep--;
    }
  }

  // Finalizar wizard
  completeMaintenance() {
    if (this.wizardData) {
      this.maintenanceService.createMaintenance(this.wizardData).subscribe(() => {
        this.router.navigate(['/dashboard']);
      });

      // Aquí se enviarían los datos al backend
      console.log('Datos del mantenimiento:', this.wizardData);

      this.snackBar.open('Mantenimiento programado exitosamente', 'Cerrar', {
        duration: 3000
      });

      // Redirigir al dashboard
      this.router.navigate(['/dashboard']);
    }
  }

  // Utilidades
  markFormGroupTouched(formGroup: FormGroup) {
    Object.keys(formGroup.controls).forEach(key => {
      const control = formGroup.get(key);
      control?.markAsTouched();
    });
  }

  getPriorityColor(priority: string): string {
    switch (priority) {
      case 'low': return 'green';
      case 'medium': return 'blue';
      case 'high': return 'red';
      case 'critical': return 'purple';
      default: return 'gray';
    }
  }

  getPriorityText(priority: string): string {
    switch (priority) {
      case 'low': return 'Baja';
      case 'medium': return 'Media';
      case 'high': return 'Alta';
      case 'critical': return 'Crítica';
      default: return 'Desconocida';
    }
  }

  getTaskTypeText(type: string): string {
    switch (type) {
      case 'preventive': return 'Preventivo';
      case 'corrective': return 'Correctivo';
      case 'emergency': return 'Emergencia';
      default: return 'Desconocido';
    }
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

  formatCurrency(amount: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(amount);
  }
}
