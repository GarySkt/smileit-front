import { Injectable, signal, computed, inject } from '@angular/core';
import { ToothSurface } from '../api/models/tooth-surface';
import { ToothSurfacesService } from '../api/services/tooth-surfaces.service';
import { tap, finalize } from 'rxjs/operators';

export interface ToothSurfaceState {
  surfaces: ToothSurface[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ToothSurfaceStore {
  private toothSurfacesService = inject(ToothSurfacesService);

  // State
  private state = signal<ToothSurfaceState>({
    surfaces: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly surfaces = computed(() => this.state().surfaces);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Actions
  loadSurfaces() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.toothSurfacesService.listToothSurfaces().pipe(
      tap({
        next: (surfaces) => this.state.update(s => ({ ...s, surfaces, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar superficies dentales.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createSurface(surface: ToothSurface) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.toothSurfacesService.createToothSurface(surface).pipe(
      tap({
        next: (newSurface) => {
          this.state.update(s => ({ 
            ...s, 
            surfaces: [...s.surfaces, newSurface],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear superficie.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateSurface(id: string, surface: Partial<ToothSurface>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.toothSurfacesService.updateToothSurface(id, surface).pipe(
      tap({
        next: (updatedSurface) => {
          this.state.update(s => ({ 
            ...s, 
            surfaces: s.surfaces.map(suf => suf.id === updatedSurface.id ? updatedSurface : suf),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar superficie.';
          this.state.update(s => ({ ...s, error: message, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteSurface(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.toothSurfacesService.deleteToothSurface(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            surfaces: s.surfaces.filter(suf => suf.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar superficie.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
