
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { MaterialModule } from '../../../material.module';
import { AllApiService } from '../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-policy-status',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './policy-status.html',
  styleUrl: './policy-status.scss',
})
export class PolicyStatus {

  updateForm!: FormGroup;

  submit = false;
  policyID: any;

  loading = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<PolicyStatus>
  ) {}

  ngOnInit(): void {

    this.policyID =
      this.data?.policyID ??
      this.data?.PolicyID;

    this.updateForm = this.fb.group({
      Status: [
        this.data?.status ?? '',
        Validators.required
      ]
    });

  }

  get f() {
    return this.updateForm.controls;
  }

  onSubmit(): void {

    this.submit = true;

    if (this.updateForm.invalid) {

      this.updateForm.markAllAsTouched();
      return;

    }

    if (this.loading) {
      return;
    }

    if (!this.policyID) {

      this.snackBar.open(
        'Policy ID not found.',
        'Close',
        { duration: 3000 }
      );

      return;
    }

    const newStatus = this.updateForm.get('Status')?.value;

    this.loading = true;

    const url =
      `${ApiUrl.updateStatus}/${this.policyID}/${encodeURIComponent(newStatus)}`;

    console.log('Policy ID:', this.policyID);
    console.log('Selected Status:', newStatus);
    console.log('API URL:', url);

    this.http.addEditDataATA(url, {}).subscribe({

      next: (res: any) => {

        this.loading = false;

        console.log('Update Status API Response:', res);

        if (
          res?.response === 1 ||
          res?.Response === 1 ||
          res?.success === true
        ) {

          this.snackBar.open(
            'Policy status changed successfully.',
            'Close',
            { duration: 2000 }
          );

          // Return updated status to parent component
          this.dialogRef.close({
            success: true,
            policyID: this.policyID,
            status: newStatus
          });

        } else {

          this.snackBar.open(
            res?.errorMessage ??
            res?.ErrorMessage ??
            res?.message ??
            'Unable to change policy status.',
            'Close',
            { duration: 3000 }
          );

        }

      },

      error: (err: any) => {

        this.loading = false;

        console.error('Change Policy Status Error:', err);

        this.snackBar.open(
          err?.error?.errorMessage ??
          err?.error?.message ??
          'Server error occurred.',
          'Close',
          { duration: 3000 }
        );

      }

    });

  }

  closeModel(): void {

    if (this.loading) {
      return;
    }

    this.dialogRef.close(false);

  }

}
