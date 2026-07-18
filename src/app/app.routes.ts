import { Routes } from '@angular/router';
import { CalendarComponent } from './features/calendar/calendar';
import { DashboardComponent } from './features/dashboard/dashboard';
import { FamilyComponent } from './features/family/family';
import { ShoppingComponent } from './features/shopping/shopping';
import { TasksComponent } from './features/tasks/tasks';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    redirectTo: 'inicio',
  },
  {
    path: 'inicio',
    component: DashboardComponent,
  },
  {
    path: 'calendario',
    component: CalendarComponent,
  },
  {
    path: 'tareas',
    component: TasksComponent,
  },
  {
    path: 'compra',
    component: ShoppingComponent,
  },
  {
    path: 'familia',
    component: FamilyComponent,
  },
  {
    path: '**',
    redirectTo: 'inicio',
  },
];
