import { CommonModule } from '@angular/common';
import {ChangeDetectorRef, Component, Inject } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';
export interface IAccount {
  AccountID: number;

  lookUpCode: any;
  AccountName: string;
  DBA: string;
  AccountType: string;

  CA: string;
  MC: string;
  RefferedBy: string;

  TypeofBusiness: string;
  BusinessNumber: string;

  EmailAddress: string;
  YearInBusiness: any;
  TypeofOperation: string;

  MailingAddress: string;
  City: string;
  State: string;
  Zip: string;

  GaragingAddress: string;
  GaragingCity: string;
  GaragingState: string;
  GaragingZip: string;

  EffectiveDate: string;

  RadiusType: string;
  Radis: any;

  NoOfUnit: any;
  NoOfDriver: any;

  PolicyType: string;
  TaxID: string;
  ClientContact: string;

  EnteredBy: string;
  UpdatedBy: string;

  EnteredDateTime: any;
  UpdatedDateTime: any;

  IsDeleted: boolean;

  DeletedBy: string;
  DeletedTimeStamp: any;
}
@Component({
  selector: 'app-add-edit-account-master',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterModule
  ],
  templateUrl: './add-edit-account-master.html',
  styleUrl: './add-edit-account-master.scss'
})
export class AddEditAccountMaster {

  accountForm!: FormGroup;

  isLoading = false;
  userName: any;
  submit = false;

  listOfAgent: any[] = [];
  listOfDataById: any[] = [];

  alertMessage = '';

  AccountID: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private api: AllApiService,
   
     private snackBar: MatSnackBar,
     private cdr: ChangeDetectorRef,
    private dialogRef: MatDialogRef<AddEditAccountMaster>
  ) {}

  // =========================================================
  // INIT
  // =========================================================

  ngOnInit(): void {

    this.AccountID = this.data?.AccountID || 0;

    this.userName = sessionStorage.getItem('UserName') || '';

    // Create form ONLY ONCE
    this.createForm();

    // Load agent first
    this.getListOfAgent();
  }

  // =========================================================
  // FORM
  // =========================================================

  createForm(): void {

    // USA date
    const usaDate = new Date(
      new Date().toLocaleString('en-US', {
        timeZone: 'America/New_York'
      })
    );

    // Default effective date = 10 days from today
    usaDate.setDate(usaDate.getDate() + 10);

    this.accountForm = this.fb.group({

      // =====================================================
      // BASIC ACCOUNT
      // =====================================================

      accountID: [0],

      lookUpCode: [''],

      accountName: ['', Validators.required],

      dba: [''],

      accountType: [''],

      ca: [''],

      mc: [''],

      refferedBy: [''],

      typeofBusiness: [''],

      businessNumber: [''],

      // =====================================================
      // CONTACT
      // =====================================================

      emailAddress: [''],

      clientContact: [''],

      // =====================================================
      // BUSINESS
      // =====================================================

      yearInBusiness: [''],

      typeofOperation: [''],

      

      // =====================================================
      // MAILING ADDRESS
      // =====================================================

      mailingAddress: [''],

      city: [''],

      state: [''],

      zip: [''],

      // =====================================================
      // GARAGING ADDRESS
      // =====================================================

      garagingAddress: [''],

      garagingCity: [''],

      garagingState: [''],

      garagingZip: [''],

      // =====================================================
      // POLICY
      // =====================================================

      effectiveDate: [
        this.formatToDisplayDate(usaDate),
        Validators.required
      ],

      radiusType: [''],

      radis: [''],

      noOfUnit: [''],

      noOfDriver: [''],

      policyType: [''],

      taxID: [''],

      // =====================================================
      // AUDIT
      // =====================================================

      enteredBy: [this.userName],

      updatedBy: [''],

      enteredDateTime: [''],

      updatedDateTime: [''],

      isDeleted: [false],

      deletedBy: [''],

      deletedTimeStamp: [null]
    });
  }

  // =========================================================
  // AGENT LIST
  // =========================================================

  getListOfAgent(): void {
  this.api.getAllData(ApiUrl.getAllAgent).subscribe({
    next: (res: any) => {
      this.listOfAgent =
        Number(res?.response) === 1 && Array.isArray(res?.agent)
          ? res.agent
          : [];

      // Update Angular view after the agent list changes
      this.cdr.detectChanges();

      // Load account data for edit
      if (Number(this.AccountID) > 0) {
        this.getDataByAccountId();
      }
    },

    error: (err: any) => {
      console.error('Agent API Error:', err);
      this.listOfAgent = [];

      this.cdr.detectChanges();

      if (Number(this.AccountID) > 0) {
        this.getDataByAccountId();
      }
    }
  });
}

  // =========================================================
  // GET ACCOUNT BY ID
  // =========================================================


getDataByAccountId(): void {
  if (
    !this.AccountID ||
    this.AccountID === 'undefined' ||
    this.AccountID === 'null'
  ) {
    console.log('AccountID is missing');
    return;
  }

  this.api
    .getAllDataId(
      ApiUrl.getAllNewAccoungById,
      this.AccountID
    )
    .subscribe({
      next: (res: any) => {
        console.log('Get Account By ID Response:', res);

        const accounts = Array.isArray(res?.newAccount)
          ? res.newAccount
          : [];

        if (Number(res?.response) !== 1 || accounts.length === 0) {
          console.log(
            'No account data found for AccountID:',
            this.AccountID
          );
          return;
        }

        const data = accounts[0];

        this.listOfDataById = accounts;

        // Agent dropdown mein ID string/number mismatch se bachne ke liye
        const referredBy = data.refferedBy == null
          ? ''
          : String(data.refferedBy);

        this.accountForm.patchValue({
          accountID: data.accountID ?? 0,
          lookUpCode: data.lookUpCode ?? '',
          accountName: data.accountName ?? '',
          dba: data.dba ?? '',
          accountType: data.accountType ?? '',
          ca: data.ca ?? '',
          mc: data.mc ?? '',
          refferedBy: referredBy,

          typeofBusiness: data.typeofBusiness ?? '',
          businessNumber: data.businessNumber ?? '',
          emailAddress: data.emailAddress ?? '',
          yearInBusiness: data.yearInBusiness ?? '',
          typeofOperation: data.typeofOperation ?? '',

          mailingAddress: data.mailingAddress ?? '',
          city: data.city ?? '',
          state: data.state ?? '',
          zip: data.zip ?? '',

          garagingAddress: data.garagingAddress ?? '',
          garagingCity: data.garagingCity ?? '',
          garagingState: data.garagingState ?? '',
          garagingZip: data.garagingZip ?? '',

          effectiveDate: data.effectiveDate
            ? this.formatToDisplayDate(data.effectiveDate)
            : '',

          radiusType: data.radiusType ?? '',
          radis: data.radis ?? '',
          noOfUnit: data.noOfUnit ?? '',
          noOfDriver: data.noOfDriver ?? '',
          policyType: data.policyType ?? '',
          taxID: data.taxID ?? '',
          clientContact: data.clientContact ?? '',

          enteredBy: data.enteredBy ?? this.userName ?? '',
          updatedBy: data.updatedBy ?? '',
          enteredDateTime: data.enteredDateTime ?? '',
          updatedDateTime: data.updatedDateTime ?? '',

          isDeleted: data.isDeleted ?? false,
          deletedBy: data.deletedBy ?? '',
          deletedTimeStamp: data.deletedTimeStamp ?? ''
        });

        console.log(
          'Patched Form Values:',
          this.accountForm.getRawValue()
        );
      },

      error: (err: any) => {
        console.error('Get Account By ID API Error:', err);
      }
    });
}


  // =========================================================
  // DOT AUTO LOAD
  // =========================================================

loadDOTData(): void {
  const lookUpCode = String(
    this.accountForm.get('lookUpCode')?.value ?? ''
  ).trim();

  if (!lookUpCode) {
    return;
  }

  console.log('Calling Lookup API:', lookUpCode);

  this.api
    .getAllDataId(ApiUrl.getDataByDot, lookUpCode)
    .subscribe({
      next: (res: any) => {
        console.log('Lookup API Response:', res);

        let d: any;

        try {
          d = typeof res === 'string' ? JSON.parse(res) : res;
        } catch (error) {
          console.error('Invalid DOT API JSON:', error);
          return;
        }

        if (!d) {
          return;
        }

        this.accountForm.patchValue({
          accountName: d.LegalName ?? '',
          dba: d.DbaName ?? '',

          mc: String(d.DocketNo1 ?? '').replace(/^MC/i, ''),
          businessNumber: d.Phone ?? '',

          emailAddress: d.EmailAddress ?? '',

          mailingAddress: d.MailAddress ?? '',
          city: d.MailCity ?? '',
          state: d.MailState ?? '',
          zip: d.MailZip ?? '',

          garagingAddress: d.PhyAddress ?? '',
          garagingCity: d.PhyCity ?? '',
          garagingState: d.PhyState ?? '',
          garagingZip: d.PhyZip ?? '',

          clientContact: [
            d.CountyName,
            d.CompanyRep1,
            d.CompanyRep2
          ]
            .filter((value: any) =>
              value != null && String(value).trim() !== ''
            )
            .join('\n')
        });

        console.log(
          'DOT Data Patched:',
          this.accountForm.getRawValue()
        );
      },

      error: (err: any) => {
        console.error('Lookup API Error:', err);

        this.snackBar.open(
          'Unable to load DOT details.',
          'Close',
          { duration: 3000 }
        );
      }
    });
}

  // =========================================================
  // DATE DISPLAY
  // MM-DD-YYYY
  // =========================================================

  formatToDisplayDate(date: any): string {

    if (!date) {
      return '';
    }

    const d = new Date(date);

    if (isNaN(d.getTime())) {
      return '';
    }

    const mm =
      ('0' + (d.getMonth() + 1)).slice(-2);

    const dd =
      ('0' + d.getDate()).slice(-2);

    const yyyy =
      d.getFullYear();

    return `${mm}-${dd}-${yyyy}`;
  }

  // =========================================================
  // DATE API
  // YYYY-MM-DD
  // =========================================================

  convertToApiDate(date: string): string {

    if (!date) {
      return '';
    }

    const parts = date.split('-');

    if (parts.length !== 3) {
      return '';
    }

    const [mm, dd, yyyy] = parts;

    return `${yyyy}-${mm}-${dd}`;
  }

  // =========================================================
  // SUBMIT
  // =========================================================

normalizeDateTime(value: any): string | null {
if (value == null || String(value).trim() === '') {
return null;
}

const date = new Date(value);

if (isNaN(date.getTime())) {
return null;
}

return date.toISOString();
}
onSubmit(): void {
  if (this.isLoading) {
    return;
  }

  this.submit = true;

  if (this.accountForm.invalid) {
    this.accountForm.markAllAsTouched();

    this.snackBar.open(
      'Please fill all required fields.',
      'Close',
      {
        duration: 3000,
        horizontalPosition: 'center',
        verticalPosition: 'top'
      }
    );

    return;
  }


const formValue = this.accountForm.getRawValue();

const accountId = Number(formValue.accountID) || 0;
const isUpdate = accountId > 0;

const payload = {
  ...formValue,

  accountID: accountId,

  effectiveDate: formValue.effectiveDate
    ? this.convertToApiDate(formValue.effectiveDate)
    : null,

  enteredDateTime: this.normalizeDateTime(formValue.enteredDateTime),
  updatedDateTime: this.normalizeDateTime(formValue.updatedDateTime),
  deletedTimeStamp: this.normalizeDateTime(formValue.deletedTimeStamp)
};

console.log('FINAL ACCOUNT PAYLOAD:', payload);

this.isLoading = true;

this.api
  .addEditDataDetail(ApiUrl.addEditNewAccount, payload)
  .subscribe({
    next: (res: any) => {
      console.log('SAVE ACCOUNT RESPONSE:', res);

      const response =
        res?.response ??
        res?.data?.response ??
        res?.Response ??
        res?.Data?.Response;

      if (Number(response) === 1) {
        this.snackBar.open(
          isUpdate ? 'Account updated successfully.' : 'Account saved successfully.',
          'Close',
          { duration: 3000 }
        );

        this.dialogRef.close(true);
        return;
      }

      this.isLoading = false;

      this.snackBar.open(
        res?.errorMessage ??
        res?.data?.errorMessage ??
        res?.ErrorMessage ??
        res?.Data?.ErrorMessage ??
        'Failed to save account.',
        'Close',
        { duration: 3000 }
      );
    },

    error: (err: any) => {
      console.error('Save Account API Error:', err);
      console.error('Validation Errors:', err?.error?.errors);

      this.isLoading = false;

      this.snackBar.open(
        err?.error?.title ?? 'Failed to save account.',
        'Close',
        { duration: 4000 }
      );
    }
  });

  this.api
    .addEditDataDetail(
      ApiUrl.addEditNewAccount,
      payload
    )
    .subscribe({
      next: (res: any) => {
        console.log('SAVE ACCOUNT RESPONSE:', res);

        const response =
          res?.response ??
          res?.data?.response ??
          res?.Response ??
          res?.Data?.Response;

        if (Number(response) === 1) {
          this.snackBar.open(
            isUpdate
              ? 'Account updated successfully.'
              : 'Account saved successfully.',
            'Close',
            {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
              panelClass: ['success-snackbar']
            }
          );

          this.dialogRef.close(true);
          return;
        }

        this.isLoading = false;

        this.snackBar.open(
          res?.errorMessage ??
          res?.data?.errorMessage ??
          res?.ErrorMessage ??
          res?.Data?.ErrorMessage ??
          'Failed to save account.',
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['error-snackbar']
          }
        );
      },

      error: (err: any) => {
        console.error('Save Account API Error:', err);

        this.isLoading = false;

        this.snackBar.open(
          err?.error?.message ??
          err?.error?.errorMessage ??
          err?.error?.title ??
          'Failed to save account.',
          'Close',
          {
            duration: 3000,
            horizontalPosition: 'center',
            verticalPosition: 'top',
            panelClass: ['error-snackbar']
          }
        );
      }
    });
}


  // =========================================================
  // CLOSE
  // =========================================================

  closeModel(): void {
    this.dialogRef.close(false);
  }

  // =========================================================
  // FORM CONTROLS
  // =========================================================

  get f() {
    return this.accountForm.controls;
  }
}