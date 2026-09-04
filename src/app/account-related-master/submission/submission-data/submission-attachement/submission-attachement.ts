import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddSubmissionAttachment } from './add-submission-attachment/add-submission-attachment';
import { MaterialModule } from '../../../../material.module';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-submission-attachement',
  imports: [MaterialModule,CommonModule],
  templateUrl: './submission-attachement.html',
  styleUrl: './submission-attachement.scss',
})
export class SubmissionAttachement {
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
      AddSubmissionAttachment,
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
