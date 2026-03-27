import { Injectable, signal, computed, inject } from '@angular/core';
import { Patient } from '../api/models/patient';
import { PacientesService } from '../api/services/pacientes.service';
import { tap, finalize } from 'rxjs/operators';

export interface PatientState {
  patients: Patient[];
  selectedPatient: Patient | null;
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class PatientStore {
  private pacientesService = inject(PacientesService);

  // State
  private state = signal<PatientState>({
    patients: [],
    selectedPatient: null,
    loading: false,
    error: null,
  });

  // Selectors
  readonly patients = computed(() => this.state().patients);
  readonly selectedPatient = computed(() => this.state().selectedPatient);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Effects / Actions
  loadPatients() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.pacientesService.listPatients().pipe(
      tap({
        next: (patients) => this.state.update(s => ({ ...s, patients, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Hubo un error al cargar los pacientes.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  selectPatient(patient: Patient | null) {
    this.state.update(s => ({ ...s, selectedPatient: patient }));
  }

  createPatient(patient: Patient) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.pacientesService.createPatient(patient).pipe(
      tap({
        next: (newPatient) => {
          this.state.update(s => ({ 
            ...s, 
            patients: [...s.patients, newPatient],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear paciente.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      })
    );
  }

  updatePatient(patient: Patient) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.pacientesService.updatePatient(patient.id!, patient).pipe(
      tap({
        next: (updatedPatient) => {
          this.state.update(s => ({ 
            ...s, 
            patients: s.patients.map(p => (p as any).id === updatedPatient.id ? updatedPatient : p),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar paciente.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      })
    );
  }

  deletePatient(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.pacientesService.deletePatient(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            patients: s.patients.filter(p => (p as any).id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar paciente.', loading: false })),
      })
    );
  }
}
