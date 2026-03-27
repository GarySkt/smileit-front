import { Injectable, signal, computed, inject } from '@angular/core';
import { Treatment } from '../api/models/treatment';
import { TreatmentsService } from '../api/services/treatments.service';
import { tap, finalize } from 'rxjs/operators';

export interface TreatmentState {
  treatments: Treatment[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class TreatmentStore {
  private treatmentsService = inject(TreatmentsService);

  // State
  private state = signal<TreatmentState>({
    treatments: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly treatments = computed(() => this.state().treatments);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Actions
  loadTreatments() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.treatmentsService.listTreatments().pipe(
      tap({
        next: (treatments) => this.state.update(s => ({ ...s, treatments, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar catálogo de tratamientos.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createTreatment(treatment: Treatment) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.treatmentsService.createTreatment(treatment).pipe(
      tap({
        next: (newTreatment) => {
          this.state.update(s => ({ 
            ...s, 
            treatments: [...s.treatments, newTreatment],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear tratamiento.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateTreatment(id: string, treatment: Partial<Treatment>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.treatmentsService.updateTreatment(id, treatment).pipe(
      tap({
        next: (updatedTreatment) => {
          this.state.update(s => ({ 
            ...s, 
            treatments: s.treatments.map(t => t.id === updatedTreatment.id ? updatedTreatment : t),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar tratamiento.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteTreatment(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.treatmentsService.deleteTreatment(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            treatments: s.treatments.filter(t => t.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar tratamiento.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
