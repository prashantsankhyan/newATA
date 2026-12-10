import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarrierSubmission } from './carrier-submission';

const routes: Routes = [
  {
    path:'',component:CarrierSubmission
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CarrierSubmissionRoutingModule { }
