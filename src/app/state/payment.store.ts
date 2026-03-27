import { Injectable, signal, computed, inject } from '@angular/core';
import { Payment } from '../api/models/payment';
import { PagosService } from '../api/services/pagos.service';
import { tap, finalize } from 'rxjs/operators';

export interface PaymentState {
  payments: Payment[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class PaymentStore {
  private pagosService = inject(PagosService);

  // State
  private state = signal<PaymentState>({
    payments: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly payments = computed(() => this.state().payments);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Effects / Actions
  loadPayments() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.pagosService.listPayments().pipe(
      tap({
        next: (payments) => this.state.update(s => ({ ...s, payments, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar pagos.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createPayment(payment: Payment) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.pagosService.createPayment(payment).pipe(
      tap({
        next: (newPayment) => {
          this.state.update(s => ({ 
            ...s, 
            payments: [...s.payments, newPayment],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al registrar pago.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updatePayment(id: string, payment: Partial<Payment>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.pagosService.updatePayment(id, payment).pipe(
      tap({
        next: (updatedPayment) => {
          this.state.update(s => ({ 
            ...s, 
            payments: s.payments.map(p => p.id === updatedPayment.id ? updatedPayment : p),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar pago.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deletePayment(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.pagosService.deletePayment(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            payments: s.payments.filter(p => p.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar pago.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
