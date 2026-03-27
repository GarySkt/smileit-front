import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToothStore } from '../../state/tooth.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToothFormDialogComponent } from './tooth-form-dialog.component';
import { Tooth } from '../../api/models/tooth';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-teeth-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './teeth-list.component.html',
})
export class TeethListComponent implements OnInit {
  readonly store = inject(ToothStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadTeeth();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(ToothFormDialogComponent, {
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: Tooth) => {
      if (result) {
        this.store.createTooth(result).subscribe({
          next: () => {
            this.snackBar.open('Diente añadido con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al añadir diente', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(tooth: Tooth): void {
    const dialogRef = this.dialog.open(ToothFormDialogComponent, {
      width: '600px',
      disableClose: true,
      data: { tooth }
    });

    dialogRef.afterClosed().subscribe((result: Tooth) => {
      if (result) {
        this.store.updateTooth(tooth.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Diente actualizado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar diente', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(tooth: Tooth): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Diente',
        message: `¿Estás seguro de que deseas eliminar la pieza dental "${tooth.number} - ${tooth.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteTooth(tooth.id!).subscribe({
          next: () => {
            this.snackBar.open('Diente eliminado', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
