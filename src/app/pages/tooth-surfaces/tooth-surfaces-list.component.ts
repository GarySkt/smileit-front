import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToothSurfaceStore } from '../../state/tooth-surface.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToothSurfaceFormDialogComponent } from './tooth-surface-form-dialog.component';
import { ToothSurface } from '../../api/models/tooth-surface';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-tooth-surfaces-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './tooth-surfaces-list.component.html',
})
export class ToothSurfacesListComponent implements OnInit {
  readonly store = inject(ToothSurfaceStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadSurfaces();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(ToothSurfaceFormDialogComponent, {
      width: '500px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: ToothSurface) => {
      if (result) {
        this.store.createSurface(result).subscribe({
          next: () => {
            this.snackBar.open('Superficie añadida con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al añadir superficie', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(surface: ToothSurface): void {
    const dialogRef = this.dialog.open(ToothSurfaceFormDialogComponent, {
      width: '500px',
      disableClose: true,
      data: { surface }
    });

    dialogRef.afterClosed().subscribe((result: ToothSurface) => {
      if (result) {
        this.store.updateSurface(surface.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Superficie actualizada con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar superficie', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(surface: ToothSurface): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Superficie',
        message: `¿Estás seguro de que deseas eliminar la superficie dental "${surface.code} - ${surface.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteSurface(surface.id!).subscribe({
          next: () => {
            this.snackBar.open('Superficie eliminada', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
