import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Policy } from './policy';
import { ListOfExpireAndDeletePolicy } from './list-of-expire-and-delete-policy/list-of-expire-and-delete-policy';

const routes: Routes = [
  {
    path:'',component:Policy
  },
   {
        path:'policyAttachement',
        loadChildren:()=>import('./policy-attachment/policy-attachment-module').then(m=>m.PolicyAttachmentModule)
    },
     {
        path:'expirePolicy',component:ListOfExpireAndDeletePolicy
    },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PolicyRoutingModule { }
