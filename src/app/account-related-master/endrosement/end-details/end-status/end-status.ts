
import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Inject,
  OnInit
} from '@angular/core';

import { MaterialModule } from '../../../../material.module';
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

import { AllApiService } from '../../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-end-status',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './end-status.html',
  styleUrl: './end-status.scss',
})
export class EndStatus implements OnInit {

  updateForm!: FormGroup;

  submit = false;
  endorsementID: any;

  loading = false;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private snackBar: MatSnackBar,
    private cdr: ChangeDetectorRef,
    public dialogRef: MatDialogRef<EndStatus>
  ) {}

  ngOnInit(): void {

    this.endorsementID =
      this.data?.endorsementID ??
      this.data?.item?.endorsementID;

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

    if (!this.endorsementID) {

      this.snackBar.open(
        'Endorsement ID not found.',
        'Close',
        { duration: 3000 }
      );

      return;
    }

    const newStatus = this.updateForm.get('Status')?.value;

    this.loading = true;
    this.cdr.detectChanges();

    const url =
      `${ApiUrl.endStatus}/${this.endorsementID}/${encodeURIComponent(newStatus)}`;

    console.log('Endorsement ID:', this.endorsementID);
    console.log('Selected Status:', newStatus);
    console.log('API URL:', url);

    this.http.addEditDataATA(url, {}).subscribe({

      next: (res: any) => {

        console.log('Update Status API Response:', res);

        this.loading = false;
        this.cdr.markForCheck();

        if (
          res?.response === 1 ||
          res?.Response === 1 ||
          res?.success === true
        ) {

          this.snackBar.open(
            'Endorsement status changed successfully.',
            'Close',
            { duration: 2000 }
          );

          this.dialogRef.close({
            success: true,
            endorsementID: this.endorsementID,
            status: newStatus
          });

        } else {

          this.snackBar.open(
            res?.errorMessage ??
            res?.ErrorMessage ??
            res?.message ??
            'Unable to change endorsement status.',
            'Close',
            { duration: 3000 }
          );

        }

      },

      error: (err: any) => {

        console.error('Change Endorsement Status Error:', err);

        this.loading = false;
        this.cdr.markForCheck();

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
