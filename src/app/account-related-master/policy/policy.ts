import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditPolicy } from './add-edit-policy/add-edit-policy';


@Component({
  selector: 'app-policy',
  imports: [],
  templateUrl: './policy.html',
  styleUrl: './policy.scss',
})
export class Policy {
 constructor(
    private dialog: MatDialog,private router: Router
  ) {}

  ngOnInit() {
localStorage.removeItem('endrosememt')
}
 details(data: any): void {

  const policy = 'policy';

  localStorage.setItem('policy', policy);

  this.router.navigate(['/detail']);
}
  openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEditPolicy,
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
