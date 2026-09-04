import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-account-base-view-data',
  imports: [],
  templateUrl: './account-base-view-data.html',
  styleUrl: './account-base-view-data.scss',
})
export class AccountBaseViewData {

constructor(
    private dialogRef: MatDialogRef<AccountBaseViewData>,

    @Inject(MAT_DIALOG_DATA)
    public data: any
  ) {}

   close(): void {
    this.dialogRef.close();
  }
}
