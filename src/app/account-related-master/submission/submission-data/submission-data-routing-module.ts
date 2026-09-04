import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SubmissionData } from './submission-data';

const routes: Routes = [
  
  {
    path:'',component:SubmissionData,children:[
       {
      path: '',
      redirectTo: 'submissionAttachment',
      pathMatch: 'full'
    },
      {
         
        path:'submissionAttachment',
        loadChildren:()=>import('./submission-attachement/submission-attachement-module').then(m=>m.SubmissionAttachementModule)
    
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubmissionDataRoutingModule { }
