import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MaterialModule } from '../../material.module';
import { MatPaginator } from '@angular/material/paginator';
import { Router } from '@angular/router';
import { SparepartService } from '../../services/sparepart.service';

export interface MiningSparepart {
  name: string;
  position: number;
  weight: number;
  symbol: string;
}

@Component({
  selector: 'app-sparepart-list',
  standalone: true,
  imports: [CommonModule, FormsModule, MaterialModule],
  templateUrl: './sparepart-list.component.html',
  styleUrl: './sparepart-list.component.css'
})
export class SparepartListComponent implements OnInit {
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  displayedColumns: string[] = ['demo-position', 'demo-name', 'demo-partnumber', 'demo-quantity', 'demo-unitcost', 'demo-supplier', 'demo-options'];
  sparepart: MiningSparepart[] = [];


  constructor(
    private readonly router: Router,
    private readonly sparepartService: SparepartService
  ) { }

  ngOnInit() {
    this.filterSpareparts();
  }

  async filterSpareparts() {
    this.sparepart = await this.sparepartService.filtrerSparepart();

    // Agregar posición
    this.sparepart = this.sparepart.map((sparepart, index) => ({
      ...sparepart,
      position: index + 1
    }));
  }


  onEdit(sparepartId: number) {
    this.router.navigate(['sparepart-form/edit', sparepartId]);
  }
  onDelete(sparepartId: string) {
    this.sparepartService.deleteSparepart(sparepartId).subscribe({
      next: (res) => {
        console.log('Repuesto eliminado:', res);
        // Aquí podrías refrescar la lista de usuarios, por ejemplo:
      },
      error: (err) => {
        console.error('Error eliminando repuesto:', err);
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
      case 'admin': return 'User';
      case 'coordinator': return 'Coordinador';
      case 'technical': return 'Técnico';
      default: return 'Desconocido';
    }
  }
}
