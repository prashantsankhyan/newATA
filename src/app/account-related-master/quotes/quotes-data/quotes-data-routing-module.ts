import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuotesData } from './quotes-data';

const routes: Routes = [
  {
    path:'',component:QuotesData
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuotesDataRoutingModule { }
