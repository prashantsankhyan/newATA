import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehicleFile } from './vehicle-file';

const routes: Routes = [
  {
    path:'',component:VehicleFile
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VehicleFileRoutingModule { }
