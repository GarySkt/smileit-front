import { Component, OnInit, inject, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AppointmentStore } from '../../state/appointment.store';
import { PatientStore } from '../../state/pacientes.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AppointmentFormDialogComponent } from './appointment-form-dialog.component';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';
import {
  CalendarModule,
  CalendarView,
  CalendarEvent,
  CalendarDateFormatter,
  CalendarEventAction,
} from 'angular-calendar';
import { startOfDay, endOfDay, subDays, addDays, endOfMonth, isSameDay, isSameMonth, addHours, parseISO } from 'date-fns';
import { Appointment } from '../../api/models/appointment';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    TablerIconsModule,
    CalendarModule,
  ],
  templateUrl: './appointments.component.html',
  styleUrl: './appointments.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [CalendarDateFormatter]
})
export class AppointmentsComponent implements OnInit {
  readonly store = inject(AppointmentStore);
  readonly patientStore = inject(PatientStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  view = signal<CalendarView>(CalendarView.Month);
  CalendarView = CalendarView;
  viewDate = signal<Date>(new Date());

  actions: CalendarEventAction[] = [
    {
      label: '<span class="text-indigo-600 dark:text-indigo-400 ml-2 font-semibold">Editar</span>',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.onEdit(event.meta.appointment);
      },
    },
    {
      label: '<span class="text-red-600 dark:text-red-400 ml-2 font-semibold">Eliminar</span>',
      onClick: ({ event }: { event: CalendarEvent }): void => {
        this.onDelete(event.meta.appointment);
      },
    },
  ];

  mappedEvents = computed(() => {
    return this.store.appointments().map(appt => {
      const patient = this.patientStore.patients().find(p => p.id === appt.patient_id);
      const reason = this.store.reasons().find(r => r.id === appt.reason_id);
      
      return {
        start: appt.next_date ? parseISO(appt.next_date) : new Date(),
        title: `${patient?.name || 'Paciente'} - ${reason?.name || 'Consulta'}`,
        color: this.getEventColor(appt.status || 'pending'),
        actions: this.actions,
        meta: { appointment: appt }
      };
    });
  });

  ngOnInit(): void {
    this.store.loadAppointments();
    this.store.loadReasons();
    this.patientStore.loadPatients();
  }

  dayClicked({ date, events }: { date: Date; events: CalendarEvent[] }): void {
    if (events.length === 0) {
      this.onAdd(date);
    }
  }

  onAdd(date?: Date): void {
    const dialogRef = this.dialog.open(AppointmentFormDialogComponent, {
      width: '600px',
      data: { date }
    });

    dialogRef.afterClosed().subscribe((result: Appointment) => {
      if (result) {
        this.store.createAppointment(result).subscribe({
          next: () => {
            this.snackBar.open('Cita programada con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al programar cita', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(appointment: Appointment): void {
    const dialogRef = this.dialog.open(AppointmentFormDialogComponent, {
      width: '600px',
      data: { appointment }
    });

    dialogRef.afterClosed().subscribe((result: Appointment) => {
      if (result) {
        this.store.updateAppointment(appointment.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Cita actualizada con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar cita', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(appointment: Appointment): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Cita',
        message: `¿Estás seguro de que deseas eliminar la cita del paciente ${appointment.id}?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteAppointment(appointment.id!).subscribe({
          next: () => {
            this.snackBar.open('Cita eliminada con éxito', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }

  getEventColor(status: string): any {
    switch (status) {
      case 'confirmed': return { primary: '#10b981', secondary: '#d1fae5' };
      case 'completed': return { primary: '#6366f1', secondary: '#e0e7ff' };
      case 'cancelled': return { primary: '#ef4444', secondary: '#fee2e2' };
      default: return { primary: '#f59e0b', secondary: '#fef3c7' };
    }
  }

  setView(view: CalendarView): void {
    this.view.set(view);
  }

  closeOpenMonthViewDay(): void {
    // Logic to handle month view day closing if needed
  }
}
