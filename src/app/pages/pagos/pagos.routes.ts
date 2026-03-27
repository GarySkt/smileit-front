import { Routes } from '@angular/router';
import { PaymentsListComponent } from './payments-list.component';

export const PagosRoutes: Routes = [
  {
    path: '',
    component: PaymentsListComponent,
    data: {
      title: 'Gestión de Pagos',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Pagos' },
      ],
    },
  },
];
