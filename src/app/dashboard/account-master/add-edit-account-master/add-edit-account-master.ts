import { CommonModule } from '@angular/common';
import {Component, Inject } from '@angular/core';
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

  LookUpCode: string;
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

      AccountID: [0],

      LookUpCode: [''],

      AccountName: ['', Validators.required],

      DBA: [''],

      AccountType: [''],

      CA: [''],

      MC: [''],

      RefferedBy: [''],

      TypeofBusiness: [''],

      BusinessNumber: [''],

      // =====================================================
      // CONTACT
      // =====================================================

      EmailAddress: [''],

      ClientContact: [''],

      // =====================================================
      // BUSINESS
      // =====================================================

      YearInBusiness: [''],

      TypeofOperation: [''],

      

      // =====================================================
      // MAILING ADDRESS
      // =====================================================

      MailingAddress: [''],

      City: [''],

      State: [''],

      Zip: [''],

      // =====================================================
      // GARAGING ADDRESS
      // =====================================================

      GaragingAddress: [''],

      GaragingCity: [''],

      GaragingState: [''],

      GaragingZip: [''],

      // =====================================================
      // POLICY
      // =====================================================

      EffectiveDate: [
        this.formatToDisplayDate(usaDate),
        Validators.required
      ],

      RadiusType: [''],

      Radis: [''],

      NoOfUnit: [''],

      NoOfDriver: [''],

      PolicyType: [''],

      TaxID: [''],

      // =====================================================
      // AUDIT
      // =====================================================

      EnteredBy: [this.userName],

      UpdatedBy: [''],

      EnteredDateTime: [''],

      UpdatedDateTime: [''],

      IsDeleted: [false],

      DeletedBy: [''],

      DeletedTimeStamp: ['']
    });
  }

  // =========================================================
  // AGENT LIST
  // =========================================================

  getListOfAgent(): void {

    this.api.getAllData(ApiUrl.getAllAgent).subscribe({

      next: (res: any) => {

        this.listOfAgent =
          res?.Response === 1
            ? res.Agent || []
            : [];

        // After agent list is loaded,
        // load account data for edit
        if (this.AccountID) {
          this.getDataByAccountId();
        }

      
      },

      error: (err) => {

        console.error('Agent API Error:', err);

        this.listOfAgent = [];

        // Still load account if editing
        if (this.AccountID) {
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

        // =================================================
        // CHECK API RESPONSE
        // =================================================

        if (
          res?.Response === 1 &&
          res?.NewAccount?.length > 0
        ) {

          const data = res.NewAccount[0];

          // Store complete response
          this.listOfDataById = res.NewAccount;

          console.log('Account Data:', data);

          // =================================================
          // PATCH ACCOUNT DATA
          // =================================================

          this.accountForm.patchValue({

            AccountID:
              data.AccountID ?? 0,

            LookUpCode:
              data.LookUpCode ?? '',

            AccountName:
              data.AccountName ?? '',

            DBA:
              data.DBA ?? '',

            AccountType:
              data.AccountType ?? '',

            CA:
              data.CA ?? '',

            MC:
              data.MC ?? '',

            RefferedBy:
              data.RefferedBy ?? '',

            TypeofBusiness:
              data.TypeofBusiness ?? '',

            BusinessNumber:
              data.BusinessNumber ?? '',

            EmailAddress:
              data.EmailAddress ??
              data.EmailID ??
              '',

            YearInBusiness:
              data.YearInBusiness ?? '',

            TypeofOperation:
              data.TypeofOperation ?? '',

            MailingAddress:
              data.MailingAddress ?? '',

            City:
              data.City ?? '',

            State:
              data.State ?? '',

            Zip:
              data.Zip ?? '',

            GaragingAddress:
              data.GaragingAddress ?? '',

            GaragingCity:
              data.GaragingCity ?? '',

            GaragingState:
              data.GaragingState ?? '',

            GaragingZip:
              data.GaragingZip ?? '',

            EffectiveDate:
              data.EffectiveDate
                ? this.formatToDisplayDate(
                    data.EffectiveDate
                  )
                : '',

            RadiusType:
              data.RadiusType ?? '',

            Radis:
              data.Radis ?? '',

            NoOfUnit:
              data.NoOfUnit ?? '',

            NoOfDriver:
              data.NoOfDriver ?? '',

            PolicyType:
              data.PolicyType ?? '',

            TaxID:
              data.TaxID ?? '',

            ClientContact:
              data.ClientContact ?? '',

            EnteredBy:
              data.EnteredBy ??
              this.userName ??
              '',

            UpdatedBy:
              data.UpdatedBy ?? '',

            EnteredDateTime:
              data.EnteredDateTime ?? '',

            UpdatedDateTime:
              data.UpdatedDateTime ?? '',

            IsDeleted:
              data.IsDeleted ?? false,

            DeletedBy:
              data.DeletedBy ?? '',

            DeletedTimeStamp:
              data.DeletedTimeStamp ?? ''

          });

         

        } else {

          console.log(
            'No account data found for AccountID:',
            this.AccountID
          );

        }

      },

      error: (err) => {

        console.error(
          'Get Account By ID API Error:',
          err
        );

      }

    });
}

  // =========================================================
  // DOT AUTO LOAD
  // =========================================================

 loadDOTData(): void {

  const LookUpCode =
    this.accountForm.get('LookUpCode')?.value?.trim();

  if (!LookUpCode) {
    return;
  }

  console.log('Calling Lookup API:', LookUpCode);

  this.api
    .getAllDataId(
      ApiUrl.getDataByDot,
      LookUpCode
    )
    .subscribe({

      next: (res: any) => {

        console.log('Lookup API Response:', res);

        const d =
          typeof res === 'string'
            ? JSON.parse(res)
            : res;

        this.accountForm.patchValue({

          AccountName:
            d.LegalName || '',

            DBA:
             d.DbaName || '',

             MC:
             d.DocketNo1?.replace(/^MC/i, '') || '',


             BusinessNumber:
             d.Phone || '',

          EmailAddress:
            d.EmailAddress || '',

          MailingAddress:
            d.MailAddress || '',

          City:
            d.MailCity || '',

          State:
            d.MailState || '',

          Zip:
            d.MailZip || '',

          GaragingAddress:
            d.PhyAddress || '',

          GaragingCity:
            d.PhyCity || '',

          GaragingState:
            d.PhyState || '',

          GaragingZip:
            d.PhyZip || '',

      ClientContact: [ d.CountyName, d.CompanyRep1, d.CompanyRep2 ].filter(x => x && x.trim()).join('\n'), CompanyRep1: d.CompanyRep1 || '', CompanyRep2: d.CompanyRep2 || '',
        });

      
      },

      error: (err) => {

        console.error(
          'Lookup API Error:',
          err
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

onSubmit(): void {

  // =====================================================
  // PREVENT DOUBLE SUBMIT
  // =====================================================

  if (this.isLoading) {
    return;
  }

  // Lock button immediately
  this.isLoading = true;

  this.submit = true;

  // =====================================================
  // VALIDATION
  // =====================================================

  if (this.accountForm.invalid) {

    this.accountForm.markAllAsTouched();

    this.isLoading = false;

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

  // =====================================================
  // FORM DATA
  // =====================================================

  const formValue =
    this.accountForm.getRawValue();

  const accountId =
    Number(formValue.AccountID) || 0;

  const isUpdate =
    accountId > 0;

  // =====================================================
  // PAYLOAD
  // =====================================================

  const payload: IAccount = {

    ...formValue,

    AccountID: accountId,

    EffectiveDate:
      this.convertToApiDate(
        formValue.EffectiveDate
      ),

    IsDeleted:
      formValue.IsDeleted ?? false
  };

  console.log(
    'FINAL ACCOUNT PAYLOAD:',
    payload
  );

  // =====================================================
  // API
  // =====================================================

  this.api
    .addEditDataDetail(
      ApiUrl.addEditNewAccount,
      payload
    )
    .subscribe({

      next: (res: any) => {

        console.log(
          'SAVE ACCOUNT RESPONSE:',
          res
        );

        const response =
          res?.Data?.Response ??
          res?.Response;

        // =================================================
        // SUCCESS
        // =================================================

        if (response === 1) {

          const message = isUpdate
            ? 'Account updated successfully.'
            : 'Account saved successfully.';

          this.snackBar.open(
            message,
            'Close',
            {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
              panelClass: ['success-snackbar']
            }
          );

          // Close dialog
          setTimeout(() => {
            this.dialogRef.close(true);
          }, 1000);

          return;
        }

        // =================================================
        // API FAILURE
        // =================================================

        this.isLoading = false;

        const errorMessage =
          res?.Data?.ErrorMessage ||
          res?.ErrorMessage ||
          'Failed to save account.';

        this.snackBar.open(
          errorMessage,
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

        console.error(
          'Save Account API Error:',
          err
        );

        // Unlock button if API fails
        this.isLoading = false;

        const errorMessage =
          err?.error?.message ||
          err?.error?.ErrorMessage ||
          'Failed to save account.';

        this.snackBar.open(
          errorMessage,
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