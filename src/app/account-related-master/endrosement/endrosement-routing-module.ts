import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Endrosement } from './endrosement';


const routes: Routes = [
  {
    path:'',component:Endrosement
  },

  {
         
        path:'endDetails',
        loadChildren:()=>import('./end-details/end-details-module').then(m=>m.EndDetailsModule)
    
      },
 


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EndrosementRoutingModule { }
