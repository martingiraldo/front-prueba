import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { UserService } from '../../services/user.service';

export interface MiningUser {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

// const ELEMENT_DATA: PeriodicElement[] = [
//   {position: 1, name: 'Hydrogen', weight: 1.0079, symbol: 'H'},
//   {position: 2, name: 'Helium', weight: 4.0026, symbol: 'He'},
//   {position: 3, name: 'Lithium', weight: 6.941, symbol: 'Li'},
//   {position: 4, name: 'Beryllium', weight: 9.0122, symbol: 'Be'},
//   {position: 5, name: 'Boron', weight: 10.811, symbol: 'B'},
//   {position: 6, name: 'Carbon', weight: 12.0107, symbol: 'C'},
//   {position: 7, name: 'Nitrogen', weight: 14.0067, symbol: 'N'},
//   {position: 8, name: 'Oxygen', weight: 15.9994, symbol: 'O'},
//   {position: 9, name: 'Fluorine', weight: 18.9984, symbol: 'F'},
//   {position: 10, name: 'Neon', weight: 20.1797, symbol: 'Ne'},
// ];

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MaterialModule],
  templateUrl: './user-list.component.html',
  styleUrl: './user-list.component.css'
})
export class UserListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['demo-position', 'demo-name', 'demo-email', 'demo-status', 'demo-role', 'demo-options'];
  // dataSource = ELEMENT_DATA;
  users: MiningUser[] = [];


  // Filtros de búsqueda
  searchTerm: string = '';
  statusFilter: string = '';
  criticalityFilter: string = '';
  locationFilter: string = '';

  // Ubicaciones disponibles para el filtro
  availableLocations: string[] = [];

  // Paginación
  pageSize = 6;
  pageSizeOptions = [3, 6, 9, 12];
  currentPage = 0;
  totalItems = 0;

  // Hacer Math disponible en el template
  Math = Math;

  constructor(
    private readonly router: Router,
    private readonly userService: UserService
  ) { }

  async ngOnInit() {
    this.filterUsers();
  }

  async filterUsers() {
    this.users = await this.userService.filtrerUsers();

    // Agregar posición
    this.users = this.users.map((user, index) => ({
      ...user,
      position: index + 1
    }));
  }


  onEdit(userId: number) {
    this.router.navigate(['user-form/edit', userId]);
  }

  onDelete(userId: string) {
    this.userService.deleteUser(userId).subscribe({
      next: (res) => {
        console.log('Usuario eliminado:', res);
        // Aquí podrías refrescar la lista de usuarios, por ejemplo:
      },
      error: (err) => {
        console.error('Error eliminando usuario:', err);
      }
    });
  }

  getActive(active: boolean): string {
    switch (active) {
      case true: return 'Activo';
      case false: return 'Inactivo';
      default: return 'Desconocido';
    }
  }

  getRole(role: string): string {
    switch (role) {
      case 'admin': return 'Usuario';
      case 'coordinator': return 'Coordinador';
      case 'technical': return 'Técnico';
      default: return 'Desconocido';
    }
  }

  onMaintenance(): void {
    this.router.navigate(['/maintenance-wizard']);
  }
}
