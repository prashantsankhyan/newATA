import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';

import { MaterialModule } from '../../material.module';
import { AddEditSubmission } from './add-edit-submission/add-edit-submission';




@Component({
  selector: 'app-submission',
  imports: [MaterialModule,RouterOutlet,RouterModule],
  templateUrl: './submission.html',
  styleUrl: './submission.scss',
})
export class Submission {
 constructor(
    private dialog: MatDialog,private router: Router
  ) {}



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
