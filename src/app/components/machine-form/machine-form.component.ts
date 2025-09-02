import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { Router, ActivatedRoute } from '@angular/router';
import { NotificationService } from '../../services/notification.service';
import { LoadingService } from '../../services/loading.service';
import { MachineService } from '../../services/machines.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogMessageComponent } from '../../shared/dialog-message/dialog-message.component';

@Component({
  selector: 'app-machine-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './machine-form.component.html',
  styleUrl: './machine-form.component.css'
})
export class MachineFormComponent {

  vehicleForm!: FormGroup;
  machineId: string | null = null;
  isEditMode = false;
  formattedMachine: any = {};

  constructor(
    private readonly router: Router,
    private readonly route: ActivatedRoute,
    private readonly fb: FormBuilder,
    private readonly snackBar: MatSnackBar,
    private readonly notificationService: NotificationService,
    private readonly loadingService: LoadingService,
    private readonly machineService: MachineService,
    private readonly dialog: MatDialog
  ) {
    this.vehicleForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(80)]],
      type: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(80)]],
      status: ['', [Validators.required]],
      model: ['', [Validators.required, Validators.pattern('^[0-9]*$'), Validators.minLength(1), Validators.maxLength(4)]],
      serialNumber: [''],
      client: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(20)]],
      location: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(20)]],
      operatingHours: ['', [Validators.required, Validators.pattern('^[0-9]*$'), Validators.minLength(1), Validators.maxLength(15)]],
      lastMaintenance: ['', [Validators.required]],
      description: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(150)]]
    });
  }

  ngOnInit(): void {
    this.vehicleForm = this.fb.group({
      name: ['', Validators.required],
      type: [''],
      status: [''],
      model: [''],
      serialNumber: [''],
      client: [''],
      location: [''],
      lastMaintenance: [''],
      operatingHours: [''],
      description: [''],
    });

    this.machineId = this.route.snapshot.paramMap.get('id');
    if (this.machineId) {
      this.isEditMode = true;
      this.machineService.getMachineById(this.machineId).subscribe((machine) => {
        this.formattedMachine = {
          ...machine,
          lastMaintenance: machine.lastMaintenance
            ? machine.lastMaintenance.split('T')[0]
            : null
        };

        this.vehicleForm.patchValue(this.formattedMachine);
      });
    }
  }

  showVehicleRegistered(serialNumber: string): void {
    this.dialog.open(DialogMessageComponent, {
      data: {
        message: `No tienes ningun dato para actualizar`
      },
      width: '600px'
    });
  }

  onSubmit(): void {
    if (this.vehicleForm.invalid) {
      this.notificationService.showFormError();
      return;
    }
      const formData = {
        ...this.vehicleForm.value,
        nextMaintenance: ''
      };


    // Mostrar loading
    this.loadingService.showMachineRegistration();

    if (this.isEditMode && this.machineId) {
      // Modo edición
      this.machineService.updateMachine(this.machineId, formData).subscribe(() => {
        this.loadingService.hide();
        this.notificationService.showVehicleUpdate(formData.serialNumber);
        this.router.navigate(['/machines']);
      });
    } else {
      const formData = {
        ...this.vehicleForm.value,
        nextMaintenance: ''
      };
      // Modo creación
      this.machineService.createMachine(formData).subscribe(() => {
        this.loadingService.hide();
        this.notificationService.showVehicleRegistered(formData.serialNumber);
        this.vehicleForm.reset();
        this.router.navigate(['/machines']);
      });
    }
    this.vehicleForm.reset();
  }

  getErrorMessage(field: string): string {
    const control = this.vehicleForm.get(field);
    if (control?.hasError('required')) {
      return 'Este campo es requerido';
    }
    if (control?.hasError('minlength')) {
      const requiredLength = control.getError('minlength')?.requiredLength;
      return `Debe tener al menos ${requiredLength} caracteres`;
    }

    if (control?.hasError('maxlength')) {
      const requiredLength = control.getError('maxlength')?.requiredLength;
      return `No debe superar los ${requiredLength} caracteres`;
    }

    if (control?.hasError('min')) {
      const min = control.getError('min')?.min;
      return `El valor mínimo permitido es ${min}`;
    }

    if (control?.hasError('max')) {
      const max = control.getError('max')?.max;
      return `El valor máximo permitido es ${max}`;
    }
    return '';
  }

  onCancel(): void {
    this.router.navigate(['/dashboard']);
  }
} 