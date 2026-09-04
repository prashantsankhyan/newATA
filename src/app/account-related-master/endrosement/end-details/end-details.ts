import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEndDetails } from './add-end-details/add-end-details';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-end-details',
  imports: [CommonModule],
  templateUrl: './end-details.html',
  styleUrl: './end-details.scss',
})
export class EndDetails {
 constructor(
    private dialog: MatDialog,private router: Router
  ) {}


  ngOnInit() {
localStorage.removeItem('endrosememt')
}

 details(data: any): void {
  

  const endrosememt = 'end';

  localStorage.setItem('end', endrosememt);

  this.router.navigate(['/detail']);
}
  openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEndDetails,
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
