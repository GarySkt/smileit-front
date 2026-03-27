import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentStore } from '../../state/appointment.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ReasonFormDialogComponent } from './reason-form-dialog.component';
import { AppointmentReason } from '../../api/models/appointment-reason';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-appointment-reasons-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './reasons-list.component.html',
})
export class AppointmentReasonsListComponent implements OnInit {
  readonly store = inject(AppointmentStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadReasons();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(ReasonFormDialogComponent, {
      width: '500px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: AppointmentReason) => {
      if (result) {
        this.store.createReason(result).subscribe({
          next: () => {
            this.snackBar.open('Motivo creado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al crear motivo', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(reason: AppointmentReason): void {
    const dialogRef = this.dialog.open(ReasonFormDialogComponent, {
      width: '500px',
      disableClose: true,
      data: { reason }
    });

    dialogRef.afterClosed().subscribe((result: AppointmentReason) => {
      if (result) {
        this.store.updateReason(reason.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Motivo actualizado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar motivo', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(reason: AppointmentReason): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Motivo',
        message: `¿Estás seguro de que deseas eliminar el motivo "${reason.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteReason(reason.id!).subscribe({
          next: () => {
            this.snackBar.open('Motivo eliminado con éxito', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
