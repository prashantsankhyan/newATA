import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditSubmission } from '../../submission/add-edit-submission/add-edit-submission';
import { AddEditQuoteData } from './add-edit-quote-data/add-edit-quote-data';

@Component({
  selector: 'app-quotes-data',
    imports: [CommonModule,MaterialModule],
  templateUrl: './quotes-data.html',
  styleUrl: './quotes-data.scss',
})
export class QuotesData {
constructor(
    private dialog: MatDialog,private router: Router
  ) {}

  


addSubmissionData(): void {
  this.router.navigate([
    '/accountRelatedMaster/Quotes/quotesAttachment'
  ]);
}
   openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEditQuoteData,
      {
        width: '700px',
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
