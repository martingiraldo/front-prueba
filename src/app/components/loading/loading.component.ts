import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { LoadingService } from '../../services/loading.service';
import { Subscription } from 'rxjs';

export interface LoadingConfig {
  message?: string;
  type?: 'spinner' | 'dots' | 'pulse' | 'bars';
  size?: 'small' | 'medium' | 'large';
  overlay?: boolean;
  showCancel?: boolean;
  cancelText?: string;
}

@Component({
  selector: 'app-loading',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatButtonModule
  ],
  templateUrl: './loading.component.html',
  styleUrl: './loading.component.css'
})
export class LoadingComponent implements OnInit, OnDestroy {
  
  @Input() isVisible: boolean = false;
  @Input() config: LoadingConfig = {};
  
  defaultConfig: LoadingConfig = {
    message: 'Cargando...',
    type: 'spinner',
    size: 'medium',
    overlay: true,
    showCancel: false,
    cancelText: 'Cancelar'
  };

  currentConfig: LoadingConfig = {};
  private subscription: Subscription = new Subscription();

  constructor(private loadingService: LoadingService) {}

  ngOnInit(): void {
    this.currentConfig = { ...this.defaultConfig, ...this.config };
    
    // Suscribirse al servicio de loading
    this.subscription = this.loadingService.loading$.subscribe(
      (state) => {
        this.isVisible = state.isVisible;
        if (state.config) {
          this.currentConfig = { ...this.defaultConfig, ...state.config };
        }
      }
    );
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  // Método para mostrar el loading
  show(config?: LoadingConfig): void {
    if (config) {
      this.currentConfig = { ...this.defaultConfig, ...config };
    }
    this.isVisible = true;
  }

  // Método para ocultar el loading
  hide(): void {
    this.isVisible = false;
  }

  // Método para actualizar el mensaje
  updateMessage(message: string): void {
    this.currentConfig.message = message;
  }

  // Método para manejar cancelación
  onCancel(): void {
    // Emitir evento de cancelación si es necesario
    this.hide();
  }

  // Obtener clase CSS según el tipo
  getLoadingClass(): string {
    return `loading-${this.currentConfig.type}`;
  }

  // Obtener clase CSS según el tamaño
  getSizeClass(): string {
    return `size-${this.currentConfig.size}`;
  }

  // Obtener diámetro del spinner según el tamaño
  getSpinnerDiameter(): number {
    switch (this.currentConfig.size) {
      case 'small': return 24;
      case 'large': return 64;
      default: return 48;
    }
  }

  // Obtener icono según el tipo
  getIcon(): string {
    switch (this.currentConfig.type) {
      case 'dots': return 'more_horiz';
      case 'pulse': return 'fiber_manual_record';
      case 'bars': return 'equalizer';
      default: return 'hourglass_empty';
    }
  }
}
