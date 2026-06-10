import { Routes } from '@angular/router';
import { MainLayout } from './app/core/layout/main-layout/main-layout';
import { LandingPage } from './app/features/landing/landing-page/landing-page';

export const appRoutes: Routes = [
    {
        path: '',
        component: MainLayout,
        children: [
            {
                path: '',
                component: LandingPage
            }
        ]
    }
];
