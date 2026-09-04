import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Remarks } from './remarks';

const routes: Routes = [
  {
   path:'',component:Remarks
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RemarksRoutingModule { }
