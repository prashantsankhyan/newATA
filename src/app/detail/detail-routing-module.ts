import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Detail } from './detail';

const routes: Routes = [
  {
     path:'',redirectTo:'vhilce',pathMatch:'full'
  },
  {
    path:'',component:Detail,children:[
      {
        path:'policyFile',
        loadChildren:()=>import('./policy-file/policy-file-module').then(m=>m.PolicyFileModule)
    },
    {
        path:'vhilce',
        loadChildren:()=>import('./vehicle-details/vehicle-details-module').then(m=>m.VehicleDetailsModule)
    },
    {
        path:'driver',
        loadChildren:()=>import('./driver/driver-module').then(m=>m.DriverModule)
    },
     {
        path:'remarks',
        loadChildren:()=>import('./remarks/remarks-module').then(m=>m.RemarksModule)
    },
     {
        path:'endFileUpload',
        loadChildren:()=>import('./end-file-upload/end-file-upload-module').then(m=>m.EndFileUploadModule)
    },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DetailRoutingModule { }
