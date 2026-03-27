import { Routes } from '@angular/router';
import { ToothSurfacesListComponent } from './tooth-surfaces-list.component';

export const ToothSurfacesRoutes: Routes = [
  {
    path: '',
    component: ToothSurfacesListComponent,
    data: {
      title: 'Superficies de Dientes',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Superficies' },
      ],
    },
  },
];
