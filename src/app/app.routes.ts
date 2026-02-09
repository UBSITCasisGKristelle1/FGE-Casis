import { Routes } from '@angular/router';
import { HomeComponent } from './component/home/home.component';
import { NaviComponent } from './component/navi/navi.component';
import { ProfileComponent } from './component/profile/profile.component';
import { RegistrationComponent } from './component/registration/registration.component';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        component: HomeComponent
    },
    {
        path: 'navi',
        component: NaviComponent
    },
    {
        path: 'profile',
        component: ProfileComponent
    },
    {
        path: 'registration',
        component: RegistrationComponent
    }
];
