import { Injectable, signal, computed, inject } from '@angular/core';
import { Product } from '../api/models/product';
import { ProductosService } from '../api/services/productos.service';
import { tap, finalize } from 'rxjs/operators';

export interface ProductState {
  products: Product[];
  loading: boolean;
  error: string | null;
}

@Injectable({
  providedIn: 'root'
})
export class ProductStore {
  private productsService = inject(ProductosService);

  // State
  private state = signal<ProductState>({
    products: [],
    loading: false,
    error: null,
  });

  // Selectors
  readonly products = computed(() => this.state().products);
  readonly loading = computed(() => this.state().loading);
  readonly error = computed(() => this.state().error);

  // Effects / Actions
  loadProducts() {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    this.productsService.listProducts().pipe(
      tap({
        next: (products) => this.state.update(s => ({ ...s, products, loading: false })),
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al cargar productos.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    ).subscribe();
  }

  createProduct(product: Product) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.productsService.createProduct(product).pipe(
      tap({
        next: (newProduct) => {
          this.state.update(s => ({ 
            ...s, 
            products: [...s.products, newProduct],
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al crear producto.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  updateProduct(id: string, product: Partial<Product>) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.productsService.updateProduct(id, product).pipe(
      tap({
        next: (updatedProduct) => {
          this.state.update(s => ({ 
            ...s, 
            products: s.products.map(p => p.id === updatedProduct.id ? updatedProduct : p),
            loading: false 
          }));
        },
        error: (err) => {
          const message = err.error?.message || 'Error al actualizar producto.';
          const details = err.error?.errors ? Object.values(err.error.errors).flat().join(' ') : '';
          this.state.update(s => ({ ...s, error: `${message} ${details}`, loading: false }));
        },
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }

  deleteProduct(id: string) {
    this.state.update(s => ({ ...s, loading: true, error: null }));
    
    return this.productsService.deleteProduct(id).pipe(
      tap({
        next: () => {
          this.state.update(s => ({ 
            ...s, 
            products: s.products.filter(p => p.id !== id),
            loading: false 
          }));
        },
        error: (err) => this.state.update(s => ({ ...s, error: 'Error al eliminar producto.', loading: false })),
      }),
      finalize(() => this.state.update(s => ({ ...s, loading: false })))
    );
  }
}
