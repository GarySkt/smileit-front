import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductStore } from '../../state/product.store';
import { MaterialModule } from '../../material.module';
import { TablerIconsModule } from 'angular-tabler-icons';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ProductFormDialogComponent } from './product-form-dialog.component';
import { Product } from '../../api/models/product';
import { DeleteDialogComponent } from '../apps/delete-dialog/delete-dialog.component';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule, MaterialModule, TablerIconsModule],
  templateUrl: './products-list.component.html',
})
export class ProductsListComponent implements OnInit {
  readonly store = inject(ProductStore);
  private dialog = inject(MatDialog);
  private snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadProducts();
  }

  onAdd(): void {
    const dialogRef = this.dialog.open(ProductFormDialogComponent, {
      width: '600px',
      disableClose: true
    });

    dialogRef.afterClosed().subscribe((result: Product) => {
      if (result) {
        this.store.createProduct(result).subscribe({
          next: () => {
            this.snackBar.open('Producto añadido con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al añadir producto', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onEdit(product: Product): void {
    const dialogRef = this.dialog.open(ProductFormDialogComponent, {
      width: '600px',
      disableClose: true,
      data: { product }
    });

    dialogRef.afterClosed().subscribe((result: Product) => {
      if (result) {
        this.store.updateProduct(product.id!, result).subscribe({
          next: () => {
            this.snackBar.open('Producto actualizado con éxito', 'Cerrar', { duration: 3000 });
          },
          error: () => {
            this.snackBar.open(this.store.error() || 'Error al actualizar producto', 'Cerrar', { duration: 5000 });
          }
        });
      }
    });
  }

  onDelete(product: Product): void {
    const dialogRef = this.dialog.open(DeleteDialogComponent, {
      data: {
        title: 'Eliminar Producto',
        message: `¿Estás seguro de que deseas eliminar el producto "${product.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe((result: string) => {
      if (result === 'delete') {
        this.store.deleteProduct(product.id!).subscribe({
          next: () => {
            this.snackBar.open('Producto eliminado', 'Cerrar', { duration: 3000 });
          }
        });
      }
    });
  }
}
