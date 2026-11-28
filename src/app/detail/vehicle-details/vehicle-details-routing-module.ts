import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { VehicleDetails } from './vehicle-details';

const routes: Routes = [
 {
  path: '',
  redirectTo: 'vehicleManual',
  pathMatch: 'full'
},
  {
    path:'',component:VehicleDetails,children:[
       {
        path:'vehicleManual',
        loadChildren:()=>import('./vehicle/vehicle-module').then(m=>m.VehicleModule)
    },
    {
        path:'vehilceFile',
        loadChildren:()=>import('./vehicle-file/vehicle-file-module').then(m=>m.VehicleFileModule)
    },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class VehicleDetailsRoutingModule { }
