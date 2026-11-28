import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Inject,
  NgZone
} from '@angular/core';


import { RouterModule } from '@angular/router';

import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';
import { MaterialModule } from '../../../../material.module';
import { AllApiService } from '../../../../_service/all-api.service';
import { ApiUrl } from '../../../../_core/apiUrl';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-add-edit-quote-data',
    imports: [
      CommonModule,
      MaterialModule,
      RouterModule,
      FormsModule,
      ReactiveFormsModule
    ],
  templateUrl: './add-edit-quote-data.html',
  styleUrl: './add-edit-quote-data.scss',
})
export class AddEditQuoteData {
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
  listOfSubmission: any[] = [];
  
  listOfCarrier: any[] = [];
  listOfSubCarrier: any[] = [];
  listOfBroker: any[] = [];
  quoteId:any

  constructor(
      @Inject(MAT_DIALOG_DATA) public data: any,
  
      private fb: FormBuilder,
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
    private snackBar: MatSnackBar,
      public dialogRef: MatDialogRef<AddEditQuoteData>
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
      this.getSubmissionByAccount();
      this.update()
  }

update(): void {
  const quoteId =
    this.data?.quoteID ??
    this.data?.QuoteID ??
    this.data?.quoteId ??
    0;

  this.quoteId = Number(quoteId);

  // Stop if this is a new quote.
  if (!Number.isFinite(this.quoteId) || this.quoteId <= 0) {
    console.log('New quote: no QuoteID provided.');
    return;
  }

  if (!this.quoteForm) {
    console.error('Quote form has not been initialized.');
    return;
  }

  this.http
    .getAllDataId(ApiUrl.getQuoteById, this.quoteId)
    .subscribe({
      next: (res: any) => {
        console.log('Get Quote API Response:', res);

        // Your API returns: { response: 1, errorMessage: 'Success', newQuote: [...] }
        const quoteData =
          res?.newQuote ??
          res?.NewQuote ??
          res?.quote ??
          res?.Quote ??
          res?.quotes ??
          res?.Quotes ??
          res?.quoteDetail ??
          res?.QuoteDetail ??
          res?.data?.newQuote ??
          res?.data?.NewQuote ??
          res?.data ??
          res?.responseData ??
          null;

        // Accept either an array or a single quote object.
        const quote = Array.isArray(quoteData)
          ? quoteData[0]
          : quoteData;

        if (
          !quote ||
          typeof quote !== 'object' ||
          Array.isArray(quote)
        ) {
          console.error('Quote record not found:', res);

          this.snackBar.open(
            res?.errorMessage ??
              res?.ErrorMessage ??
              'Quote details not found.',
            'Close',
            { duration: 4000 }
          );

          return;
        }

        console.log('Quote record:', quote);

        // Read fields without depending on uppercase/lowercase names.
        const getValue = (...keys: string[]): any => {
          for (const key of keys) {
            const actualKey = Object.keys(quote).find(
              (property) =>
                property.toLowerCase() === key.toLowerCase()
            );

            if (
              actualKey !== undefined &&
              quote[actualKey] !== undefined &&
              quote[actualKey] !== null
            ) {
              return quote[actualKey];
            }
          }

          return null;
        };

        const carrierId = getValue('CarrierID');
        const underCarrierId = getValue('UnderCarrierID');

        const accountId =
          getValue('AccountID') ?? this.accountId;

        // Patch the actual controls defined in makeForm().
        this.quoteForm.patchValue(
          {
            QuoteID:
              Number(getValue('QuoteID') ?? this.quoteId),

            AccountID: accountId,

            SubmissionID: getValue('SubmissionID'),

            CarrierID: carrierId,
            UnderCarrierID: underCarrierId,

            EffectiveDate: this.apiDateToUsaDate(
              getValue('EffectiveDate')
            ),

            ExpireDate: this.apiDateToUsaDate(
              getValue('ExpireDate')
            ),

            State: getValue('State') ?? '',
             QuoteType: getValue('QuoteType') ?? '',

            

            Premium: getValue('Premium'),
            StampingFee: getValue('StampingFee'),
            StateTax: getValue('StateTax'),
            CarrierFee: getValue('CarrierFee'),
            ATAFee: getValue('ATAFee'),
            InsuranceFee: getValue('InsuranceFee'),

            TRIA: getValue('TRIA'),
            FlatTRIA: getValue('FlatTRIA'),

            DownPayment_1: getValue('DownPayment_1'),
            DownPayment_2: getValue('DownPayment_2')
          },
          { emitEvent: true }
        );

        // Load sub-carriers for the selected carrier.
        if (
          carrierId !== null &&
          carrierId !== undefined &&
          carrierId !== ''
        ) {
          this.getListOfSuCarrierb(underCarrierId);
        } else {
          this.listOfSubCarrier = [];

          this.quoteForm.patchValue(
            { UnderCarrierID: null },
            { emitEvent: false }
          );
        }

        console.log(
          'Updated Quote Form:',
          this.quoteForm.getRawValue()
        );

        this.cdr.detectChanges();
      },

      error: (err: any) => {
        console.error('Get Quote API Error:', err);
        console.error('API error body:', err?.error);

        this.snackBar.open(
          err?.error?.errorMessage ??
            err?.error?.message ??
            'Unable to load quote details.',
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
    QuoteID: [0],
    AccountID: [this.accountId],
    SubmissionID: ['',Validators.required],
    CarrierID: ['',Validators.required],
    UnderCarrierID: [null],

    EffectiveDate: ['',Validators.required],
    ExpireDate: ['',],
    QuoteType:['',Validators.required],
    State: ['',Validators.required],

    Premium: ['',Validators.required],
    StampingFee: [null],
    StateTax: [null],
    CarrierFee: [null],
    ATAFee: [null],
    InsuranceFee: [null],
    TRIA: [null],
    FlatTRIA: [null],
    DownPayment_1: [null],
    DownPayment_2: [null]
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



getSubmissionByAccount(): void {
  if (!this.accountId) {
    this.listOfSubmission = [];
    this.isSubmissionLoading = false;
    return;
  }

  this.isSubmissionLoading = true;

  this.http
    .getAllDataId(ApiUrl.getNewSubmission, this.accountId)
    .subscribe({
      next: (res: any) => {
        const submissions =
          res?.response === 1 && Array.isArray(res?.submission)
            ? res.submission
            : [];

        const mappedSubmissions = submissions.map(
          (submission: any) => {
            const line = submission.lineDetail?.[0] ?? {};
            const carrier = submission.carrierDetail?.[0] ?? {};
            const underCarrier =
              submission.underCarrierDetail?.[0] ?? {};

            return {
              submissionID: submission.submissionID ?? null,
              accountID: submission.accountID ?? null,

              lineID: line.id ?? null,
              lineCode: line.lineCode ?? '',
              lineName: line.lineName ?? '',

              submissionDate: submission.submissionDate ?? null,
              followUpDate: submission.followUpDate ?? null,

              // Automatically select Carrier
              CarrierID: carrier.id ?? null,
              carrierName: carrier.carrierName ?? '',

              // Automatically select Under Carrier
              UnderCarrierID: underCarrier.id ?? null,
              underCarrierName: underCarrier.address ?? ''
            };
          }
        );

      setTimeout(() => {
  this.ngZone.run(() => {
    this.listOfSubmission = mappedSubmissions;
    this.isSubmissionLoading = false;

    this.cdr.detectChanges();
  });
}, 0);

        console.log('Submissions loaded:', mappedSubmissions);
      },

      error: (err: any) => {
        console.error('Error fetching submissions:', err);

        this.ngZone.run(() => {
          this.listOfSubmission = [];
          this.isSubmissionLoading = false;
        });
      }
    });
}


onSubmissionChange(event?: Event): void {
  const submissionId = this.quoteForm.get('SubmissionID')?.value;

  if (submissionId == null || submissionId === '') {
    this.quoteForm.patchValue({
      CarrierID: null,
      UnderCarrierID: null
    });

    this.listOfSubCarrier = [];
    return;
  }

  const selectedSubmission = this.listOfSubmission.find(
    (item: any) =>
      String(item.submissionID) === String(submissionId)
  );

  if (!selectedSubmission) {
    console.error(
      'Submission not found:',
      submissionId,
      this.listOfSubmission
    );
    return;
  }

  const carrierId = selectedSubmission.CarrierID;
  const underCarrierId = selectedSubmission.UnderCarrierID;

  this.quoteForm.patchValue({
    CarrierID: carrierId ?? null,
    UnderCarrierID: null
  });

  if (carrierId != null) {
    this.getListOfSuCarrierb(underCarrierId);
  } else {
    this.listOfSubCarrier = [];
  }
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




onSubmit(): void {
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

  this.http.addEditData(ApiUrl.updateQuote, payload).subscribe({
    next: (res: any) => {
      this.isLoading = false;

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

        // Close dialog and notify the parent to refresh.
        this.dialogRef.close({
          success: true,
          QuoteID: payload.QuoteID
        });

      } else {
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

  get f() {
    return this.quoteForm.controls;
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
