import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Dashboard } from './dashboard';

const routes: Routes = [
 {
  path: '',
  redirectTo: 'accountMaster',
  pathMatch: 'full'
},
  {
    path:'',component:Dashboard,children:[
       {
        path:'accountMaster',
        loadChildren:()=>import('./account-master/account-master-module').then(m=>m.AccountMasterModule)
      },
      {
        path:'producser',
        loadChildren:()=>import('./producer/producer-module').then(m=>m.ProducerModule)
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DashboardRoutingModule { }
