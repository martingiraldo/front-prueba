import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { NotificationService } from '../../services/notification.service';
import { Subscription } from 'rxjs';

export interface NotificationData {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
  showClose?: boolean;
}

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [
    CommonModule,
    MatIconModule,
    MatButtonModule,
    MatSnackBarModule
  ],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css'
})
export class NotificationComponent implements OnInit, OnDestroy {
  
  notifications: NotificationData[] = [];
  private timeoutIds: { [key: number]: number } = {};
  private subscription: Subscription = new Subscription();

  constructor(private notificationService: NotificationService) {}

  ngOnInit(): void {
    // Suscribirse al servicio de notificaciones
    this.subscription = this.notificationService.notifications$.subscribe(
      (notification) => {
        if (notification) {
          this.showNotification(notification);
        }
      }
    );
  }

  ngOnDestroy(): void {
    // Limpiar todos los timeouts al destruir el componente
    Object.values(this.timeoutIds).forEach(id => clearTimeout(id));
    this.subscription.unsubscribe();
  }

  // Método público para mostrar notificaciones
  showNotification(data: NotificationData): void {
    const notification = {
      ...data,
      duration: data.duration || 5000, // 5 segundos por defecto
      showClose: data.showClose !== false // true por defecto
    };

    this.notifications.push(notification);
    const notificationIndex = this.notifications.length - 1;

    // Auto-ocultar después del tiempo especificado
    if (notification.duration > 0) {
      this.timeoutIds[notificationIndex] = window.setTimeout(() => {
        this.removeNotification(notificationIndex);
      }, notification.duration);
    }
  }

  // Métodos de conveniencia para diferentes tipos de notificación
  showSuccess(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'success',
      duration
    });
  }

  showError(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'error',
      duration
    });
  }

  showWarning(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'warning',
      duration
    });
  }

  showInfo(message: string, duration?: number): void {
    this.showNotification({
      message,
      type: 'info',
      duration
    });
  }

  // Remover notificación específica
  removeNotification(index: number): void {
    if (this.timeoutIds[index]) {
      clearTimeout(this.timeoutIds[index]);
      delete this.timeoutIds[index];
    }
    this.notifications.splice(index, 1);
  }

  // Remover todas las notificaciones
  clearAll(): void {
    Object.values(this.timeoutIds).forEach(id => clearTimeout(id));
    this.timeoutIds = {};
    this.notifications = [];
  }

  // Obtener icono según el tipo de notificación
  getIcon(type: string): string {
    switch (type) {
      case 'success': return 'check_circle';
      case 'error': return 'error';
      case 'warning': return 'warning';
      case 'info': return 'info';
      default: return 'info';
    }
  }

  // Obtener clase CSS según el tipo de notificación
  getNotificationClass(type: string): string {
    return `notification-${type}`;
  }
}
