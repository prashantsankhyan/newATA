import { Component } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddAccountAttachment } from './add-account-attachment/add-account-attachment';

@Component({
  selector: 'app-account-attachment',
  imports: [MaterialModule,CommonModule],
  templateUrl: './account-attachment.html',
  styleUrl: './account-attachment.scss',
})
export class AccountAttachment {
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
      AddAccountAttachment,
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
