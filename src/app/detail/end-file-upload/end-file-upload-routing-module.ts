import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { EndFileUpload } from './end-file-upload';

const routes: Routes = [
  {
    path:'',component:EndFileUpload
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EndFileUploadRoutingModule { }
