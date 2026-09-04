import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';


@Component({
  selector: 'app-endrosement',
  imports: [],
  templateUrl: './endrosement.html',
  styleUrl: './endrosement.scss',
})
export class Endrosement {
 constructor(
    private dialog: MatDialog,private router: Router
  ) {}


   endDetails(): void {
    this.router.navigate([
      '/accountRelatedMaster/endrosement/endDetails'
    ]);
  }


}
