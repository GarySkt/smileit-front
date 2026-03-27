import { Injectable, signal, computed, inject } from '@angular/core';
import { Tooth } from '../api/models/tooth';
import { TeethService } from '../api/services/teeth.service';
import { tap, finalize } from 'rxjs/operators';

export interface ToothState {
  teeth: Tooth[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ToothStore {
  private teethService = inject(TeethService);

  // State
  private state = signal<ToothState>({
    teeth: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly teeth = computed(() => this.state().teeth);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Actions
  loadTeeth() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.teethService.listTeeth().pipe(
      tap({
        next: (teeth) => this.state.update(s => ({ ...s, teeth, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar el catálogo de dientes.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createTooth(tooth: Tooth) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.teethService.createTooth(tooth).pipe(
      tap({
        next: (newTooth) => {
          this.state.update(s => ({ 
            ...s, 
            teeth: [...s.teeth, newTooth],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear diente.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateTooth(id: string, tooth: Partial<Tooth>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.teethService.updateTooth(id, tooth).pipe(
      tap({
        next: (updatedTooth) => {
          this.state.update(s => ({ 
            ...s, 
            teeth: s.teeth.map(t => t.id === updatedTooth.id ? updatedTooth : t),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar diente.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteTooth(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.teethService.deleteTooth(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            teeth: s.teeth.filter(t => t.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar diente.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
