import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Billing } from './billing';

const routes: Routes = [
  {
    path:'',redirectTo:'transaction',pathMatch:'full'
  },
  {
    path:'',component:Billing,children:[
      {
         
        path:'transaction',
        loadChildren:()=>import('./transaction/transaction-module').then(m=>m.TransactionModule)
    
      },
       {
         
        path:'billingAttachemnt',
        loadChildren:()=>import('./billing-attachment/billing-attachment-module').then(m=>m.BillingAttachmentModule)
    
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BillingRoutingModule { }
