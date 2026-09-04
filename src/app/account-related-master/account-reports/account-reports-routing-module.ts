import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AccountReports } from './account-reports';

const routes: Routes = [
  {
    path:'',component:AccountReports
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AccountReportsRoutingModule { }
