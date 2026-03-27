import { Injectable, signal, computed, inject } from '@angular/core';
import { Diagnosis } from '../api/models/diagnosis';
import { DiagnosticosService } from '../api/services/diagnosticos.service';
import { tap, finalize } from 'rxjs/operators';

export interface DiagnosisState {
  diagnoses: Diagnosis[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class DiagnosisStore {
  private diagnosticosService = inject(DiagnosticosService);

  // State
  private state = signal<DiagnosisState>({
    diagnoses: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly diagnoses = computed(() => this.state().diagnoses);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Effects / Actions
  loadDiagnoses() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.diagnosticosService.listDiagnoses().pipe(
      tap({
        next: (diagnoses) => this.state.update(s => ({ ...s, diagnoses, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Hubo un error al cargar los diagnósticos.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createDiagnosis(diagnosis: Diagnosis) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.diagnosticosService.createDiagnosis(diagnosis).pipe(
      tap({
        next: (newDiagnosis) => {
          this.state.update(s => ({ 
            ...s, 
            diagnoses: [...s.diagnoses, newDiagnosis],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear diagnóstico.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateDiagnosis(id: string, diagnosis: Partial<Diagnosis>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.diagnosticosService.updateDiagnosis(id, diagnosis).pipe(
      tap({
        next: (updatedDiagnosis) => {
          this.state.update(s => ({ 
            ...s, 
            diagnoses: s.diagnoses.map(d => d.id === updatedDiagnosis.id ? updatedDiagnosis : d),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar diagnóstico.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteDiagnosis(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.diagnosticosService.deleteDiagnosis(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            diagnoses: s.diagnoses.filter(d => d.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar diagnóstico.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
