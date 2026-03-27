import { Routes } from '@angular/router';
import { AppointmentsComponent } from './appointments.component';

export const AppointmentsRoutes: Routes = [
  {
    path: '',
    component: AppointmentsComponent,
    data: {
      title: 'Citas',
      urls: [{ title: 'Dashboard', url: '/dashboards/dashboard1' }, { title: 'Citas' }],
    },
  },
];
