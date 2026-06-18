import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { TaskForm } from './pages/task-form/task-form';
import { Login } from './pages/login/login';
import { Calendar } from './pages/calendar/calendar';

export const routes: Routes = [
    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard },
    { path: 'calendar', component: Calendar },
    { path: 'task-form', component: TaskForm },
    { path: 'task-form/:id', component: TaskForm }
];
