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
import { SparepartService } from '../../services/sparepart.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogMessageComponent } from '../../shared/dialog-message/dialog-message.component';

@Component({
    selector: 'app-sparepart-form',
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
    templateUrl: './sparepart-form.component.html',
    styleUrl: './sparepart-form.component.css'
})
export class SparepartFormComponent {

    sparepartForm!: FormGroup;
    sparepart: string | null = null;
    isEditMode = false;
    formattedMachine: any = {};

    constructor(
        private readonly router: Router,
        private readonly route: ActivatedRoute,
        private readonly fb: FormBuilder,
        private readonly snackBar: MatSnackBar,
        private readonly notificationService: NotificationService,
        private readonly loadingService: LoadingService,
        private readonly sparepartService: SparepartService,
        private readonly dialog: MatDialog
    ) {
        this.sparepartForm = this.fb.group({
            name: ['', [Validators.required]],
            partNumber: ['', [Validators.required]],
            quantity: ['', [Validators.required]],
            unitCost: ['', [Validators.required]],
            supplier: ['', [Validators.required]]
        });
    }

    ngOnInit(): void {
        this.sparepartForm = this.fb.group({
            name: ['', [Validators.required]],
            partNumber: ['', [Validators.required]],
            quantity: ['', [Validators.required]],
            unitCost: ['', [Validators.required]],
            supplier: ['', [Validators.required]]
        });

        this.sparepart = this.route.snapshot.paramMap.get('id');
        if (this.sparepart) {
            this.isEditMode = true;
            this.sparepartService.getSparepartById(this.sparepart).subscribe((spareparts) => {
                this.sparepartForm.patchValue(spareparts);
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
        if (this.sparepartForm.invalid) {
            this.notificationService.showFormError();
            return;
        }

        // Mostrar loading
        this.loadingService.showMachineRegistration();

        if (this.isEditMode && this.sparepart) {
            // Modo edición
            this.sparepartService.updateSparepart(this.sparepart, this.sparepartForm.value).subscribe(() => {
                this.loadingService.hide();
                this.notificationService.showVehicleUpdate(this.sparepartForm.value.name);
                this.router.navigate(['/dashboard']);
            });
        } else {
            // Modo creación
            this.sparepartService.createSparepart(this.sparepartForm.value).subscribe(() => {
                this.loadingService.hide();
                this.notificationService.showVehicleRegistered(this.sparepartForm.value.name);
                this.sparepartForm.reset();
                this.router.navigate(['/dashboard']);
            });
        }
        this.sparepartForm.reset();
    }

    getErrorMessage(field: string): string {
        const control = this.sparepartForm.get(field);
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