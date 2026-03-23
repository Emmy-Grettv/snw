import { Routes } from '@angular/router';
import { Home } from './features/home/home';
import { Benefits } from './features/benefits/benefits';
import { GetInsurance } from './features/get-insurance/get-insurance';
import { Login } from './features/auth/login';
import { GroupMedical } from './features/group-medical/group-medical';

export const routes: Routes = [
    { path: '', component: Home },
    { path: 'login', component: Login },
    { path: 'benefits', component: Benefits },
    { path: 'get-insurance', component: GetInsurance },
    { path: 'group-medical', component: GroupMedical },
    { path: '**', redirectTo: '' }
];
