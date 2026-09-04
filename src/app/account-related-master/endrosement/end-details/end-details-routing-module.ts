import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EndDetails } from './end-details';

const routes: Routes = [
  {
    path:'',component:EndDetails
  },
   
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EndDetailsRoutingModule { }
