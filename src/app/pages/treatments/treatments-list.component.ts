import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TreatmentStore } from '../../state/treatment.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TreatmentFormDialogComponent } from './treatment-form-dialog.component';
import { Treatment } from '../../api/models/treatment';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-treatments-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './treatments-list.component.html',
})
export class TreatmentsListComponent implements OnInit {
  readonly store = inject(TreatmentStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadTreatments();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(TreatmentFormDialogComponent, {
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: Treatment) => {
      if (result) {
        this.store.createTreatment(result).subscribe({
          next: () => {
            this.snackBar.open('Tratamiento añadido con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al añadir tratamiento', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(treatment: Treatment): void {
    const dialogRef = this.dialog.open(TreatmentFormDialogComponent, {
      width: '600px',
      disableClose: true,
      data: { treatment }
    });

    dialogRef.afterClosed().subscribe((result: Treatment) => {
      if (result) {
        this.store.updateTreatment(treatment.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Tratamiento actualizado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar tratamiento', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(treatment: Treatment): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Tratamiento',
        message: `¿Estás seguro de que deseas eliminar el tratamiento "${treatment.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteTreatment(treatment.id!).subscribe({
          next: () => {
            this.snackBar.open('Tratamiento eliminado', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
