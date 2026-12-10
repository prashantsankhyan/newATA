
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone, OnInit } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-add-edit-driver',
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-edit-driver.html',
  styleUrl: './add-edit-driver.scss',
})
export class AddEditDriver implements OnInit {

  showSpiner = false;
  submit = false;
  isLoading = false;

  accountId: any;
  userName: any;
  AccountName: any;

  alertMessage = '';

  detailsForm!: FormGroup;

  QuoteId: any;
  PolicyId: any;
  EndorsementId: any;
  DriverId: number = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,

    private fb: FormBuilder,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private snackBar: MatSnackBar,

    public dialogRef: MatDialogRef<AddEditDriver>
  ) {}

  ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');
    this.AccountName = localStorage.getItem('AccountName');
    this.userName = sessionStorage.getItem('UserName');

    this.PolicyId = localStorage.getItem('PolicyId');
   
    this.EndorsementId = localStorage.getItem('EndorsementId');
     
    this.QuoteId = localStorage.getItem('QuoteId');
    
    this.DriverId = Number(this.data?.driverId ?? 0);

    this.makeForm();

    // EDIT DRIVER
    if (this.DriverId > 0) {

      this.detailsForm.patchValue({
        DriverId: this.data.driverId,
        QuoteId: this.QuoteId,
        PolicyId: this.PolicyId,
        EndorsementId: this.EndorsementId,

        DriverName: this.data.driverName,
        DateOfBirth: this.formatDate(this.data.dateOfBirth),
        State: this.data.state,
        Experience: this.data.experience,
        Description: this.data.description,

        EnteredBy: this.data.enteredBy
      });

    }

    this.showSpiner = false;
  }

  // CREATE FORM
  makeForm(): void {

    this.detailsForm = this.fb.group({

      DriverId: [0],

      QuoteId: [this.QuoteId],
      PolicyId: [this.PolicyId],
      EndorsementId: [this.EndorsementId],

      DriverName: [''],
      DateOfBirth: [null],
      State: [''],
      Experience: [null],
      Description: [''],

      EnteredBy: [this.userName || '']

    });

  }

  // FORMAT DATE FOR HTML DATE INPUT
 formatDate(date: any): string {

  if (!date) return '';

  const d = new Date(date);

  if (isNaN(d.getTime())) return '';

  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();

  return `${month}/${day}/${year}`;
}
onDobTyping(event: Event): void {
  const input = event.target as HTMLInputElement;

  // Allow digits and slashes while typing
  input.value = input.value.replace(/[^\d/]/g, '').slice(0, 10);

  this.detailsForm.get('DateOfBirth')?.setValue(input.value, {
    emitEvent: false
  });
}

formatDobOnBlur(event: Event): void {
  const input = event.target as HTMLInputElement;
  const value = input.value.trim();

  let month = 0;
  let day = 0;
  let year = 0;

  if (value.includes('/')) {
    // MM/DD/YYYY
    const parts = value.split('/');

    if (parts.length !== 3) return;

    month = Number(parts[0]);
    day = Number(parts[1]);
    year = Number(parts[2]);

  } else {
    const digits = value.replace(/\D/g, '');

    if (digits.length === 7) {
      // MDDYYYY or MMDDYYY is ambiguous.
      // For 7172026: 07/17/2026
      month = Number(digits.substring(0, 1));
      day = Number(digits.substring(1, 3));
      year = Number(digits.substring(3, 7));

    } else if (digits.length === 8) {
      // MMDDYYYY
      month = Number(digits.substring(0, 2));
      day = Number(digits.substring(2, 4));
      year = Number(digits.substring(4, 8));

    } else {
      return;
    }
  }

  // Validate date
  const date = new Date(year, month - 1, day);

  if (
    !month || !day ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day ||
    year < 1900 ||
    year > 2100
  ) {
    this.snackBar.open('Please enter a valid date', 'Close', {
      duration: 3000
    });
    return;
  }

  // MM/DD/YYYY
  const formatted =
    `${String(month).padStart(2, '0')}/` +
    `${String(day).padStart(2, '0')}/` +
    `${year}`;

  input.value = formatted;

  this.detailsForm.get('DateOfBirth')?.setValue(formatted);
}


convertDobToApiDate(value: string): string | null {

  if (!value) return null;

  // MM/DD/YYYY
  const match = value.match(/^(\d{2})\/(\d{2})\/(\d{4})$/);

  if (!match) return null;

  const [, month, day, year] = match;

  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day)
  );

  if (
    date.getDate() !== Number(day) ||
    date.getMonth() !== Number(month) - 1 ||
    date.getFullYear() !== Number(year)
  ) {
    return null;
  }

  return `${year}-${month}-${day}`;
}
  // SAVE DRIVER
//  onSubmit(): void {

//   this.submit = true;

//   // Prevent saving if form is invalid
//   if (this.detailsForm.invalid) {
//     this.detailsForm.markAllAsTouched();
//     return;
//   }

//   // Prevent duplicate API calls
//   if (this.showSpiner) {
//     return;
//   }

//   this.showSpiner = true;

//   const formValue = this.detailsForm.getRawValue();

//   const payload = {
//     ...formValue,
//     DriverId: this.DriverId,
//     DateOfBirth: this.convertDobToApiDate(formValue.DateOfBirth)
//   };

//   this.http
//     .addEditData(
//       ApiUrl.AddNewDriver,
//       payload
//     )
//     .subscribe({

//       next: (res: any) => {

//         this.showSpiner = false;

//         const message =
//           res?.message ||
//           (this.isEditMode
//             ? 'Driver updated successfully'
//             : 'Driver added successfully');

//         this.snackBar.open(
//           message,
//           'Close',
//           { duration: 3000 }
//         );

//         this.dialogRef.close(true);

//       },

//       error: (err) => {

//         this.showSpiner = false;

//         this.snackBar.open(
//           err?.error?.message || 'Failed to save driver',
//           'Close',
//           { duration: 3000 }
//         );

//       }

//     });

// }

onSubmit(): void {

  this.submit = true;

  // Prevent saving if form is invalid
  if (this.detailsForm.invalid) {
    this.detailsForm.markAllAsTouched();
    return;
  }

  // Prevent duplicate API calls
  if (this.showSpiner) {
    return;
  }

  // Start saving
  this.showSpiner = true;

  const formValue = this.detailsForm.getRawValue();

  const payload = {
    ...formValue,
    DriverId: this.DriverId,
    DateOfBirth: this.convertDobToApiDate(formValue.DateOfBirth)
  };

  this.http
    .addEditData(
      ApiUrl.AddNewDriver,
      payload
    )
    .subscribe({

      next: (res: any) => {

        this.ngZone.run(() => {

          const message =
            res?.message ||
            (this.isEditMode
              ? 'Driver updated successfully'
              : 'Driver added successfully');

          this.snackBar.open(
            message,
            'Close',
            {
              duration: 3000
            }
          );

          // Close dialog directly
          this.dialogRef.close(true);

        });

      },

      error: (err: any) => {

        this.ngZone.run(() => {

          this.showSpiner = false;

          this.cdr.detectChanges();

          this.snackBar.open(
            err?.error?.message || 'Failed to save driver',
            'Close',
            {
              duration: 3000
            }
          );

        });

      }

    });

}

  // EDIT MODE
  get isEditMode(): boolean {
    return this.DriverId > 0;
  }

  get f() {
    return this.detailsForm.controls;
  }

}
