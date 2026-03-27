import { Injectable, signal, computed, inject } from '@angular/core';
import { ToothCondition } from '../api/models/tooth-condition';
import { ToothConditionsService } from '../api/services/tooth-conditions.service';
import { tap, finalize } from 'rxjs/operators';

export interface ToothConditionState {
  conditions: ToothCondition[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ToothConditionStore {
  private toothConditionsService = inject(ToothConditionsService);

  // State
  private state = signal<ToothConditionState>({
    conditions: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly conditions = computed(() => this.state().conditions);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Actions
  loadConditions() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.toothConditionsService.listToothConditions().pipe(
      tap({
        next: (conditions) => this.state.update(s => ({ ...s, conditions, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar condiciones de dientes.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createCondition(condition: ToothCondition) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.toothConditionsService.createToothCondition(condition).pipe(
      tap({
        next: (newCondition) => {
          this.state.update(s => ({ 
            ...s, 
            conditions: [...s.conditions, newCondition],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear condición.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateCondition(id: string, condition: Partial<ToothCondition>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.toothConditionsService.updateToothCondition(id, condition).pipe(
      tap({
        next: (updatedCondition) => {
          this.state.update(s => ({ 
            ...s, 
            conditions: s.conditions.map(c => c.id === updatedCondition.id ? updatedCondition : c),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar condición.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteCondition(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.toothConditionsService.deleteToothCondition(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            conditions: s.conditions.filter(c => c.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar condición.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
