import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Producer } from './producer';

const routes: Routes = [
  {
    path:'',component:Producer
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProducerRoutingModule { }
