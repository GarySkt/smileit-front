import { Routes } from '@angular/router';
import { HabitsListComponent } from './habits-list.component';

export const HabitosRoutes: Routes = [
  {
    path: '',
    component: HabitsListComponent,
    data: {
      title: 'Hábitos de Pacientes',
      urls: [
        { title: 'Dashboard', url: '/dashboards/dashboard1' },
        { title: 'Hábitos' },
      ],
    },
  },
];
