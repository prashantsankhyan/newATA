import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { CommonModule } from '@angular/common';
import { AddEditVehicleFile } from './add-edit-vehicle-file/add-edit-vehicle-file';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-vehicle-file',
   imports: [MaterialModule,CommonModule],
  templateUrl: './vehicle-file.html',
  styleUrl: './vehicle-file.scss',
})
export class VehicleFile {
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
      AddEditVehicleFile,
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
