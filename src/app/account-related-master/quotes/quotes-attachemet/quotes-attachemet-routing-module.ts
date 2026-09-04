import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { QuotesAttachemet } from './quotes-attachemet';

const routes: Routes = [
  {
    path:'',component:QuotesAttachemet
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class QuotesAttachemetRoutingModule { }
