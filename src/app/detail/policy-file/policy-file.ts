import { Component } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditPolicyFile } from './add-edit-policy-file/add-edit-policy-file';
@Component({
  selector: 'app-policy-file',
 imports: [MaterialModule,CommonModule],
  templateUrl: './policy-file.html',
  styleUrl: './policy-file.scss',
})
export class PolicyFile {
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
      AddEditPolicyFile,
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
