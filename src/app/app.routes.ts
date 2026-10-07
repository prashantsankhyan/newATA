import { Routes } from '@angular/router';
import { Loging } from './loging/loging';

export const routes: Routes = [
    {
        path:'',redirectTo:'login',pathMatch:'full'

    },
    {
       path:'login',component:Loging
    },

    {
        path:'permission',
      
        loadChildren:()=>import('./permission/permission-module').then(m=>m.PermissionModule)
    },

    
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
