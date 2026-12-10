import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Submission } from './submission';
import { SubmissionList } from './submission-list/submission-list';
import { ListOfExpireAndDeleteSubmission } from './list-of-expire-and-delete-submission/list-of-expire-and-delete-submission';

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
      },
       {
        path: 'listOfExpireSubmission',
        component: ListOfExpireAndDeleteSubmission
      },

       {
        path: 'carrierSubmission',
        loadChildren: () =>
          import('./carrier-submission/carrier-submission-module')
            .then(m => m.CarrierSubmissionModule)
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SubmissionRoutingModule { }
