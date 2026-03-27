import { Routes } from '@angular/router';
import { ProductsListComponent } from './products-list.component';

export const ProductosRoutes: Routes = [
  {
    path: '',
    component: ProductsListComponent,
    data: {
      title: 'Catálogo de Productos',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Productos' },
      ],
    },
  },
];
