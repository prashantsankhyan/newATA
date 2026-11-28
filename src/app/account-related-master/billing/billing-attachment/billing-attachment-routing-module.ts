import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BillingAttachment } from './billing-attachment';

const routes: Routes = [
  {
    path:'',component:BillingAttachment
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class BillingAttachmentRoutingModule { }
