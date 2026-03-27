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
        error: (err) => {
          const message = err.error?.message || 'Error al cargar citas.';
          this.state.update(s => ({ ...s, error: message }));
        },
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

  createReason(reason: AppointmentReason) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.createReason(reason).pipe(
      tap({
        next: (newReason) => {
          this.state.update(s => ({
            ...s,
            reasons: [...s.reasons, newReason]
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear motivo.';
          this.state.update(s => ({ ...s, error: message }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateReason(id: string, reason: Partial<AppointmentReason>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.updateReason(id, reason).pipe(
      tap({
        next: (updated) => {
          this.state.update(s => ({
            ...s,
            reasons: s.reasons.map(r => r.id === id ? updated : r)
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar motivo.';
          this.state.update(s => ({ ...s, error: message }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteReason(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.deleteReason(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({
            ...s,
            reasons: s.reasons.filter(r => r.id !== id)
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar motivo.' })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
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
        error: (err) => {
          const message = err.error?.message || 'Error al crear cita.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}` }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateAppointment(id: string, appointment: Partial<Appointment>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.updateAppointment(id, appointment).pipe(
      tap({
        next: (updated) => {
          this.state.update(s => ({
            ...s,
            appointments: s.appointments.map(a => a.id === id ? updated : a)
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar cita.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}` }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteAppointment(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    return this.citasService.deleteAppointment(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({
            ...s,
            appointments: s.appointments.filter(a => a.id !== id)
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar cita.' })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
