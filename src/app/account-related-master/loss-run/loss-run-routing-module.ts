import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LossRun } from './loss-run';

const routes: Routes = [
  {
    path:'',component:LossRun
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LossRunRoutingModule { }
