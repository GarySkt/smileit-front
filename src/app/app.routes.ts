import { Routes } from '@angular/router';
import { BlankComponent } from './layouts/blank/blank.component';
import { FullComponent } from './layouts/full/full.component';

export const routes: Routes = [
  {
    path: '',
    component: FullComponent,
    children: [
      {
        path: '',
        redirectTo: '/dashboards/dashboard1',
        pathMatch: 'full',
      },
      {
        path: 'pacientes',
        loadChildren: () =>
          import('./pages/pacientes/pacientes.routes').then((m) => m.PacientesRoutes),
      },
      {
        path: 'appointments',
        loadChildren: () =>
          import('./pages/appointments/appointments.routes').then((m) => m.AppointmentsRoutes),
      },
      {
        path: 'appointment-reasons',
        loadChildren: () =>
          import('./pages/appointment-reasons/appointment-reasons.routes').then((m) => m.AppointmentReasonsRoutes),
      },
      {
        path: 'diagnosticos',
        loadChildren: () =>
          import('./pages/diagnosticos/diagnosticos.routes').then((m) => m.DiagnosticosRoutes),
      },
      {
        path: 'habitos',
        loadChildren: () =>
          import('./pages/habitos/habitos.routes').then((m) => m.HabitosRoutes),
      },
      {
        path: 'pagos',
        loadChildren: () =>
          import('./pages/pagos/pagos.routes').then((m) => m.PagosRoutes),
      },
      {
        path: 'productos',
        loadChildren: () =>
          import('./pages/productos/productos.routes').then((m) => m.ProductosRoutes),
      },
      {
        path: 'tooth-conditions',
        loadChildren: () =>
          import('./pages/tooth-conditions/tooth-conditions.routes').then((m) => m.ToothConditionsRoutes),
      },
      {
        path: 'teeth',
        loadChildren: () =>
          import('./pages/teeth/teeth.routes').then((m) => m.TeethRoutes),
      },
      {
        path: 'tooth-surfaces',
        loadChildren: () =>
          import('./pages/tooth-surfaces/tooth-surfaces.routes').then((m) => m.ToothSurfacesRoutes),
      },
      {
        path: 'treatments',
        loadChildren: () =>
          import('./pages/treatments/treatments.routes').then((m) => m.TreatmentsRoutes),
      },
      {
        path: 'starter',
        loadChildren: () =>
          import('./pages/pages.routes').then((m) => m.PagesRoutes),
      },
      {
        path: 'dashboards',
        loadChildren: () =>
          import('./pages/dashboards/dashboards.routes').then(
            (m) => m.DashboardsRoutes
          ),
      },

      {
        path: 'forms',
        loadChildren: () =>
          import('./pages/forms/forms.routes').then((m) => m.FormsRoutes),
      },
      {
        path: 'charts',
        loadChildren: () =>
          import('./pages/charts/charts.routes').then((m) => m.ChartsRoutes),
      },
      {
        path: 'apps',
        loadChildren: () =>
          import('./pages/apps/apps.routes').then((m) => m.AppsRoutes),
      },
      {
        path: 'widgets',
        loadChildren: () =>
          import('./pages/widgets/widgets.routes').then((m) => m.WidgetsRoutes),
      },
      {
        path: 'tables',
        loadChildren: () =>
          import('./pages/tables/tables.routes').then((m) => m.TablesRoutes),
      },
      {
        path: 'datatable',
        loadChildren: () =>
          import('./pages/datatable/datatable.routes').then(
            (m) => m.DatatablesRoutes
          ),
      },
      {
        path: 'theme-pages',
        loadChildren: () =>
          import('./pages/theme-pages/theme-pages.routes').then(
            (m) => m.ThemePagesRoutes
          ),
      },
      {
        path: 'ui-components',
        loadChildren: () =>
          import('./pages/ui-components/ui-components.routes').then(
            (m) => m.UiComponentsRoutes
          ),
      },
    ],
  },
  {
    path: '',
    component: BlankComponent,
    children: [
      {
        path: 'authentication',
        loadChildren: () =>
          import('./pages/authentication/authentication.routes').then(
            (m) => m.AuthenticationRoutes
          ),
      },
      {
        path: 'landingpage',
        loadChildren: () =>
          import('./pages/theme-pages/landingpage/landingpage.routes').then(
            (m) => m.LandingPageRoutes
          ),
      },
      {
        path: 'front-pages',
        loadChildren: () => import('./pages/front-pages/front-pages.routes').then(
          (m) => m.FrontPagesRoutes)
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'authentication/error',
  },
];
