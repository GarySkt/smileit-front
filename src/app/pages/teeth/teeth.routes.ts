import { Routes } from '@angular/router';
import { TeethListComponent } from './teeth-list.component';

export const TeethRoutes: Routes = [
  {
    path: '',
    component: TeethListComponent,
    data: {
      title: 'Catálogo de Dientes',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Dientes' },
      ],
    },
  },
];
