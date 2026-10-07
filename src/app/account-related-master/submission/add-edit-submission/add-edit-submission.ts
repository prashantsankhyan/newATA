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

        SubmissionID: ['0'],

        AccountID: [this.accountId],

        LineID: [''],

        SubmissionDate: [
          submissionDate
        ],

        FollowUpDate: [
          followUpDate
        ],

        CoverageType: [''],

        CarrierID: [''],

        UnderCarrier: [''],

        comment: [''],

        EnteredBy: [
          this.LoginUserName
        ],

        EnteredDate: [
          new Date()
        ],

        UpdatedBy: [''],

        Updatedon: [null]

      });
  }


  // =====================================================
  // SUBMISSION DATE CHANGE
  // =====================================================

  watchSubmissionDate(): void {

    this.addEditPolicyForm
      .get('SubmissionDate')
      ?.valueChanges
      .subscribe((date: string) => {

        if (!date) {
          return;
        }

        const followUpDate =
          this.addDays(
            date,
            4
          );

        this.addEditPolicyForm.patchValue(
          {
            FollowUpDate:
              followUpDate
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
            res?.LineNames || [];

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
            res?.Response === 1 &&
            Array.isArray(res.Carrier)
          ) {

            this.listOfCarrier =
              res.Carrier;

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
        .get('CarrierID')
        ?.value;

    console.log(
      'Selected Carrier ID:',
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
            res?.Response === 1
              ? res.SubCarrier || []
              : [];


          // Existing Under Carrier
          if (
            subCarrierId != null
          ) {

            this.addEditPolicyForm.patchValue(
              {
                UnderCarrier:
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

  update(): void {

  this.SubmissionID = this.data?.SubmissionID;

  // ADD mode
  if (
    !this.SubmissionID ||
    this.SubmissionID === 0 ||
    this.SubmissionID === '0'
  ) {
    this.watchCarrier();
    return;
  }

  // EDIT mode
  this.http
    .getAllDataId(
      ApiUrl.updateSubmission,
      this.SubmissionID
    )
    .subscribe({

      next: (res: any) => {

        console.log('Submission API Response:', res);

        const submission = res?.Submission?.[0];

        if (!submission) {
          console.warn('Submission not found');
          return;
        }

        // Get Line
        const line = submission?.LineDetail?.[0];

        // Get Carrier
        const carrier = submission?.CarrierDetail?.[0];

        // Get Under Carrier
        const underCarrier =
          submission?.UnderCarrierDetail?.[0];


        this.addEditPolicyForm.patchValue({

          AccountID:
            submission.AccountID ?? null,

          LineID:
            line?.ID ?? null,

          CarrierID:
            carrier?.ID ?? null,

          UnderCarrier:
            underCarrier?.ID ?? null,

          CoverageType:
            submission.CoverageType ?? '',

          comment:
            submission.comment ?? ''

        });


        // Account
        this.selectedAccountId =
          submission.AccountID;

        // If AccountName is returned in future
        this.selectedAccountName =
          submission.AccountName ?? '';


        // Load Under Carrier
        if (underCarrier?.ID) {

          this.getListOfSuCarrierb(
            underCarrier.ID
          );

        }

      },

      error: (err) => {

        console.error(
          'Update API error:',
          err
        );

      }

    });

  this.watchCarrier();
}


  // =====================================================
  // SUBMIT
  // =====================================================

  onSubmit(): void {

    this.submit = true;

    if (
      this.addEditPolicyForm.invalid
    ) {

      this.addEditPolicyForm
        .markAllAsTouched();

      return;
    }


    const obj =
      this.addEditPolicyForm
        .getRawValue();


    if (this.SubmissionID) {

      obj['SubmissionID'] =
        this.SubmissionID;

    }


    console.log(
      'Submission Object:',
      obj
    );


    this.isLoading = true;


    this.http
      .addEditData(
        ApiUrl.NewSubmission,
        obj
      )
      .subscribe({

        next: (data: any) => {

          this.isLoading = false;

          const response =
            data?.Data;

          if (
            response?.Response === 1
          ) {

            this.alertMessage =
              response.ErrorMessage;

            this.dialogRef.close(
              true
            );

          }
          else {

            this.alertMessage =
              response?.ErrorMessage ||
              'Something went wrong';

          }

        },

        error: (err) => {

          this.isLoading = false;

          console.error(
            err
          );

          this.alertMessage =
            'Server error occurred';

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