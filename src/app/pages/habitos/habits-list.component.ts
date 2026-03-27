import { Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HabitStore } from '../../state/habit.store';
import { PatientStore } from '../../state/pacientes.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HabitFormDialogComponent } from './habit-form-dialog.component';
import { Habit } from '../../api/models/habit';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-habits-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './habits-list.component.html',
})
export class HabitsListComponent implements OnInit {
  readonly store = inject(HabitStore);
  readonly patientStore = inject(PatientStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  readonly mappedHabits = computed(() => {
    const habits = this.store.habits();
    const patients = this.patientStore.patients();
    
    return habits.map(h => {
      const patient = patients.find(p => p.id === h.patient_id);
      return {
        ...h,
        patientName: patient ? `${patient.name} ${patient.last_name}` : 'Paciente desconocido'
      };
    });
  });

  ngOnInit(): void {
    this.store.loadHabits();
    this.patientStore.loadPatients();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(HabitFormDialogComponent, {
      width: '800px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: Habit) => {
      if (result) {
        this.store.createHabit(result).subscribe({
          next: () => {
            this.snackBar.open('Registro de hábitos creado', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al crear registro', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(habit: Habit): void {
    const dialogRef = this.dialog.open(HabitFormDialogComponent, {
      width: '800px',
      disableClose: true,
      data: { habit }
    });

    dialogRef.afterClosed().subscribe((result: Habit) => {
      if (result) {
        this.store.updateHabit(habit.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Registro de hábitos actualizado', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar registro', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(habit: Habit): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Registro de Hábitos',
        message: `¿Estás seguro de que deseas eliminar el registro de hábitos de este paciente?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteHabit(habit.id!).subscribe({
          next: () => {
            this.snackBar.open('Registro eliminado con éxito', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
