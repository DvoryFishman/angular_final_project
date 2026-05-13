import { Routes } from '@angular/router';
import { Login } from './login/login';
import { ClassesList } from './classes-list/classes-list';
import { ClassDetails } from './class-details/class-details';
import { Registration } from './registration/registration';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'classes-list', component: ClassesList },
  { path: 'class-details/:id', component: ClassDetails },
  { path: 'registration', component: Registration },
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];
