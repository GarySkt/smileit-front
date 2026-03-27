import { Routes } from '@angular/router';
import { TreatmentsListComponent } from './treatments-list.component';

export const TreatmentsRoutes: Routes = [
  {
    path: '',
    component: TreatmentsListComponent,
    data: {
      title: 'Catálogo de Tratamientos',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Tratamientos' },
      ],
    },
  },
];
