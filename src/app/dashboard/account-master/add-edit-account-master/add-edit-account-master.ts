import { Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-add-edit-account-master',
  imports: [ CommonModule,
  ReactiveFormsModule,MaterialModule],
  templateUrl: './add-edit-account-master.html',
  styleUrl: './add-edit-account-master.scss',
})
export class AddEditAccountMaster {
constructor(
  private dialogRef: MatDialogRef<AddEditAccountMaster>
) {}

closeDialog(): void {
  this.dialogRef.close();
}
}
