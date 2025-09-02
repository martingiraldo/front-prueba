import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { NotificationService } from '../../services/notification.service';
import { LoadingService } from '../../services/loading.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCheckboxModule,
    MatProgressSpinnerModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  isLoading = false;
  showDemoCredentials = true; // Para mostrar credenciales de demo

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private notificationService: NotificationService,
    private loadingService: LoadingService,
    private authService: AuthService
  ) { }

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
      rememberMe: [false]
    });
  }

  async onSubmit(): Promise<void> {
    if (this.loginForm.valid) {
      this.isLoading = true;

      const { username, password } = this.loginForm.value;
      const user = await this.authService.login(username, password).toPromise();

      if (user) {
        // Navegar al dashboard
        this.router.navigate(['/dashboard']);
      } else {
        // Login fallido
        console.log('Credenciales incorrectas');

        // Mostrar notificación de error
        this.notificationService.showLoginError();
      }

      this.isLoading = false;
  }
}

// Método para mostrar/ocultar credenciales de demo
toggleDemoCredentials(): void {
  this.showDemoCredentials = !this.showDemoCredentials;
}
}
