import { Routes } from '@angular/router';
import { Tasks } from './components/tasks/tasks';
import { Contacts } from './components/contacts/contacts';
import { authGuard } from './guards/auth.guard';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { publicGuard } from './guards/public.guard';


export const routes: Routes = [
    { path: 'register', component: Register, canActivate: [publicGuard] },
    { path: 'login', component: Login, canActivate: [publicGuard] },
    {
        path: 'contacts',
        component: Contacts,
        canActivate: [authGuard]
    },
    {
        path: 'tasks',
        component: Tasks,
        canActivate: [authGuard]
    },
    { path: '', redirectTo: '/contacts', pathMatch: 'full' },
];
