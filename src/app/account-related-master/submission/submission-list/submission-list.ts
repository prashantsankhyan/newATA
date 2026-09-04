import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditSubmission } from '../add-edit-submission/add-edit-submission';

@Component({
  selector: 'app-submission-list',
  imports: [CommonModule,MaterialModule],
  templateUrl: './submission-list.html',
  styleUrl: './submission-list.scss',
})
export class SubmissionList {
constructor(
    private dialog: MatDialog,private router: Router
  ) {}

  


addSubmissionData(): void {
  this.router.navigate([
    '/accountRelatedMaster/submission/submissionData'
  ]);
}
   openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEditSubmission,
      {
        width: '650px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        
        // disableClose: true
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        // this.getAccounts();
      }

    });
  }
 
}
