import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PolicyAttachment } from './policy-attachment';

const routes: Routes = [
  {
    path:'',component:PolicyAttachment
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PolicyAttachmentRoutingModule { }
