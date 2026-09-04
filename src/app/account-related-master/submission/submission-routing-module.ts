import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Submission } from './submission';
import { SubmissionList } from './submission-list/submission-list';

const routes: Routes = [
 

 {
    path: '',
    component: Submission,
    children: [
      {
        path: '',
        component: SubmissionList
      },
      {
        path: 'submissionData',
        loadChildren: () =>
          import('./submission-data/submission-data-module')
            .then(m => m.SubmissionDataModule)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubmissionRoutingModule { }
