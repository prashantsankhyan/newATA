import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone } from '@angular/core';
import { RouterModule } from '@angular/router';
import { MaterialModule } from '../../../material.module';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ApiUrl } from '../../../_core/apiUrl';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-edit-policy',
   imports: [
      CommonModule,
      MaterialModule,
      RouterModule,
      FormsModule,
      ReactiveFormsModule
    ],
  templateUrl: './add-edit-policy.html',
  styleUrl: './add-edit-policy.scss',
})
export class AddEditPolicy {
  showSpiner = true;
  submit = false;
  isLoading = false;
  accountId:any;
  userName:any;
   AccountName:any;
  alertMessage = '';
  SubmissionID:any;
  quoteForm!: FormGroup;
  
  listOFLineName: any[] = [];
  listOfAllFatchData: any[] = [];
 
  listOfQuote:any[] =[];
  listOfCarrier: any[] = [];
  listOfSubCarrier: any[] = [];
  listOfBroker: any[] = [];
  policyID:any

  constructor(
      @Inject(MAT_DIALOG_DATA) public data: any,
  
      private fb: FormBuilder,
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
    private snackBar: MatSnackBar,
      public dialogRef: MatDialogRef<AddEditPolicy>
    ) {}
 ngOnInit(): void {
  // this.quoteId = data.
      this.accountId =
      localStorage.getItem('AccountID');
      this.AccountName =
      localStorage.getItem('AccountName');
      this.userName =
      sessionStorage.getItem('UserName');

      this.makeForm();
      this.getLineName();
      this.getListOfCarrier();
      this.getListOfQuotes();
      this.update()
  }


update(): void {
  const policyID = Number(
    this.data?.policyID ??
    this.data?.PolicyID ??
    0
  );

  this.policyID = policyID;

  if (!Number.isFinite(policyID) || policyID <= 0) {
    console.log('New policy: no policyID provided.');
    return;
  }

  if (!this.quoteForm) {
    console.error('Policy form has not been initialized.');
    return;
  }

  this.http
    .getAllDataId(ApiUrl.editById, policyID)
    .subscribe({
      next: (res: any) => {
        console.log('Get Policy API Response:', res);

        // API returns newPolicy
        const policyData =
          res?.newPolicy ??
          res?.NewPolicy ??
          res?.data?.newPolicy ??
          res?.data?.NewPolicy ??
          null;

        const policy = Array.isArray(policyData)
          ? policyData[0]
          : policyData;

        if (!policy || typeof policy !== 'object') {
          console.error('Policy record not found:', res);

          this.snackBar.open(
            res?.errorMessage ?? 'Policy details not found.',
            'Close',
            { duration: 4000 }
          );

          return;
        }

        console.log('Policy Record:', policy);

        // Patch API data into matching form controls
        this.quoteForm.patchValue({
          PolicyID: Number(policy.policyID ?? policy.PolicyID ?? policyID),

          QuoteID: policy.quoteId ?? policy.QuoteID ?? '',

          AccountID: policy.accountID ?? policy.AccountID ?? this.accountId,

          PolicyNumber: policy.policyNumber ?? policy.PolicyNumber ?? '',

          EffectiveDate: this.apiDateToUsaDate(
            policy.effectiveDate ?? policy.EffectiveDate
          ),

          ExpireDate: this.apiDateToUsaDate(
            policy.expireDate ?? policy.ExpireDate
          ),

          CarrierID: policy.carrierID ?? policy.CarrierID ?? null,

          UnderCarrierID:
            policy.underCarrierID ?? policy.UnderCarrierID ?? null,

          State: policy.state ?? policy.State ?? '',

          Premium: policy.premium ?? policy.Premium ?? null,

          StampingFee: policy.stampingFee ?? policy.StampingFee ?? null,

          StateTax: policy.stateTax ?? policy.StateTax ?? null,

          CarrierFee: policy.carrierFee ?? policy.CarrierFee ?? null,

          ATAFee: policy.ataFee ?? policy.ATAFee ?? null,

          InsuranceFee: policy.insuranceFee ?? policy.InsuranceFee ?? null,

          TRIA: policy.tria ?? policy.TRIA ?? null,

          FlatTRIA: policy.flatTRIA ?? policy.FlatTRIA ?? null,

          DownPayment_1:
            policy.downPayment_1 ?? policy.DownPayment_1 ?? null,

          DownPayment_2:
            policy.downPayment_2 ?? policy.DownPayment_2 ?? null,

          Commission: policy.commission ?? policy.Commission ?? null,

          Status: policy.status ?? policy.Status ?? '',

          EnterBy: policy.enteredBy ?? policy.EnterBy ?? this.userName
        }, { emitEvent: false });

        const carrierId =
          policy.carrierID ?? policy.CarrierID ?? null;

        const underCarrierId =
          policy.underCarrierID ?? policy.UnderCarrierID ?? null;

        // Load sub-carrier and restore selected UnderCarrierID
        if (carrierId !== null && carrierId !== '') {
          this.getListOfSuCarrierb(underCarrierId);
        } else {
          this.listOfSubCarrier = [];
        }

        console.log(
          'Updated Policy Form:',
          this.quoteForm.getRawValue()
        );

        this.cdr.detectChanges();
      },

      error: (err: any) => {
        console.error('Get Policy API Error:', err);
        console.error('API error body:', err?.error);

        this.snackBar.open(
          err?.error?.errorMessage ??
          err?.error?.message ??
          'Unable to load policy details.',
          'Close',
          { duration: 4000 }
        );
      }
    });
}


/**
 * Convert API dates such as:
 * 2026-10-17T00:00:00
 * 2026-10-17
 * into the UI format MM/dd/yyyy.
 */
private apiDateToUsaDate(value: any): string {
  if (!value) {
    return '';
  }

  // Extract the date portion to avoid timezone-related date shifts.
  const match = String(value).match(
    /^(\d{4})-(\d{2})-(\d{2})/
  );

  if (match) {
    return `${match[2]}/${match[3]}/${match[1]}`;
  }

  // Already formatted as MM/dd/yyyy.
  const usaMatch = String(value).match(
    /^(\d{2})\/(\d{2})\/(\d{4})$/
  );

  if (usaMatch) {
    return value;
  }

  console.warn('Unrecognized API date format:', value);
  return '';
}
makeForm(): void {
  this.quoteForm = this.fb.group({
    PolicyID: [0],
    QuoteID:[''],
    AccountID: [this.accountId],
    PolicyNumber: [''],

    EffectiveDate: [''],
    ExpireDate: [''],

    CarrierID: [null],
    UnderCarrierID: [null],

    State: [''],

    Premium: [null],
    StampingFee: [null],
    StateTax: [null],
    CarrierFee: [null],
    ATAFee: [null],
    InsuranceFee: [null],
    TRIA: [null],
    FlatTRIA: [null],

    DownPayment_1: [null],
    DownPayment_2: [null],
    Commission:[''],
    Status:[''],
    EnteredBy:[this.userName],
  });
}
    
     // =====================================================
// LINE NAME API
// =====================================================

getLineName(): void {
  this.http
    .getAllData(ApiUrl.getAllLineName)
    .subscribe({
      next: (res: any) => {
        console.log('Line Name API Response:', res);

        const lineNames =
          res?.lineNames ??
          res?.LineNames ??
          [];

        this.listOFLineName = Array.isArray(lineNames)
          ? lineNames
          : [];

        this.cdr.detectChanges();
      },

      error: (err: any) => {
        console.error('Line Name API Error:', err);
        this.listOFLineName = [];
        this.cdr.detectChanges();
      }
    });
}


// =====================================================
// CARRIER API
// =====================================================



getListOfCarrier(): void {
  this.http
    .getAllData(ApiUrl.getAllCarrier)
    .subscribe({
      next: (res: any) => {
        console.log('Carrier API Response:', res);

        const carriers =
          res?.carrier ??
          res?.Carrier ??
          [];

        this.listOfCarrier =
          (res?.response === 1 || res?.Response === 1) &&
          Array.isArray(carriers)
            ? carriers
            : [];

        this.cdr.detectChanges();
      },

      error: (err: any) => {
        console.error('Carrier API Error:', err);
        this.listOfCarrier = [];
        this.cdr.detectChanges();
      }
    });
}





isSubmissionLoading = false;





getListOfQuotes(): void {
  const accountId = Number(this.accountId);

  if (!accountId || accountId <= 0) {
    this.listOfQuote = [];
    this.listOfAllFatchData = [];    this.showSpiner = false;
    return;
  }

  this.showSpiner = true;

  this.http
    .getAllDataId(ApiUrl.getQuoteByAccountId, accountId)
    .subscribe({
      next: (res: any) => {

        console.log('Quote API Response:', res);

        const quotes = Array.isArray(res?.newQuote)
          ? res.newQuote
          : [];

        this.ngZone.run(() => {

          if (res?.response === 1 || res?.Response === 1) {

            this.listOfAllFatchData = quotes;

            this.listOfQuote = quotes.flatMap((quote: any) =>
              Array.isArray(quote?.carrierDet)
                ? quote.carrierDet
                : []
            );

          } else {
            this.listOfAllFatchData = [];
            this.listOfQuote = [];
          }

          this.showSpiner = false;

          this.cdr.markForCheck();
        });
      },

      error: (err: any) => {

        console.error('Quote API Error:', err);

        this.ngZone.run(() => {

          this.listOfAllFatchData = [];
          this.listOfQuote = [];
          this.showSpiner = false;

          this.cdr.markForCheck();
        });
      }
    });
}




onQuoteSelect(event: Event): void {
  const quoteId = Number(
    (event.target as HTMLSelectElement).value
  );

  console.log('Selected Quote ID:', quoteId);
  console.log('Available Quotes:', this.listOfAllFatchData);

  if (!quoteId) {
    this.quoteForm.patchValue({
      QuoteId: '',
      SubmissionID: null,
      CarrierID: null,
      UnderCarrierID: null,
      EffectiveDate: '',
      ExpireDate: '',
      State: '',
      Premium: null,
      StampingFee: null,
      StateTax: null,
      CarrierFee: null,
      ATAFee: null,
      InsuranceFee: null,
      TRIA: null,
      FlatTRIA: null,
      DownPayment_1: null,
      DownPayment_2: null
    });

    this.listOfSubCarrier = [];
    return;
  }

  const quote = this.listOfAllFatchData.find(
    (item: any) =>
      Number(item.quoteID ?? item.QuoteID) === quoteId
  );

  if (!quote) {
    console.error('Quote not found:', quoteId);
    return;
  }

  console.log('Selected Quote Object:', quote);

  const carrier =
    quote.carrierDet?.[0] ??
    quote.CarrierDet?.[0] ??
    null;

  const underCarrier =
    quote.underCarrierDet?.[0] ??
    quote.UnderCarrierDet?.[0] ??
    null;

  const carrierId =
    quote.carrierID ?? quote.CarrierID ??
    carrier?.id ?? carrier?.ID ?? null;

  const underCarrierId =
    quote.underCarrierID ?? quote.UnderCarrierID ??
    underCarrier?.id ?? underCarrier?.ID ?? null;

  this.quoteForm.patchValue({
    QuoteId: quoteId,

    AccountID: quote.accountID ?? quote.AccountID ?? this.accountId,

    SubmissionID: quote.submissionID ?? quote.SubmissionID ?? null,

    CarrierID: carrierId,
    UnderCarrierID: underCarrierId,

    EffectiveDate: this.apiDateToUsaDate(
      quote.effectiveDate ?? quote.EffectiveDate
    ),

    ExpireDate: this.apiDateToUsaDate(
      quote.expireDate ?? quote.ExpireDate
    ),

    State: quote.state ?? quote.State ?? '',

    Premium: quote.premium ?? quote.Premium ?? null,
    StampingFee: quote.stampingFee ?? quote.StampingFee ?? null,
    StateTax: quote.stateTax ?? quote.StateTax ?? null,
    CarrierFee: quote.carrierFee ?? quote.CarrierFee ?? null,
    ATAFee: quote.ataFee ?? quote.ATAFee ?? null,
    InsuranceFee: quote.insuranceFee ?? quote.InsuranceFee ?? null,

    TRIA: quote.tria ?? quote.TRIA ?? null,
    FlatTRIA: quote.flatTRIA ?? quote.FlatTRIA ?? null,

    DownPayment_1:
      quote.downPayment_1 ?? quote.DownPayment_1 ?? null,

    DownPayment_2:
      quote.downPayment_2 ?? quote.DownPayment_2 ?? null
  });

  if (carrierId != null && carrierId !== '') {
    this.getListOfSuCarrierb(underCarrierId);
  } else {
    this.listOfSubCarrier = [];
  }

  console.log(
    'Patched Form Values:',
    this.quoteForm.getRawValue()
  );
}




onEffectiveDateInput(event: Event): void {
  const input = event.target as HTMLInputElement;

  // Keep only numbers and automatically add slashes
  const digits = input.value.replace(/\D/g, '').slice(0, 8);

  let formatted = digits;

  if (digits.length > 4) {
    formatted =
      digits.substring(0, 2) + '/' +
      digits.substring(2, 4) + '/' +
      digits.substring(4);
  } else if (digits.length > 2) {
    formatted =
      digits.substring(0, 2) + '/' +
      digits.substring(2);
  }

  input.value = formatted;

  this.quoteForm.get('EffectiveDate')?.setValue(
    formatted,
    { emitEvent: false }
  );

  const expiry = this.calculateExpiryDate(formatted);

  this.quoteForm.get('ExpireDate')?.setValue(
    expiry,
    { emitEvent: false }
  );
}

private calculateExpiryDate(effectiveDate: string): string {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(effectiveDate);

  if (!match) {
    return '';
  }

  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);

  // Construct date using local date parts and validate them
  const date = new Date(year, month - 1, day);

  if (
    month < 1 || month > 12 ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return '';
  }

  // Add one year; handle Feb 29 in a non-leap year
  const expiryYear = year + 1;
  const expiryMonth = month - 1;
  const lastDay = new Date(expiryYear, expiryMonth + 1, 0).getDate();
  const expiryDay = Math.min(day, lastDay);

  const mm = String(month).padStart(2, '0');
  const dd = String(expiryDay).padStart(2, '0');

  return `${mm}/${dd}/${expiryYear}`;
}

private usaDateToIso(value: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value ?? '');

  if (!match) {
    return null;
  }

  const month = Number(match[1]);
  const day = Number(match[2]);
  const year = Number(match[3]);

  const date = new Date(year, month - 1, day);

  if (
    month < 1 || month > 12 ||
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}





// =====================================================
// SUB CARRIER API
// =====================================================


getListOfSuCarrierb(subCarrierId?: any): void {
  const carrierId = this.quoteForm.get('CarrierID')?.value;

  console.log('Selected Carrier ID:', carrierId);
  console.log('Selected Sub Carrier ID:', subCarrierId);

  if (
    carrierId === null ||
    carrierId === undefined ||
    carrierId === ''
  ) {
    this.listOfSubCarrier = [];

    this.quoteForm.patchValue(
      { UnderCarrierID: null },
      { emitEvent: false }
    );

    return;
  }

  this.http
    .getAllDataId(ApiUrl.suCarrierByCarrier, carrierId)
    .subscribe({
      next: (res: any) => {
        console.log('Sub Carrier API Response:', res);

        const subCarriers =
          res?.subCarrier ??
          res?.SubCarrier ??
          [];

        this.listOfSubCarrier =
          (res?.response === 1 || res?.Response === 1) &&
          Array.isArray(subCarriers)
            ? subCarriers
            : [];

        // Restore Under Carrier when editing an existing quote
        if (subCarrierId !== null && subCarrierId !== undefined) {
          const exists = this.listOfSubCarrier.some(
            (item: any) =>
              String(item.id ?? item.ID) === String(subCarrierId)
          );

          this.quoteForm.patchValue(
            { UnderCarrierID: exists ? subCarrierId : null },
            { emitEvent: false }
          );
        } else {
          // Clear the old Under Carrier when the Carrier changes
          const currentUnderCarrier =
            this.quoteForm.get('UnderCarrierID')?.value;

          const exists = this.listOfSubCarrier.some(
            (item: any) =>
              String(item.id ?? item.ID) ===
              String(currentUnderCarrier)
          );

          if (!exists) {
            this.quoteForm.patchValue(
              { UnderCarrierID: null },
              { emitEvent: false }
            );
          }
        }

        console.log('Sub Carrier List:', this.listOfSubCarrier);
      },

      error: (err: any) => {
        console.error('Sub Carrier API Error:', err);

        this.listOfSubCarrier = [];

        this.quoteForm.patchValue(
          { UnderCarrierID: null },
          { emitEvent: false }
        );
      }
    });
}
// ===============================
// QUOTE TOTAL CALCULATION
// ===============================

get premiumAmount(): number {
  return this.getAmount('Premium');
}

get triaAmount(): number {
  return this.roundMoney(
    this.premiumAmount * this.getAmount('TRIA') / 100
  );
}

get flatTriaAmount(): number {
  return this.roundMoney(
    this.premiumAmount * this.getAmount('FlatTRIA') / 100
  );
}

get totalQuoteAmount(): number {
  return this.roundMoney(
    this.premiumAmount +
    this.getAmount('StampingFee') +
    this.getAmount('StateTax') +
    this.getAmount('CarrierFee') +
    this.getAmount('ATAFee') +
    this.getAmount('InsuranceFee') +
    this.triaAmount +
    this.flatTriaAmount
  );
}
private getAmount(controlName: string): number {
  const value = this.quoteForm?.get(controlName)?.value;

  if (value === null || value === undefined || value === '') {
    return 0;
  }

  const amount = Number(value);
  return Number.isFinite(amount) ? amount : 0;
}

private roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

formatCurrency(value: number): string {
  return value.toLocaleString('en-US', {
    style: 'currency',
    currency: 'USD'
  });
}




// onSubmit(): void {
//   if (this.quoteForm.invalid) {
//     this.quoteForm.markAllAsTouched();

//     this.snackBar.open(
//       'Please fill all required fields.',
//       'Close',
//       { duration: 3000 }
//     );
//     return;
//   }

//   const formValue = this.quoteForm.getRawValue();

//   const payload = {
//     ...formValue,
//     QuoteID: Number(formValue.QuoteID || 0),
//     AccountID: this.toNumberOrNull(formValue.AccountID),
//     SubmissionID: this.toNumberOrNull(formValue.SubmissionID),
//     CarrierID: this.toNumberOrNull(formValue.CarrierID),
//     UnderCarrierID: this.toNumberOrNull(formValue.UnderCarrierID),

//     EffectiveDate: this.usaDateToIso(formValue.EffectiveDate),
//     ExpireDate: this.usaDateToIso(formValue.ExpireDate),

//     Premium: this.toNumberOrNull(formValue.Premium),
//     StampingFee: this.toNumberOrNull(formValue.StampingFee),
//     StateTax: this.toNumberOrNull(formValue.StateTax),
//     CarrierFee: this.toNumberOrNull(formValue.CarrierFee),
//     ATAFee: this.toNumberOrNull(formValue.ATAFee),
//     InsuranceFee: this.toNumberOrNull(formValue.InsuranceFee),
//     TRIA: this.toNumberOrNull(formValue.TRIA),
//     FlatTRIA: this.toNumberOrNull(formValue.FlatTRIA),
//     DownPayment_1: this.toNumberOrNull(formValue.DownPayment_1),
//     DownPayment_2: this.toNumberOrNull(formValue.DownPayment_2)
//   };

//   this.isLoading = true;

//   this.http.addEditData(ApiUrl.addNewPolicy, payload).subscribe({
//     next: (res: any) => {
//       this.isLoading = false;

//       console.log('Save Quote API Response:', res);

//       if (
//         res?.response === 1 ||
//         res?.Response === 1 ||
//         res?.success === true
//       ) {
//         this.snackBar.open(
//           res?.errorMessage ??
//             res?.ErrorMessage ??
//             'Quote saved successfully.',
//           'Close',
//           { duration: 3000, panelClass: ['success-snackbar'] }
//         );

//         // Close dialog and notify the parent to refresh.
//         this.dialogRef.close({
//           success: true,
//           QuoteID: payload.QuoteID
//         });

//       } else {
//         this.snackBar.open(
//           res?.errorMessage ??
//             res?.ErrorMessage ??
//             res?.message ??
//             'Unable to save quote.',
//           'Close',
//           { duration: 4000 }
//         );
//       }
//     },

//     error: (err: any) => {
//       this.isLoading = false;

//       console.error('Save Quote API Error:', err);
//       console.error('Validation Errors:', err?.error?.errors);

//       this.snackBar.open(
//         err?.error?.title ??
//           err?.error?.errorMessage ??
//           err?.error?.message ??
//           'Error saving quote.',
//         'Close',
//         { duration: 4000 }
//       );
//     }
//   });
// }

onSubmit(): void {

  // Prevent multiple clicks while API request is running
  if (this.isLoading) {
    return;
  }

  if (this.quoteForm.invalid) {
    this.quoteForm.markAllAsTouched();

    this.snackBar.open(
      'Please fill all required fields.',
      'Close',
      { duration: 3000 }
    );
    return;
  }

  const formValue = this.quoteForm.getRawValue();

  const payload = {
    ...formValue,
    QuoteID: Number(formValue.QuoteID || 0),
    AccountID: this.toNumberOrNull(formValue.AccountID),
    SubmissionID: this.toNumberOrNull(formValue.SubmissionID),
    CarrierID: this.toNumberOrNull(formValue.CarrierID),
    UnderCarrierID: this.toNumberOrNull(formValue.UnderCarrierID),

    EffectiveDate: this.usaDateToIso(formValue.EffectiveDate),
    ExpireDate: this.usaDateToIso(formValue.ExpireDate),

    Premium: this.toNumberOrNull(formValue.Premium),
    StampingFee: this.toNumberOrNull(formValue.StampingFee),
    StateTax: this.toNumberOrNull(formValue.StateTax),
    CarrierFee: this.toNumberOrNull(formValue.CarrierFee),
    ATAFee: this.toNumberOrNull(formValue.ATAFee),
    InsuranceFee: this.toNumberOrNull(formValue.InsuranceFee),
    TRIA: this.toNumberOrNull(formValue.TRIA),
    FlatTRIA: this.toNumberOrNull(formValue.FlatTRIA),
    DownPayment_1: this.toNumberOrNull(formValue.DownPayment_1),
    DownPayment_2: this.toNumberOrNull(formValue.DownPayment_2)
  };

  this.isLoading = true;

  this.http.addEditData(ApiUrl.addNewPolicy, payload).subscribe({
    next: (res: any) => {

      console.log('Save Quote API Response:', res);

      if (
        res?.response === 1 ||
        res?.Response === 1 ||
        res?.success === true
      ) {
        this.snackBar.open(
          res?.errorMessage ??
            res?.ErrorMessage ??
            'Quote saved successfully.',
          'Close',
          { duration: 3000, panelClass: ['success-snackbar'] }
        );

        this.dialogRef.close({
          success: true,
          QuoteID: payload.QuoteID
        });

      } else {
        this.isLoading = false;

        this.snackBar.open(
          res?.errorMessage ??
            res?.ErrorMessage ??
            res?.message ??
            'Unable to save quote.',
          'Close',
          { duration: 4000 }
        );
      }
    },

    error: (err: any) => {

      this.isLoading = false;

      console.error('Save Quote API Error:', err);
      console.error('Validation Errors:', err?.error?.errors);

      this.snackBar.open(
        err?.error?.title ??
          err?.error?.errorMessage ??
          err?.error?.message ??
          'Error saving quote.',
        'Close',
        { duration: 4000 }
      );
    }
  });
}




private toNumberOrNull(value: any): number | null {
  if (value === '' || value === null || value === undefined) {
    return null;
  }

  const numberValue = Number(value);
  return Number.isFinite(numberValue) ? numberValue : null;
}

private toApiDate(value: any): string | null {
  if (!value) {
    return null;
  }

  // HTML date input returns YYYY-MM-DD
  return `${value}T00:00:00`;
}
}

