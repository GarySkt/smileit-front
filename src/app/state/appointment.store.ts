import { Injectable, signal, computed, inject } from '@angular/core';
import { Appointment } from '../api/models/appointment';
import { AppointmentReason } from '../api/models/appointment-reason';
import { CitasService } from '../api/services/citas.service';
import { tap, finalize } from 'rxjs/operators';

export interface AppointmentState {
  appointments: Appointment[];
  reasons: AppointmentReason[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class AppointmentStore {
  private citasService = inject(CitasService);

  // State
  private state = signal<AppointmentState>({
    appointments: [],
    reasons: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly appointments = computed(() => this.state().appointments);
  readonly reasons = computed(() => this.state().reasons);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Actions
  loadAppointments() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    this.citasService.listAppointments().pipe(
      tap({
        next: (appointments) => this.state.update(s => ({ ...s, appointments })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar citas.' })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  loadReasons() {
    this.citasService.listReasons().pipe(
      tap({
        next: (reasons) => this.state.update(s => ({ ...s, reasons })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar motivos.' })),
      })
    ).subscribe();
  }

  createAppointment(appointment: Appointment) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.createAppointment(appointment).pipe(
      tap({
        next: (newAppointment) => {
          this.state.update(s => ({ 
            ...s, 
            appointments: [...s.appointments, newAppointment] 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al crear cita.' })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateStatus(id: string, status: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.updateAppointment(id, { status }).pipe(
      tap({
        next: (updated) => {
          this.state.update(s => ({
            ...s,
            appointments: s.appointments.map(a => a.id === id ? updated : a)
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al actualizar estado.' })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
