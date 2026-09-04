import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountAttachment } from './account-attachment';

const routes: Routes = [
  {
    path:'',component:AccountAttachment
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountAttachmentRoutingModule { }
