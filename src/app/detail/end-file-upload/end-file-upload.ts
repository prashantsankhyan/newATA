import { Component } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditEndFuleUpload } from './add-edit-end-fule-upload/add-edit-end-fule-upload';

@Component({
  selector: 'app-end-file-upload',
   imports: [MaterialModule,CommonModule],
  templateUrl: './end-file-upload.html',
  styleUrl: './end-file-upload.scss',
})
export class EndFileUpload {
constructor(
    private dialog: MatDialog,private router: Router
  ) {}

  


addSubmissionData(): void {
  // this.router.navigate([
  //   '/accountRelatedMaster/submission/submissionData'
  // ]);
}
   openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEditEndFuleUpload,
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
