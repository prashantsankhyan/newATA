import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditVehicle } from './add-edit-vehicle/add-edit-vehicle';

@Component({
  selector: 'app-vehicle',
  imports: [],
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.scss',
})
export class Vehicle {
  constructor(
    private dialog: MatDialog,private router: Router
  ) {}

  openAddAccountDialog(): void {
  
      const dialogRef = this.dialog.open(
        AddEditVehicle,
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
