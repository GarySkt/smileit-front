import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientStore } from '../../state/pacientes.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { PatientFormDialogComponent } from './patient-form-dialog.component';
import { Patient } from '../../api/models/patient';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-pacientes-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule, PatientFormDialogComponent, DeleteDialogComponent],
  templateUrl: './pacientes-list.component.html',
  styleUrl: './pacientes-list.component.scss'
})
export class PacientesListComponent implements OnInit {
  readonly store = inject(PatientStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadPatients();
  }

  onRefresh(): void {
    this.store.loadPatients();
  }

  onSelect(patient: any): void {
    this.store.selectPatient(patient);
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(PatientFormDialogComponent, {
      width: '600px',
      disableClose: true,
      autoFocus: false
    });

    dialogRef.afterClosed().subscribe((result: Patient) => {
      if (result) {
        this.store.createPatient(result).subscribe({
          next: () => {
            this.snackBar.open('Paciente registrado con éxito', 'Cerrar', {
              duration: 3000,
              horizontalPosition: 'end',
              verticalPosition: 'bottom',
              panelClass: ['bg-green-600', 'text-white']
            });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al registrar paciente', 'Cerrar', {
              duration: 5000,
              panelClass: ['bg-red-600', 'text-white']
            });
          }
        });
      }
    });
  }

  onEdit(patient: Patient): void {
    const dialogRef = this.dialog.open(PatientFormDialogComponent, {
      width: '600px',
      disableClose: true,
      autoFocus: false,
      data: { patient }
    });

    dialogRef.afterClosed().subscribe((result: Patient) => {
      if (result) {
        this.store.updatePatient(result).subscribe({
          next: () => {
            this.snackBar.open('Paciente actualizado con éxito', 'Cerrar', {
              duration: 3000,
              horizontalPosition: 'end',
              verticalPosition: 'bottom',
              panelClass: ['bg-indigo-600', 'text-white']
            });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar paciente', 'Cerrar', {
              duration: 5000,
              panelClass: ['bg-red-600', 'text-white']
            });
          }
        });
      }
    });
  }

  onDelete(patient: Patient): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: { 
        title: 'Eliminar Paciente',
        message: `¿Estás seguro de que deseas eliminar a ${patient.name} ${patient.last_name}?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deletePatient(patient.id!).subscribe({
          next: () => {
            this.snackBar.open('Paciente eliminado con éxito', 'Cerrar', {
              duration: 3000,
              horizontalPosition: 'end',
              verticalPosition: 'bottom',
              panelClass: ['bg-red-600', 'text-white']
            });
          }
        });
      }
    });
  }
}
