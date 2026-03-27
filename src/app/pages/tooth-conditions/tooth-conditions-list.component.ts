import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToothConditionStore } from '../../state/tooth-condition.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToothConditionFormDialogComponent } from './tooth-condition-form-dialog.component';
import { ToothCondition } from '../../api/models/tooth-condition';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-tooth-conditions-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './tooth-conditions-list.component.html',
})
export class ToothConditionsListComponent implements OnInit {
  readonly store = inject(ToothConditionStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadConditions();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(ToothConditionFormDialogComponent, {
      width: '500px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: ToothCondition) => {
      if (result) {
        this.store.createCondition(result).subscribe({
          next: () => {
            this.snackBar.open('Condición añadida con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al añadir condición', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(condition: ToothCondition): void {
    const dialogRef = this.dialog.open(ToothConditionFormDialogComponent, {
      width: '500px',
      disableClose: true,
      data: { condition }
    });

    dialogRef.afterClosed().subscribe((result: ToothCondition) => {
      if (result) {
        this.store.updateCondition(condition.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Condición actualizada con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar condición', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(condition: ToothCondition): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Condición',
        message: `¿Estás seguro de que deseas eliminar la condición "${condition.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteCondition(condition.id!).subscribe({
          next: () => {
            this.snackBar.open('Condición eliminada', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
