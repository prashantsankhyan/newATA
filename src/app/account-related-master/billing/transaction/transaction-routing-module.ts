import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Transaction } from './transaction';

const routes: Routes = [
  {
    path:'',component:Transaction
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TransactionRoutingModule { }
