import { Routes } from '@angular/router';
import { PacientesListComponent } from './pacientes-list.component';

export const PacientesRoutes: Routes = [
  {
    path: '',
    component: PacientesListComponent,
    data: {
      title: 'Pacientes',
      urls: [{ title: 'Dashboard', url: '/dashboards/dashboard1' }, { title: 'Pacientes' }],
    },
  },
];
