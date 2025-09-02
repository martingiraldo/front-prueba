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
import { UserService } from '../../services/user.service';
import { MatDialog } from '@angular/material/dialog';
import { DialogMessageComponent } from '../../shared/dialog-message/dialog-message.component';

@Component({
    selector: 'app-user-form',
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
    templateUrl: './user-form.component.html',
    styleUrl: './user-form.component.css'
})
export class UserFormComponent {

    userForm!: FormGroup;
    userId: string | null = null;
    isEditMode = false;
    formattedMachine: any = {};

    constructor(
        private readonly router: Router,
        private readonly route: ActivatedRoute,
        private readonly fb: FormBuilder,
        private readonly snackBar: MatSnackBar,
        private readonly notificationService: NotificationService,
        private readonly loadingService: LoadingService,
        private readonly userService: UserService,
        private readonly dialog: MatDialog
    ) {
        this.userForm = this.fb.group({
            name: ['', [Validators.required]],
            email: ['' , [Validators.required]],
            password: ['' , [Validators.required]],
            active: ['' , [Validators.required]],
            role: ['' , [Validators.required]],
            permissions: ['' , [Validators.required]],
        });
    }

    ngOnInit(): void {
        this.userForm = this.fb.group({
            name: ['', [Validators.required]],
            email: ['', [Validators.required]],
            password: ['', [Validators.required]],
            active: ['', [Validators.required]],
            role: ['', [Validators.required]],
            permissions: ['', [Validators.required]]
        });

        this.userId = this.route.snapshot.paramMap.get('id');
        if (this.userId) {
            this.isEditMode = true;
            this.userService.getUserById(this.userId).subscribe((machine) => {
                this.userForm.patchValue(machine);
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
        if (this.userForm.invalid) {
            this.notificationService.showFormError();
            return;
        }

        // Mostrar loading
        this.loadingService.showMachineRegistration();

        if (this.isEditMode && this.userId) {
            // Modo edición
            this.userService.updateUser(this.userId, this.userForm.value).subscribe(() => {
                this.loadingService.hide();
                this.notificationService.showVehicleUpdate(this.userForm.value.name);
                this.router.navigate(['/dashboard']);
            });
        } else {
            // Modo creación
            this.userService.createUser(this.userForm.value).subscribe(() => {
                this.loadingService.hide();
                this.notificationService.showVehicleRegistered(this.userForm.value.name);
                this.userForm.reset();
                this.router.navigate(['/dashboard']);
            });
        }
        this.userForm.reset();
    }

    getErrorMessage(field: string): string {
        const control = this.userForm.get(field);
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