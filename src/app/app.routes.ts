import { Routes } from '@angular/router';

export const routes: Routes = [
    
     {
        path:'dashboard',
        loadChildren:()=>import('./dashboard/dashboard-module').then(m=>m.DashboardModule)
    },
    
     {
        path:'accountRelatedMaster',
        loadChildren:()=>import('./account-related-master/account-related-master-module').then(m=>m.AccountRelatedMasterModule)
    },

      {
        path:'detail',
        loadChildren:()=>import('./detail/detail-module').then(m=>m.DetailModule)
    },
];
