import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Claims } from './claims';

const routes: Routes = [
  {
    path:'',component:Claims
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ClaimsRoutingModule { }
