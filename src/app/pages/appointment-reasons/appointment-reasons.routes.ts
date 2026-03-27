import { Routes } from '@angular/router';
import { AppointmentReasonsListComponent } from './reasons-list.component';

export const AppointmentReasonsRoutes: Routes = [
  {
    path: '',
    component: AppointmentReasonsListComponent,
    data: {
      title: 'Motivos de Citas',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Motivos de Citas' },
      ],
    },
  },
];
