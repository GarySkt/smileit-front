import { Routes } from '@angular/router';
import { ToothConditionsListComponent } from './tooth-conditions-list.component';

export const ToothConditionsRoutes: Routes = [
  {
    path: '',
    component: ToothConditionsListComponent,
    data: {
      title: 'Condiciones de Dientes',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Condiciones' },
      ],
    },
  },
];
