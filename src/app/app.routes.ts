import { Routes } from '@angular/router';
import { Dashboard } from './pages/dashboard/dashboard';
import { Payement } from './pages/payement/payement';
import { Plans } from './pages/plans/plans';
import { Produits } from './pages/produits/produits';

export const routes: Routes = [
    {
        path: '',
        component: Dashboard,
        title: 'Dashboard'
    },{
        path: 'payement',
        component: Payement,
        title: 'Payement'
    },{
        path: 'plans',
        component: Plans,
        title: 'Plans'
    },{
        path: 'produits',
        component: Produits,
        title: 'Produits'
    },
];
