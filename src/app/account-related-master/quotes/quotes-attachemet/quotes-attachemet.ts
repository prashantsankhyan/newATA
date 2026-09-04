import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddQuotesAttcement } from './add-quotes-attcement/add-quotes-attcement';

@Component({
  selector: 'app-quotes-attachemet',
  imports: [MaterialModule,CommonModule],
  templateUrl: './quotes-attachemet.html',
  styleUrl: './quotes-attachemet.scss',
})
export class QuotesAttachemet {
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
      AddQuotesAttcement,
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
