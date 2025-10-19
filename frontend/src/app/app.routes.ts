import { Routes } from '@angular/router';
import { Tasks } from './components/tasks/tasks'; // <-- Importando a classe 'Tasks'
import { authGuard } from './guards/auth.guard';
import { Register } from './components/register/register';
import { Login } from './components/login/login';
import { publicGuard } from './guards/public.guard';


export const routes: Routes = [
    { path: 'register', component: Register, canActivate: [publicGuard] },
    { path: 'login', component: Login, canActivate: [publicGuard] },
    { 
        path: 'tasks', 
        component: Tasks, // <-- Usando a classe 'Tasks'
        canActivate: [authGuard] 
    },
    { path: '', redirectTo: '/tasks', pathMatch: 'full' },
];
