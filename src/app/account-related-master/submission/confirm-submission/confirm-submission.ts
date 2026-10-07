import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Inject
} from '@angular/core';

import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';

import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-confirm-submission',
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './confirm-submission.html',
  styleUrl: './confirm-submission.scss',
})
export class ConfirmSubmission {
  showSpiner = true;
  submit = false;
  isLoading = false;
  accountId:any;
  userName:any;
   AccountName:any;

  alertMessage = '';

  SubmissionID:any;

  addEditPolicyForm!: FormGroup;

  // ============================
  // LISTS
  // ============================

  listOFLineName: any[] = [];
  listOfCarrier: any[] = [];
  listOfSubCarrier: any[] = [];
  listOfBroker: any[] = [];

  // ============================
  // ACCOUNT
  // ============================

  selectedAccountId: any;
  selectedAccountName = '';

  searchText = '';

  filteredList: any[] = [];
  listOfSale: any[] = [];

  searchCtrl = new FormControl<string>('');

  // ============================
  // USER
  // ============================

  LoginUserName: any;

  // ============================
  // DATE
  // ============================

  setEffective = new Date();

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,

    private fb: FormBuilder,

    private http: AllApiService,

    private cdr: ChangeDetectorRef,

    public dialogRef: MatDialogRef<ConfirmSubmission>
  ) {}

  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {
     this.accountId =
      localStorage.getItem('AccountID');



    
    

    this.AccountName =
      localStorage.getItem('AccountName');

    this.LoginUserName =
      sessionStorage.getItem('UserName');

 

   

  }

private formatDateForApi(value: any): string | null {

  if (!value) {
    return null;
  }

  const date = new Date(value);

  if (isNaN(date.getTime())) {
    return value;
  }

  return (
    String(date.getMonth() + 1).padStart(2, '0') +
    '/' +
    String(date.getDate()).padStart(2, '0') +
    '/' +
    date.getFullYear()
  );
}






onSubmit(): void {

  const submissionId = Number(this.data?.SubmissionID);

  if (!submissionId) {
    this.alertMessage = 'Submission ID is required.';
    return;
  }

  this.isLoading = true;
  this.alertMessage = '';

  // Get existing complete submission
  this.http
    .getAllDataId(
      ApiUrl.updateSubmission,
      submissionId
    )
    .subscribe({

      next: (res: any) => {

        const submission = res?.Submission?.[0];

        if (!submission) {
          this.isLoading = false;
          this.alertMessage = 'Submission not found.';
          return;
        }

        const line = submission?.LineDetail?.[0];
        const carrier = submission?.CarrierDetail?.[0];
        const underCarrier =
          submission?.UnderCarrierDetail?.[0];

        // Complete submission object
      const obj = {
  SubmissionID: submission.SubmissionID,

  AccountID: submission.AccountID ?? null,

  LineID:
    line?.ID ??
    submission.LineID ??
    null,

  SubmissionDate:
    this.formatDateForApi(
      submission.SubmissionDate
    ),

  FollowUpDate:
    this.formatDateForApi(
      submission.FollowUpDate
    ),

  CoverageType:
    submission.CoverageType ?? '',

  CarrierID:
    carrier?.ID ??
    submission.CarrierID ??
    null,

  UnderCarrier:
    underCarrier?.ID ??
    submission.UnderCarrier ??
    null,

  comment:
    submission.comment ?? '',

  EnteredBy:
    submission.EnteredBy ?? null,

  EnteredDate:
    submission.EnteredDate ?? null,

  UpdatedBy:
    this.LoginUserName,

  Updatedon:
    new Date().toISOString()
};

        console.log('Confirm Submission:', obj);

        // Existing API
        this.http
          .addEditDataUpdateNew(
            ApiUrl.NewSubmission,
            obj 
          )
          .subscribe({

            next: (data: any) => {

              this.isLoading = false;

              const response =
                data?.Data || data;

              if (response?.Response === 1) {

                this.dialogRef.close({
                  success: true,
                  SubmissionID: submissionId
                });

              } else {

                this.alertMessage =
                  response?.ErrorMessage ||
                  'Something went wrong.';
              }
            },

            error: (err: any) => {

              this.isLoading = false;

              console.error(
                'Confirm update error:',
                err
              );

              this.alertMessage =
                'Server error occurred.';
            }
          });
      },

      error: (err: any) => {

        this.isLoading = false;

        console.error(
          'Get submission error:',
          err
        );

        this.alertMessage =
          'Unable to load submission.';
      }
    });
}








  // =====================================================
  // CLOSE
  // =====================================================

  closeModel(): void {

    this.dialogRef.close(
      true
    );

  }

}