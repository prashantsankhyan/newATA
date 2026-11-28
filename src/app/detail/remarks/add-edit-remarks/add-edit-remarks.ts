import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-add-edit-remarks',
    imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-edit-remarks.html',
  styleUrl: './add-edit-remarks.scss',
})
export class AddEditRemarks {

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
  RemarkId = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AddEditRemarks>
  ) {}

  // INITIALIZE

ngOnInit(): void {

  this.accountId = localStorage.getItem('AccountID');
  this.AccountName = localStorage.getItem('AccountName');
  this.userName = sessionStorage.getItem('UserName');

  this.PolicyId = localStorage.getItem('PolicyId');
  this.EndorsementId = localStorage.getItem('EndorsementId');
  this.QuoteId = localStorage.getItem('QuoteId');

  // GET REMARK ID
  this.RemarkId = Number(
    this.data?.remarkId ??
    this.data?.RemarkId ??
    0
  );

  // CREATE FORM
  this.makeForm();

  // EDIT REMARK
  if (this.RemarkId > 0) {

    this.detailsForm.patchValue({

      RemarkId: this.RemarkId,

      QuoteId:
        this.data?.quoteId ??
        this.data?.QuoteId ??
        this.QuoteId,

      PolicyId:
        this.data?.policyId ??
        this.data?.PolicyId ??
        this.PolicyId,

      EndorsementId:
        this.data?.endorsementId ??
        this.data?.EndorsementId ??
        this.EndorsementId,

      RemarksDetails:
        this.data?.remarksDetails ??
        this.data?.RemarksDetails ??
        '',

      EnteredBy:
        this.data?.enteredBy ??
        this.data?.EnteredBy ??
        this.userName

    });

  }

  console.log('Remark ID:', this.RemarkId);
  console.log('Remark Form:', this.detailsForm.value);

}


  // CREATE FORM
  makeForm(): void {

    this.detailsForm = this.fb.group({

      RemarkId: [this.RemarkId],

      QuoteId: [this.QuoteId],
      PolicyId: [this.PolicyId],
      EndorsementId: [this.EndorsementId],

      RemarksDetails: [''],
     
      EnteredBy: [this.userName || '']

    });

  }

  // SAVE VEHICLE
  onSubmit(): void {

    this.submit = true;

    if (this.detailsForm.invalid) {

      this.detailsForm.markAllAsTouched();
      return;

    }

    this.showSpiner = true;

    const payload = {

      ...this.detailsForm.getRawValue(),

      RemarkId: Number(this.RemarkId || 0)

    };

    console.log('Vehicle Save Payload:', payload);

    this.http.addEditData(
      ApiUrl.AddNewRemarkDetail,
      payload
    ).subscribe({

      next: (res: any) => {

        this.ngZone.run(() => {

          console.log('Vehicle Save Response:', res);

          this.showSpiner = false;

          // Check API failure
          if (
            res?.success === false ||
            res?.response === 0
          ) {

            this.snackBar.open(
              res?.message ||
              res?.errorMessage ||
              'Vehicle save failed',
              'Close',
              { duration: 3000 }
            );

            this.cdr.detectChanges();
            return;

          }

          this.snackBar.open(
            res?.message ||
            (this.isEditMode
              ? 'Remarks updated successfully'
              : 'Remarks added successfully'),
            'Close',
            { duration: 3000 }
          );

          // CLOSE DIALOG AND REFRESH PARENT
          this.dialogRef.close({
            success: true,
            RemarkId: this.RemarkId,
            action: this.isEditMode ? 'update' : 'add'
          });

          this.cdr.detectChanges();

        });

      },

      error: (err: any) => {

        this.ngZone.run(() => {

          this.showSpiner = false;

          console.error('Remarks Save Error:', err);

          this.snackBar.open(
            err?.error?.message ||
            err?.error?.errorMessage ||
            'Failed to save Remarks',
            'Close',
            { duration: 3000 }
          );

          this.cdr.detectChanges();

        });

      }

    });

  }
  onCancel(): void {
  this.dialogRef.close(false);
}

  // EDIT MODE
  get isEditMode(): boolean {

    return this.RemarkId > 0;

  }

  get f() {

    return this.detailsForm.controls;

  }
}
