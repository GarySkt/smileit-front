import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DiagnosisStore } from '../../state/diagnosis.store';
import { PatientStore } from '../../state/pacientes.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DiagnosisFormDialogComponent } from './diagnosis-form-dialog.component';
import { Diagnosis } from '../../api/models/diagnosis';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-diagnoses-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './diagnoses-list.component.html',
})
export class DiagnosesListComponent implements OnInit {
  readonly store = inject(DiagnosisStore);
  readonly patientStore = inject(PatientStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  // Mapped diagnoses with patient info
  readonly mappedDiagnoses = computed(() => {
    const diagnoses = this.store.diagnoses();
    const patients = this.patientStore.patients();
    
    return diagnoses.map(d => {
      const patient = patients.find(p => p.id === d.patient_id);
      return {
        ...d,
        patientName: patient ? `${patient.name} ${patient.last_name}` : 'Paciente desconocido'
      };
    });
  });

  ngOnInit(): void {
    this.store.loadDiagnoses();
    this.patientStore.loadPatients();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(DiagnosisFormDialogComponent, {
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: Diagnosis) => {
      if (result) {
        this.store.createDiagnosis(result).subscribe({
          next: () => {
            this.snackBar.open('Diagnóstico creado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al crear diagnóstico', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(diagnosis: Diagnosis): void {
    const dialogRef = this.dialog.open(DiagnosisFormDialogComponent, {
      width: '600px',
      disableClose: true,
      data: { diagnosis }
    });

    dialogRef.afterClosed().subscribe((result: Diagnosis) => {
      if (result) {
        this.store.updateDiagnosis(diagnosis.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Diagnóstico actualizado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar diagnóstico', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(diagnosis: Diagnosis): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Diagnóstico',
        message: `¿Estás seguro de que deseas eliminar este diagnóstico?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteDiagnosis(diagnosis.id!).subscribe({
          next: () => {
            this.snackBar.open('Diagnóstico eliminado con éxito', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
