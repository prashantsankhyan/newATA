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
  selector: 'app-add-edit-submission',
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-edit-submission.html',
  styleUrl: './add-edit-submission.scss'
})
export class AddEditSubmission {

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

    public dialogRef: MatDialogRef<AddEditSubmission>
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

    // Create form first
    this.makeForm();

    // Watch Submission Date
    this.watchSubmissionDate();

    // Load dropdowns
    this.getLineName();

    this.getListOfCarrier();

    // If editing
    this.update();

  }

// =====================================================
// USA EASTERN CURRENT DATE
// FORMAT: MM/DD/YYYY
// =====================================================



getUSAEasternDate(): string {

  const now = new Date();

  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(now);

  const year =
    parts.find(x => x.type === 'year')?.value || '';

  const month =
    parts.find(x => x.type === 'month')?.value || '';

  const day =
    parts.find(x => x.type === 'day')?.value || '';

  return `${month}/${day}/${year}`;
}


// =====================================================
// ADD DAYS
// INPUT : MM/DD/YYYY
// OUTPUT: MM/DD/YYYY
// =====================================================

addDays(
  dateString: string,
  days: number
): string {

  const [month, day, year] =
    dateString.split('/').map(Number);

  const date = new Date(
    year,
    month - 1,
    day,
    12,
    0,
    0
  );

  date.setDate(
    date.getDate() + days
  );

  const newMonth =
    String(date.getMonth() + 1).padStart(2, '0');

  const newDay =
    String(date.getDate()).padStart(2, '0');

  const newYear =
    date.getFullYear();

  return `${newMonth}/${newDay}/${newYear}`;
}


// =====================================================
// MANUAL DATE INPUT
// FORMAT: MM/DD/YYYY
// =====================================================

formatDateOnBlur(controlName: string): void {

  const control =
    this.addEditPolicyForm.get(controlName);

  if (!control) {
    return;
  }

  let value = String(control.value || '');

  // Remove /, -, spaces etc.
  const numbers = value.replace(/\D/g, '');

  if (!numbers) {
    return;
  }

  let month = '';
  let day = '';
  let year = '';

  // =====================================================
  // 6 DIGITS
  // Example: 952026 -> 09/05/2026
  // =====================================================

  if (numbers.length === 6) {

    month = numbers.substring(0, 1);
    day = numbers.substring(1, 2);
    year = numbers.substring(2, 6);

  }

  // =====================================================
  // 7 DIGITS
  // Example: 9212026 -> 09/21/2026
  // =====================================================

  else if (numbers.length === 7) {

    month = numbers.substring(0, 1);
    day = numbers.substring(1, 3);
    year = numbers.substring(3, 7);

  }

  // =====================================================
  // 8 DIGITS
  // Example: 09212026 -> 09/21/2026
  // =====================================================

  else if (numbers.length === 8) {

    month = numbers.substring(0, 2);
    day = numbers.substring(2, 4);
    year = numbers.substring(4, 8);

  }

  // =====================================================
  // ALREADY FORMATTED / OTHER LENGTH
  // =====================================================

  else {

    return;
  }

  // Convert single digit month/day to 2 digits
  month = month.padStart(2, '0');
  day = day.padStart(2, '0');

  // Validate month
  const monthNumber = Number(month);

  if (
    monthNumber < 1 ||
    monthNumber > 12
  ) {
    return;
  }

  // Validate day
  const dayNumber = Number(day);

  if (
    dayNumber < 1 ||
    dayNumber > 31
  ) {
    return;
  }

  // Validate year
  if (year.length !== 4) {
    return;
  }

  const formattedDate =
    `${month}/${day}/${year}`;

  control.setValue(formattedDate);
}

  // =====================================================
  // FORM
  // =====================================================

  makeForm(): void {

    // USA Eastern current date
    const submissionDate =
      this.getUSAEasternDate();

    // Automatically + 4 days
    const followUpDate =
      this.addDays(
        submissionDate,
        4
      );

    this.addEditPolicyForm =
      this.fb.group({

        submissionID: ['0'],

        accountID: [this.accountId],

        lineID: [''],

        submissionDate: [
          submissionDate
        ],

        followUpDate: [
          followUpDate
        ],

        coverageType: [''],

        carrierID: [''],

        underCarrier: [''],

        comment: [''],

        enteredBy: [
          this.LoginUserName
        ],

        enteredDate: [
          new Date()
        ],

        updatedBy: [''],

        updatedon: [null]

      });
  }


  // =====================================================
  // SUBMISSION DATE CHANGE
  // =====================================================


watchSubmissionDate(): void {
  this.addEditPolicyForm
    .get('submissionDate')
    ?.valueChanges
    .subscribe((date: string) => {
      if (!date) {
        return;
      }

      const followUpDate = this.addDays(date, 4);

      this.addEditPolicyForm.patchValue(
        {
          followUpDate: followUpDate
        },
        {
          emitEvent: false
        }
      );
    });
}



  // =====================================================
  // LINE API
  // =====================================================

  getLineName(): void {

    this.http
      .getAllData(
        ApiUrl.getAllLineName
      )
      .subscribe({

        next: (res: any) => {

          this.listOFLineName =
            res?.lineNames || [];

          this.cdr.detectChanges();
        },

        error: () => {

          this.listOFLineName = [];

        }

      });
  }


  // =====================================================
  // CARRIER API
  // =====================================================

  getListOfCarrier(): void {

    this.http
      .getAllData(
        ApiUrl.getAllCarrier
      )
      .subscribe({

        next: (res: any) => {

          if (
            res?.response === 1 &&
            Array.isArray(res.carrier)
          ) {

            this.listOfCarrier =
              res.carrier;

          }
          else {

            this.listOfCarrier = [];

          }

          this.cdr.detectChanges();
        },

        error: (err) => {

          console.error(
            'Carrier API Error:',
            err
          );

          this.listOfCarrier = [];

          this.cdr.detectChanges();
        }

      });
  }


  // =====================================================
  // SUB CARRIER API
  // =====================================================

  getListOfSuCarrierb(
    subCarrierId?: any
  ): void {

    const carrierId =
      this.addEditPolicyForm
        .get('carrierID')
        ?.value;

    console.log(
      'Selected Carrier ID:',
      carrierId
    );

    if (!carrierId) {

      this.listOfSubCarrier = [];

      this.addEditPolicyForm.patchValue(
        {
          underCarrier: null
        },
        {
          emitEvent: false
        }
      );

      return;
    }


    this.http
      .getAllDataId(
        ApiUrl.suCarrierByCarrier,
        carrierId
      )
      .subscribe({

        next: (res: any) => {

          console.log(
            'Sub Carrier Response:',
            res
          );

          this.listOfSubCarrier =
            res?.response === 1
              ? res.subCarrier || []
              : [];


          // Existing Under Carrier
          if (
            subCarrierId != null
          ) {

            this.addEditPolicyForm.patchValue(
              {
                underCarrier:
                  subCarrierId
              },
              {
                emitEvent: false
              }
            );

          }

          this.cdr.detectChanges();

        },

        error: (err) => {

          console.error(
            'Sub Carrier API Error:',
            err
          );

          this.listOfSubCarrier = [];

        }

      });
  }


  // =====================================================
  // CARRIER VALUE CHANGE
  // =====================================================

  watchCarrier(): void {

    this.addEditPolicyForm
      .get('CarrierID')
      ?.valueChanges
      .subscribe(
        (carrierId: any) => {

          console.log(
            'Carrier selected:',
            carrierId
          );

          if (!carrierId) {

            this.listOfSubCarrier = [];

            this.addEditPolicyForm.patchValue(
              {
                UnderCarrier: null
              },
              {
                emitEvent: false
              }
            );

            return;
          }

          this.getListOfSuCarrierb();

        }
      );
  }


  // =====================================================
  // UPDATE / EDIT
  // =====================================================
private formatDateForInput(value: string | null | undefined): string {
  if (!value) {
    return '';
  }

  // ISO date ko MM/DD/YYYY mein convert karein
  const datePart = value.split('T')[0];
  const parts = datePart.split('-');

  if (parts.length !== 3) {
    return '';
  }

  const [year, month, day] = parts;

  return `${month}/${day}/${year}`;
}

update(): void {
  this.SubmissionID = this.data?.SubmissionID;

  if (
    !this.SubmissionID ||
    this.SubmissionID === 0 ||
    this.SubmissionID === '0'
  ) {
    return;
  }

  this.http
    .getAllDataId(
      ApiUrl.updateSubmission,
      this.SubmissionID
    )
    .subscribe({
      next: (res: any) => {
        console.log('Submission API Response:', res);

        const submission =
          res?.submission?.[0] ??
          res?.Submission?.[0];

        if (!submission) {
          console.warn('Submission not found:', res);
          return;
        }

        const line =
          submission.lineDetail?.[0] ??
          submission.LineDetail?.[0] ??
          {};

        const carrier =
          submission.carrierDetail?.[0] ??
          submission.CarrierDetail?.[0] ??
          {};

        const underCarrier =
          submission.underCarrierDetail?.[0] ??
          submission.UnderCarrierDetail?.[0] ??
          {};

        this.addEditPolicyForm.patchValue({
          submissionID:
            submission.submissionID ??
            submission.SubmissionID ??
            this.SubmissionID,

          accountID:
            submission.accountID ??
            submission.AccountID ??
            null,

          lineID:
            line.id ?? line.ID ?? null,

         submissionDate: this.formatDateForInput(
  submission.submissionDate ?? submission.SubmissionDate
),

followUpDate: this.formatDateForInput(
  submission.followUpDate ?? submission.FollowUpDate
),

          coverageType:
            submission.coverageType ??
            submission.CoverageType ??
            '',

          carrierID:
            carrier.id ?? carrier.ID ?? null,

          underCarrier:
            underCarrier.id ?? underCarrier.ID ?? null,

          comment:
            submission.comment ?? '',

          enteredBy:
            submission.enteredBy ??
            submission.EnteredBy ??
            '',

          enteredDate:
            submission.enteredDate ??
            submission.EnteredDate ??
            null,

          updatedBy:
            submission.updatedBy ??
            submission.UpdatedBy ??
            '',

          updatedon:
            submission.updatedon ??
            submission.Updatedon ??
            null
        });

        this.selectedAccountId =
          submission.accountID ??
          submission.AccountID ??
          null;

        this.selectedAccountName =
          submission.accountName ??
          submission.AccountName ??
          '';

        if (carrier.id ?? carrier.ID) {
          this.getListOfSuCarrierb(
            underCarrier.id ?? underCarrier.ID ?? null
          );
        }

        this.cdr.detectChanges();
      },

      error: (err: any) => {
        console.error('Update API error:', err);
      }
    });
}



  // =====================================================
  // SUBMIT
  // =====================================================


  private toApiDate(value: any): string | null {
  if (!value) {
    return null;
  }

  // Already ISO format: 2026-09-21T00:00:00
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}/.test(value)) {
    return value;
  }

  // Convert MM/DD/YYYY to YYYY-MM-DD
  if (typeof value === 'string') {
    const parts = value.split('/');

    if (parts.length === 3) {
      const [month, day, year] = parts;

      if (
        month.length > 0 &&
        day.length > 0 &&
        year.length === 4 &&
        !isNaN(Number(month)) &&
        !isNaN(Number(day))
      ) {
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}T00:00:00`;
      }
    }
  }

  return null;
}

onSubmit(): void {
  if (this.addEditPolicyForm.invalid) {
    this.addEditPolicyForm.markAllAsTouched();
    return;
  }

  const obj = this.addEditPolicyForm.getRawValue();

  obj.submissionDate = this.toApiDate(obj.submissionDate);
  obj.followUpDate = this.toApiDate(obj.followUpDate);

  if (this.SubmissionID) {
    obj.submissionID = Number(this.SubmissionID);
  }

  console.log('Submission API Payload:', obj);

  this.http.addEditData(ApiUrl.NewSubmission, obj).subscribe({
    next: (data: any) => {
      const response = data?.Data ?? data;

      if (response?.response === 1 || response?.Response === 1) {
        this.alertMessage =
          response?.errorMessage ?? response?.ErrorMessage ?? 'Success';

        this.dialogRef.close(true);
      } else {
        this.alertMessage =
          response?.errorMessage ??
          response?.ErrorMessage ??
          'Something went wrong';
      }
    },
    error: (err: any) => {
      console.error('Submission API Error:', err);
      console.error('Validation Errors:', err?.error?.errors);

      this.alertMessage =
        err?.error?.title ?? 'Unable to save submission.';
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