import { Routes } from '@angular/router';
import { DiagnosesListComponent } from './diagnoses-list.component';

export const DiagnosticosRoutes: Routes = [
  {
    path: '',
    component: DiagnosesListComponent,
    data: {
      title: 'Diagnósticos',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Diagnósticos' },
      ],
    },
  },
];
