import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PolicyFile } from './policy-file';

const routes: Routes = [
  {
    path:'',component:PolicyFile
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PolicyFileRoutingModule { }
