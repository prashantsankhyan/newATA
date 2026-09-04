import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubmissionAttachement } from './submission-attachement';

const routes: Routes = [
  {
    path:'',component:SubmissionAttachement
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubmissionAttachementRoutingModule { }
