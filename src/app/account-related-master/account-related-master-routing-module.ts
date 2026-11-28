import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountRelatedMaster } from './account-related-master';

const routes: Routes = [
  {

    path:'',redirectTo:'accountFile',pathMatch:'full',

  },
  {
    path:'',component:AccountRelatedMaster,children:[
      {
         
        path:'accountReport',
        loadChildren:()=>import('./account-reports/account-reports-module').then(m=>m.AccountReportsModule)
    
      },

      {
         
        path:'accountFile',
        loadChildren:()=>import('./account-attachment/account-attachment-module').then(m=>m.AccountAttachmentModule)
    
      },
       {
         
        path:'submission',
        loadChildren:()=>import('./submission/submission-module').then(m=>m.SubmissionModule)
    
      },

    
       {
         
        path:'Quotes',
        loadChildren:()=>import('./quotes/quotes-module').then(m=>m.QuotesModule)
    
      },
      {
         
        path:'policy',
        loadChildren:()=>import('./policy/policy-module').then(m=>m.PolicyModule)
    
      }
      ,
      {
         
        path:'endrosement',
        loadChildren:()=>import('./endrosement/endrosement-module').then(m=>m.EndrosementModule)
    
      },
       {
         
        path:'billing',
        loadChildren:()=>import('./billing/billing-module').then(m=>m.BillingModule)
    
      },
        {
         
        path:'claim',
        loadChildren:()=>import('./claims/claims-module').then(m=>m.ClaimsModule)
    
      },
       {
         
        path:'lossRun',
        loadChildren:()=>import('./loss-run/loss-run-module').then(m=>m.LossRunModule)
    
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountRelatedMasterRoutingModule { }
