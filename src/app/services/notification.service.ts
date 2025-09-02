import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { NotificationData } from '../components/notification/notification.component';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private notificationSubject = new BehaviorSubject<NotificationData | null>(null);
  public notifications$ = this.notificationSubject.asObservable();

  constructor() { }

  // Método principal para mostrar notificaciones
  showNotification(data: NotificationData): void {
    this.notificationSubject.next(data);
  }

  // Métodos de conveniencia para diferentes tipos
  showSuccess(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'success',
      duration: duration || 5000
    });
  }

  showError(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'error',
      duration: duration || 7000
    });
  }

  showWarning(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'warning',
      duration: duration || 6000
    });
  }

  showInfo(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'info',
      duration: duration || 5000
    });
  }

  // Método para mostrar notificación de vehículo registrado
  showVehicleRegistered(serialNumber: string): void {
    this.showSuccess(`Maquina con serial ${serialNumber} registrado exitosamente`);
  }
  
  showVehicleUpdate(serialNumber: string): void {
    this.showSuccess(`Maquina con serial ${serialNumber} actualizado exitosamente`);
  }

  // Método para mostrar error de formulario
  showFormError(): void {
    this.showError('Por favor complete todos los campos requeridos');
  }

  // Método para mostrar notificación de login exitoso
  showLoginSuccess(): void {
    this.showSuccess('Inicio de sesión exitoso');
  }

  // Método para mostrar error de credenciales
  showLoginError(): void {
    this.showError('Credenciales incorrectas');
  }
}
