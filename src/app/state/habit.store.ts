import { Injectable, signal, computed, inject } from '@angular/core';
import { Habit } from '../api/models/habit';
import { HabitosService } from '../api/services/habitos.service';
import { tap, finalize } from 'rxjs/operators';

export interface HabitState {
  habits: Habit[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class HabitStore {
  private habitosService = inject(HabitosService);

  // State
  private state = signal<HabitState>({
    habits: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly habits = computed(() => this.state().habits);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Effects / Actions
  loadHabits() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.habitosService.listHabits().pipe(
      tap({
        next: (habits) => this.state.update(s => ({ ...s, habits, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar hábitos.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createHabit(habit: Habit) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.habitosService.createHabit(habit).pipe(
      tap({
        next: (newHabit) => {
          this.state.update(s => ({ 
            ...s, 
            habits: [...s.habits, newHabit],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear hábito.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateHabit(id: string, habit: Partial<Habit>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.habitosService.updateHabit(id, habit).pipe(
      tap({
        next: (updatedHabit) => {
          this.state.update(s => ({ 
            ...s, 
            habits: s.habits.map(h => h.id === updatedHabit.id ? updatedHabit : h),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar hábito.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteHabit(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.habitosService.deleteHabit(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            habits: s.habits.filter(h => h.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar hábito.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
