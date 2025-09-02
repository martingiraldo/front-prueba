import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { LoadingConfig } from '../components/loading/loading.component';

@Injectable({
  providedIn: 'root'
})
export class LoadingService {
  private loadingSubject = new BehaviorSubject<{ isVisible: boolean; config?: LoadingConfig }>({ isVisible: false });
  public loading$ = this.loadingSubject.asObservable();

  constructor() { }

  // Mostrar loading con configuración personalizada
  show(config?: LoadingConfig): void {
    this.loadingSubject.next({ isVisible: true, config });
  }

  // Ocultar loading
  hide(): void {
    this.loadingSubject.next({ isVisible: false });
  }

  // Métodos de conveniencia para diferentes tipos
  showSpinner(message?: string, size?: 'small' | 'medium' | 'large'): void {
    this.show({
      type: 'spinner',
      message: message || 'Cargando...',
      size: size || 'medium',
      overlay: true
    });
  }

  showDots(message?: string, size?: 'small' | 'medium' | 'large'): void {
    this.show({
      type: 'dots',
      message: message || 'Procesando...',
      size: size || 'medium',
      overlay: true
    });
  }

  showPulse(message?: string, size?: 'small' | 'medium' | 'large'): void {
    this.show({
      type: 'pulse',
      message: message || 'Esperando...',
      size: size || 'medium',
      overlay: true
    });
  }

  showBars(message?: string, size?: 'small' | 'medium' | 'large'): void {
    this.show({
      type: 'bars',
      message: message || 'Analizando...',
      size: size || 'medium',
      overlay: true
    });
  }

  // Métodos específicos para diferentes acciones
  showMachineRegistration(): void {
    this.showSpinner('Registrando Maquina...', 'medium');
  }

  showLoginProcess(): void {
    this.showSpinner('Iniciando sesión...', 'medium');
  }

  showDataProcessing(): void {
    this.showBars('Procesando datos...', 'medium');
  }

  showFileUpload(): void {
    this.showDots('Subiendo archivo...', 'medium');
  }

  showSearching(): void {
    this.showPulse('Buscando...', 'small');
  }

  // Método para mostrar loading sin overlay (inline)
  showInline(config?: LoadingConfig): void {
    this.show({
      ...config,
      overlay: false
    });
  }

  // Método para actualizar el mensaje del loading actual
  updateMessage(message: string): void {
    const currentState = this.loadingSubject.value;
    if (currentState.isVisible && currentState.config) {
      this.show({
        ...currentState.config,
        message
      });
    }
  }

  // Método para mostrar loading con opción de cancelar
  showWithCancel(message: string, cancelText?: string): void {
    this.show({
      type: 'spinner',
      message,
      size: 'medium',
      overlay: true,
      showCancel: true,
      cancelText: cancelText || 'Cancelar'
    });
  }
}
