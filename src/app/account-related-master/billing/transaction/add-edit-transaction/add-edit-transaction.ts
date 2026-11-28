import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-add-edit-transaction',
  imports: [
      CommonModule,
      MaterialModule,
      RouterModule,
      FormsModule,
      ReactiveFormsModule
    ],
  templateUrl: './add-edit-transaction.html',
  styleUrl: './add-edit-transaction.scss',
})
export class AddEditTransaction {
 showSpiner = true;
  submit = false;
  isLoading = false;
  accountId:any;
  userName:any;
   AccountName:any;
  alertMessage = '';
  SubmissionID:any;
  addEditTransactionForm!: FormGroup;
  
  listOFLineName: any[] = [];
  listOfAllFatchData: any[] = [];
   listOfAllPolicyAttachData: any[] = [];
 allEndorsements:any[]=[];
  listOfQuote:any[] =[];
  listOfCarrier: any[] = [];
  listOfSubCarrier: any[] = [];
  listOfBroker: any[] = [];
  policyID:any;
  showEndorsement = false;
TransactionID:any;
savedEndorsementId: any = null;
  constructor(
      @Inject(MAT_DIALOG_DATA) public data: any,
  
      private fb: FormBuilder,
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
    private snackBar: MatSnackBar,
      public dialogRef: MatDialogRef<AddEditTransaction>
    ) {}
//  ngOnInit(): void {
//   // this.quoteId = data.
//       this.accountId =
//       localStorage.getItem('AccountID');
//       this.AccountName =
//       localStorage.getItem('AccountName');
//       this.userName =
//       sessionStorage.getItem('UserName');

//       this.makeForm();
//         this.addEditTransactionForm.valueChanges.subscribe(() => {
//     this.calculateTotal();
//   });
//     this.calculateTotal();
//       this.getListOfPolicy();
    
//       this.getListOfQuotes();
//       this.update()
//   }


ngOnInit(): void {

  this.accountId = localStorage.getItem('AccountID');
  this.AccountName = localStorage.getItem('AccountName');
  this.userName = sessionStorage.getItem('UserName');

  // Create form first
  this.makeForm();

  // Current date (remove time)
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Default dates
  const invoiceDate = this.addDays(today, 7);
  const invoiceDueDate = this.addDays(today, 14);

  // Set dates in YYYY-MM-DD format
  this.addEditTransactionForm.patchValue({
    EffectiveDate: this.formatDateForInput(today),
    GenerateInvoice: this.formatDateForInput(invoiceDate),
    ARDue: this.formatDateForInput(invoiceDueDate)
  }, { emitEvent: false });

  // Calculate total whenever form values change
  this.addEditTransactionForm.valueChanges.subscribe(() => {
    this.calculateTotal();
  });

  this.calculateTotal();

  // Automatically update Invoice Date and Invoice Due
  // whenever Effective Date changes
  this.addEditTransactionForm
    .get('EffectiveDate')
    ?.valueChanges
    .subscribe((date: string | Date | null) => {

      if (date) {

        // Convert selected date safely
        const effectiveDate = typeof date === 'string'
          ? new Date(date + 'T00:00:00')
          : new Date(date);

        const newInvoiceDate = this.addDays(effectiveDate, 7);
        const newInvoiceDueDate = this.addDays(effectiveDate, 14);

        this.addEditTransactionForm.patchValue({
          GenerateInvoice: this.formatDateForInput(newInvoiceDate),
          ARDue: this.formatDateForInput(newInvoiceDueDate)
        }, { emitEvent: false });

      }

    });

  this.getListOfPolicy();
  this.getListOfQuotes();

  this.update();
}


addDays(date: any, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  result.setHours(0, 0, 0, 0);
  return result;
}
formatDateForInput(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const year = date.getFullYear();

  return `${month}/${day}/${year}`;
}

  calculateTotal(): void {

  const form = this.addEditTransactionForm;

  const amount = Number(form.get('Amount')?.value) || 0;
  const policyFee = Number(form.get('PolicyFee')?.value) || 0;
  const surplusTax = Number(form.get('SurpluxTax')?.value) || 0;

  const companyFinanced = Number(form.get('CompanyFinanced')?.value) || 0;

  // Percentage calculations based on Amount
  const agencyDiscountPercent =
    Number(form.get('AgencyDiscount')?.value) || 0;

  const commissionPercent =
    Number(form.get('Commission')?.value) || 0;

  const triaPercent =
    Number(form.get('Tria')?.value) || 0;

  const agencyDiscount =
    (amount * agencyDiscountPercent) / 100;

  const commission =
    (amount * commissionPercent) / 100;

  const triaAmount =
    (amount * triaPercent) / 100;

  // Fixed amount fields
  const agencyFees = Number(form.get('AgencyFees')?.value) || 0;
  const stampingFees = Number(form.get('StamingFee')?.value) || 0;
  const flatTria = Number(form.get('Flat_Tira')?.value) || 0;
  const extraTax = Number(form.get('ExtraTax')?.value) || 0;

  // Final Calculation
  const total =
    amount +
    policyFee +
    surplusTax -
    companyFinanced -
    agencyDiscount +
    agencyFees +
    stampingFees -
    commission +
    triaAmount +
    flatTria +
    extraTax;

  // Automatically update Total
  form.get('Total')?.setValue(
    Number(total.toFixed(2)),
    { emitEvent: false }
  );
    form.get('OpeningBalance')?.setValue(
    Number(total.toFixed(2)),
    { emitEvent: false }
  );
  
}






update(): void {

  const TransactionID = Number(
    this.data?.TransactionID ??
    this.data?.transactionID ??
    0
  );

  this.TransactionID = TransactionID;

  if (!Number.isFinite(TransactionID) || TransactionID <= 0) {
    console.log('New Transaction: no TransactionID provided.');
    return;
  }

  if (!this.addEditTransactionForm) {
    console.error('Transaction form has not been initialized.');
    return;
  }

  this.http
    .getAllDataId(
      ApiUrl.updateByNewTransactionId,
      TransactionID
    )
    .subscribe({

      next: (res: any) => {

        console.log(
          'Get Transaction API Response:',
          res
        );

        // ==========================================
        // GET TRANSACTION RECORD
        // ==========================================

        const transactionData =
          res?.ataNew ??
          res?.AtaNew ??
          res?.data?.ataNew ??
          res?.data?.AtaNew ??
          [];

        const transaction = Array.isArray(transactionData)
          ? transactionData[0]
          : transactionData;

        if (
          !transaction ||
          typeof transaction !== 'object'
        ) {

          console.error(
            'Transaction record not found:',
            res
          );

          this.snackBar.open(
            res?.errorMessage ??
            'Transaction details not found.',
            'Close',
            {
              duration: 4000
            }
          );

          return;
        }

        console.log(
          'Transaction Record:',
          transaction
        );

        // ==========================================
        // GET POLICY ID
        // Policy dropdown uses formControlName="Policy"
        // ==========================================

        const selectedPolicyId = Number(
          transaction.policy ??
          transaction.Policy ??
          transaction.markedPolicyID ??
          transaction.MarkedPolicyID ??
          transaction.policyID ??
          transaction.PolicyID ??
          0
        );

        // ==========================================
        // TRANSACTION TYPE
        // ==========================================

        const transactionType = String(
          transaction.transactionType ??
          transaction.TransactionType ??
          ''
        ).trim();

        const normalizedType = transactionType
          .toLowerCase()
          .replace(/[\s_-]/g, '');

        const isInitialPayment =
          normalizedType === 'initialpayment';

        // ==========================================
        // SERVICE = ENDORSEMENT TYPE
        // ==========================================

        const serviceType =
          transaction.service ??
          transaction.Service ??
          null;

        this.savedEndorsementId =
          serviceType !== null &&
          serviceType !== undefined &&
          serviceType !== '' &&
          serviceType !== 0 &&
          serviceType !== '0'
            ? serviceType
            : null;

        console.log(
          'Saved Policy ID:',
          selectedPolicyId
        );

        console.log(
          'Transaction Type:',
          transactionType
        );

        console.log(
          'Saved Endorsement Type:',
          this.savedEndorsementId
        );

        // ==========================================
        // PATCH FORM
        // ==========================================

        this.addEditTransactionForm.patchValue({

          TransactionID:
            transaction.transactionID ??
            transaction.TransactionID ??
            TransactionID,

          AccountID:
            transaction.accountID ??
            transaction.AccountID ??
            this.accountId,

          // ========================================
          // POLICY
          // KEEP ONLY ONE Policy PROPERTY
          // ========================================

          Policy:
            selectedPolicyId || null,

          MarkedPolicyID:
            selectedPolicyId || null,

          InvoiceID:
            transaction.invoiceID ??
            transaction.InvoiceID ??
            null,

          GenerateInvoice:
            this.apiDateToUsaDate(
              transaction.generateInvoice ??
              transaction.GenerateInvoice
            ),

          BillingEffective:
            this.apiDateToUsaDate(
              transaction.billingEffective ??
              transaction.BillingEffective
            ),

          ARDue:
            this.apiDateToUsaDate(
              transaction.arDue ??
              transaction.ARDue
            ),

          AccountMonth:
            transaction.accountMonth ??
            transaction.AccountMonth ??
            '',

          ProductionMonth:
            transaction.productionMonth ??
            transaction.ProductionMonth ??
            '',

          Department:
            transaction.department ??
            transaction.Department ??
            '',

          EnteredBy:
            transaction.enteredBy ??
            transaction.EnteredBy ??
            this.userName,

          EnteredDateTime:
            transaction.enteredDateTime ??
            transaction.EnteredDateTime ??
            null,

          UpdatedBy:
            transaction.updatedBy ??
            transaction.UpdatedBy ??
            this.userName,

          UpdatedDateTime:
            transaction.updatedDateTime ??
            transaction.UpdatedDateTime ??
            null,

          // ========================================
          // SERVICE = ENDORSEMENT TYPE
          // ========================================

          Service:
            isInitialPayment
              ? 0
              : this.savedEndorsementId,

          TransactionType:
            transactionType,

          TransCode:
            transaction.transCode ??
            transaction.TransCode ??
            '',

          Amount:
            transaction.amount ??
            transaction.Amount ??
            null,

          PolicyFee:
            transaction.policyFee ??
            transaction.PolicyFee ??
            0,

          SurpluxTax:
            transaction.surpluxTax ??
            transaction.SurpluxTax ??
            null,

          CompanyFinanced:
            transaction.companyFinanced ??
            transaction.CompanyFinanced ??
            '',

          EffectiveDate:
            this.apiDateToUsaDate(
              transaction.effectiveDate ??
              transaction.EffectiveDate
            ),

          Total:
            transaction.total ??
            transaction.Total ??
            '',

          OpeningBalance:
            transaction.openingBalance ??
            transaction.OpeningBalance ??
            0,

          ReceiveAmount:
            transaction.totalRecievedAmount ??
            transaction.receiveAmount ??
            transaction.ReceiveAmount ??
            0,

          AgencyDiscount:
            transaction.agencyDiscount ??
            transaction.AgencyDiscount ??
            0,

          UserName:
            transaction.userName ??
            transaction.UserName ??
            this.userName,

          TransactionDate:
            this.apiDateToUsaDate(
              transaction.transactionDate ??
              transaction.TransactionDate
            ),

          AgencyFees:
            transaction.agencyFees ??
            transaction.AgencyFees ??
            0,

          Notes:
            transaction.notes ??
            transaction.Notes ??
            '',

          PaymentMode:
            transaction.paymentMode ??
            transaction.PaymentMode ??
            '',

          State:
            transaction.state ??
            transaction.State ??
            '',

          StamingFee:
            transaction.stamingFee ??
            transaction.StamingFee ??
            0,

          DriverService:
            transaction.driverService ??
            transaction.DriverService ??
            null,

          Tria:
            transaction.tria ??
            transaction.Tria ??
            '0',

          Flat_Tira:
            transaction.flat_Tira ??
            transaction.Flat_Tira ??
            '0',

          Commission:
            transaction.commission ??
            transaction.Commission ??
            0,

          ExtraTax:
            transaction.extraTax ??
            transaction.ExtraTax ??
            0

        }, {
          emitEvent: false
        });

        // ==========================================
        // ENDORSEMENT DROPDOWN
        // ==========================================

        const serviceControl =
          this.addEditTransactionForm.get('Service');

        if (isInitialPayment) {

          // ----------------------------------------
          // INITIAL PAYMENT
          // ----------------------------------------

          this.showEndorsement = false;

          this.policyID = null;

          this.allEndorsements = [];

          this.savedEndorsementId = null;

          serviceControl?.clearValidators();

          serviceControl?.setValue(0, {
            emitEvent: false
          });

          serviceControl?.updateValueAndValidity({
            emitEvent: false
          });

        } else {

          // ----------------------------------------
          // ENDORSEMENT PAYMENT / OTHER TYPE
          // ----------------------------------------

          this.showEndorsement = true;

          serviceControl?.setValidators([
            Validators.required
          ]);

          serviceControl?.updateValueAndValidity({
            emitEvent: false
          });

          // Policy dropdown value
          this.policyID = selectedPolicyId;

          if (
            this.policyID &&
            this.policyID > 0
          ) {

            console.log(
              'Loading endorsements for Policy ID:',
              this.policyID
            );

            console.log(
              'Saved endorsement type:',
              this.savedEndorsementId
            );

            // --------------------------------------
            // Load endorsement list.
            // Service contains endorsementType,
            // NOT endorsementID.
            // --------------------------------------

            this.getListOfEndrosement(
              this.savedEndorsementId
            );

          } else {

            this.allEndorsements = [];

            console.warn(
              'Policy ID not found in transaction:',
              transaction
            );

          }

        }

        // ==========================================
        // RECALCULATE TOTAL
        // ==========================================

        this.calculateTotal();

        // ==========================================
        // LOG FINAL FORM
        // ==========================================

        console.log(
          'Updated Transaction Form:',
          this.addEditTransactionForm.getRawValue()
        );

        this.cdr.detectChanges();

      },

      error: (err: any) => {

        console.error(
          'Get Transaction API Error:',
          err
        );

        console.error(
          'API error body:',
          err?.error
        );

        this.snackBar.open(
          err?.error?.errorMessage ??
          err?.error?.message ??
          'Unable to load transaction details.',
          'Close',
          {
            duration: 4000
          }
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
  this.addEditTransactionForm = this.fb.group({

    TransactionID: [0],

    InvoiceID: [null],

    AccountID: [
      this.accountId,
      Validators.required
    ],
     
    MarkedPolicyID: [null],

    GenerateInvoice: [
      null,
      Validators.required
    ],

    BillingEffective: [null],

    ARDue: [
      null,
      Validators.required
    ],

    AccountMonth: [''],

    ProductionMonth: [''],

    Department: ['COMMERCIAL Line'],

    EnteredBy: [
      this.userName
    ],

    EnteredDateTime: [null],

    UpdatedBy: [
      this.userName
    ],

    UpdatedDateTime: [0],

    Policy: [0],

    Service: [0],
    TransactionType:[''],

    TransCode: [''],

    Amount: [null],

    PolicyFee: [0],

    SurpluxTax: [null],

    CompanyFinanced: [''],

    EffectiveDate: [null],

    Total: [''],

    OpeningBalance: [0],

    ReceiveAmount: [0],

    AgencyDiscount: [0],

    UserName: [
      this.userName
    ],

    TransactionDate: [null],

    AgencyFees: [0],

    Notes: [''],

    PaymentMode: [''],

    State: [''],

    StamingFee: [0],

    DriverService: [null],

    Tria: ['0'],

    Flat_Tira: ['0'],

    Commission: [0],

    ExtraTax: [0]
  });
}
    
// onTransactionTypeChange(event: Event): void {

//   const transactionType =
//     (event.target as HTMLSelectElement).value;

//   const serviceControl =
//     this.addEditTransactionForm.get('Service');

//   if (transactionType === 'Initial Payment') {

//     this.showEndorsement = false;

//     serviceControl?.setValue(0);
//     serviceControl?.clearValidators();

//   } else if (transactionType) {

//     this.showEndorsement = true;

//     serviceControl?.setValue(null);
//     serviceControl?.setValidators([Validators.required]);

//   } else {

//     this.showEndorsement = false;

//     serviceControl?.setValue(null);
//     serviceControl?.clearValidators();

//   }

//   serviceControl?.updateValueAndValidity();

// }
// onTransactionTypeChange(event: Event): void {

//   const transactionType = String(
//     (event.target as HTMLSelectElement).value ?? ''
//   ).trim();

//   const normalizedType = transactionType
//     .toLowerCase()
//     .replace(/[\s_-]/g, '');

//   const isInitialPayment = normalizedType === 'initialpayment';

//   const serviceControl =
//     this.addEditTransactionForm.get('Service');

//   if (isInitialPayment) {

//     this.showEndorsement = false;
//     this.policyID = null;
//     this.savedEndorsementId = null;
//     this.allEndorsements = [];

//     serviceControl?.setValue(0);
//     serviceControl?.clearValidators();

//   } else if (transactionType) {

//     this.showEndorsement = true;

//     serviceControl?.setValue(null);
//     serviceControl?.setValidators([Validators.required]);

//     // Load endorsements for currently selected policy
//     const selectedPolicyId = Number(
//       this.addEditTransactionForm.get('MarkedPolicyID')?.value
//     );

//     if (selectedPolicyId > 0) {

//       this.policyID = selectedPolicyId;
//       this.getListOfEndrosement();

//     } else {

//       this.policyID = null;
//       this.allEndorsements = [];

//     }

//   } else {

//     this.showEndorsement = false;
//     this.policyID = null;
//     this.allEndorsements = [];

//     serviceControl?.setValue(null);
//     serviceControl?.clearValidators();

//   }

//   serviceControl?.updateValueAndValidity({
//     emitEvent: false
//   });

//   this.cdr.detectChanges();
// }
onTransactionTypeChange(event: Event): void {

  this.applyPolicyTransactionLogic();

}

applyPolicyTransactionLogic(): void {

  const serviceControl =
    this.addEditTransactionForm.get('Service');

  const selectedPolicyId = Number(
    this.addEditTransactionForm.get('Policy')?.value
  );

  const transactionType = String(
    this.addEditTransactionForm.get('TransactionType')?.value ?? ''
  ).trim().toLowerCase().replace(/[\s_-]/g, '');

  // Clear previous endorsement
  serviceControl?.setValue(null, {
    emitEvent: false
  });

  this.savedEndorsementId = null;
  this.allEndorsements = [];

  // Reset visibility
  this.showEndorsement = false;

  // No policy selected
  if (!selectedPolicyId || selectedPolicyId <= 0) {

    this.policyID = null;

    serviceControl?.clearValidators();
    serviceControl?.updateValueAndValidity({
      emitEvent: false
    });

    this.cdr.detectChanges();
    return;
  }

  this.policyID = selectedPolicyId;

  // No transaction type selected
  if (!transactionType) {

    serviceControl?.clearValidators();
    serviceControl?.updateValueAndValidity({
      emitEvent: false
    });

    this.cdr.detectChanges();
    return;
  }

  // Initial Payment
  if (transactionType === 'initialpayment') {

    this.showEndorsement = false;

    serviceControl?.clearValidators();
    serviceControl?.updateValueAndValidity({
      emitEvent: false
    });

    this.cdr.detectChanges();
    return;
  }

  // Endorsement Payment
  if (transactionType === 'endorsementpayment') {

    this.showEndorsement = true;

    serviceControl?.setValidators([
      Validators.required
    ]);

    serviceControl?.updateValueAndValidity({
      emitEvent: false
    });

    this.getListOfEndrosement();
  }

  this.cdr.detectChanges();
}


getListOfPolicy(): void {

  const accountId = Number(this.accountId);

  if (!accountId || accountId <= 0) {
    console.error('Invalid Account ID:', this.accountId);
    this.listOfAllPolicyAttachData = [];
    this.showSpiner = false;
    return;
  }

  this.showSpiner = true;

  this.http
    .getAllDataId(ApiUrl.getNewPolicy, accountId)
    .subscribe({

      next: (res: any) => {

        this.ngZone.run(() => {

          console.log('Policy API Response:', res);

          const success =
            res?.response === 1 || res?.Response === 1;

          const policies = res?.newPolicy ?? res?.NewPolicy;

          if (success && Array.isArray(policies)) {

            // Show only Issue policies
            this.listOfAllPolicyAttachData = policies

              .filter((policy: any) =>
                (policy.status ?? policy.Status ?? '')
                  .toString()
                  .trim()
                  .toLowerCase() === 'issue'
              )

              .map((policy: any) => ({

                ...policy,

                policyID: policy.policyID ?? policy.PolicyID ?? 0,

                accountID: policy.accountID ?? policy.AccountID ?? 0,

                quoteId: policy.quoteId ?? policy.QuoteId ?? 0,

                policyNumber: policy.policyNumber ?? policy.PolicyNumber ?? '',

                effectiveDate: policy.effectiveDate ?? policy.EffectiveDate ?? null,

                expireDate: policy.expireDate ?? policy.ExpireDate ?? null,

                carrierID: policy.carrierID ?? policy.CarrierID ?? null,

                underCarrierID: policy.underCarrierID ?? policy.UnderCarrierID ?? null,

                state: policy.state ?? policy.State ?? '',

                premium: policy.premium ?? policy.Premium ?? null,

                status: policy.status ?? policy.Status ?? ''

              }));

          } else {

            this.listOfAllPolicyAttachData = [];

            console.warn('No policy data found:', res?.errorMessage);

          }

          console.log(
            'Issued Policies:',
            this.listOfAllPolicyAttachData
          );

          this.showSpiner = false;

          this.cdr.detectChanges();

        });

      },

      error: (err: any) => {

        this.ngZone.run(() => {

          console.error('Policy API Error:', err);

          this.listOfAllPolicyAttachData = [];

          this.showSpiner = false;

          this.cdr.detectChanges();

        });

      }

    });

}

onPolicyDropdownClick(event: Event): void {

  const select = event.target as HTMLSelectElement;

  const selectedPolicyId = Number(select.value);

  if (selectedPolicyId > 0) {
    console.log('Currently selected policy:', selectedPolicyId);
  }
}
onPolicyChange(event: Event): void {

  const selectedPolicyId = Number(
    (event.target as HTMLSelectElement).value
  );

  const serviceControl =
    this.addEditTransactionForm.get('Service');

  // Clear old endorsement
  serviceControl?.setValue(null, {
    emitEvent: false
  });

  this.savedEndorsementId = null;
  this.allEndorsements = [];

  if (!selectedPolicyId || selectedPolicyId <= 0) {

    this.policyID = null;
    this.showEndorsement = false;

    serviceControl?.clearValidators();
    serviceControl?.updateValueAndValidity({
      emitEvent: false
    });

    this.cdr.detectChanges();
    return;
  }

  this.policyID = selectedPolicyId;

  console.log('Selected Policy ID:', this.policyID);

  const transactionType = String(
    this.addEditTransactionForm.get('TransactionType')?.value ?? ''
  ).trim().toLowerCase().replace(/[\s_-]/g, '');

  // Transaction Type not selected
  if (!transactionType) {
    this.showEndorsement = false;
    return;
  }

  // Initial Payment
  if (transactionType === 'initialpayment') {

    this.showEndorsement = false;

    serviceControl?.clearValidators();

  } else {

    // Endorsement Payment
    this.showEndorsement = true;

    serviceControl?.setValidators([
      Validators.required
    ]);

    this.getListOfEndrosement();
  }

  serviceControl?.updateValueAndValidity({
    emitEvent: false
  });

  this.cdr.detectChanges();
}


// =====================================================
// CARRIER API
// =====================================================



getListOfEndrosement(savedServiceId?: any): void {

  if (!this.policyID || Number(this.policyID) <= 0) {
    this.allEndorsements = [];
    return;
  }

  this.showSpiner = true;

  this.http
    .getAllDataId(
      ApiUrl.endrosementFileGetByPolicyId,
      this.policyID
    )
    .subscribe({

      next: (res: any) => {

        this.ngZone.run(() => {

          console.log('Endorsement API Response:', res);

          const endorsementData =
            res?.attachmentDetail ??
            res?.AttachmentDetail ??
            res?.data?.attachmentDetail ??
            res?.data?.AttachmentDetail ??
            [];

          const records = Array.isArray(endorsementData)
            ? endorsementData
            : [];

          this.allEndorsements = records

            .filter((item: any) => {

              const status = String(
                item.status ?? item.Status ?? ''
              ).trim().toLowerCase();

              return !status || status === 'issue';

            })

            .map((item: any, index: number) => ({

              ...item,

              rowNumber: index + 1,

              endorsementID:
                item.endorsementID ??
                item.EndorsementID ??
                item.endorsementId ??
                item.EndorsementId,

              policyID:
                item.policyID ??
                item.PolicyID,

              endorsementType:
                item.endorsmentType ??
                item.EndrosementType ??
                item.endorsementType ??
                item.EndorsementType ??
                '',

              description:
                item.description ??
                item.Description ??
                '',

              enteredBy:
                item.enteredBy ??
                item.EnteredBy ??
                '',

              enteredDate:
                item.enteredDate ??
                item.EnteredDate ??
                null,

              fileName:
                item.fileName ??
                item.FileName ??
                '',

              fileUrl:
                item.fileUrl ??
                item.FileUrl ??
                '',

              effectiveDate:
                item.effectiveDate ??
                item.EffectiveDate ??
                null,

              status:
                item.status ??
                item.Status ??
                ''

            }));

          // ======================================
          // RESTORE SAVED ENDORSEMENT TYPE
          // ======================================

          const serviceType =
            savedServiceId ?? this.savedEndorsementId;

          if (
            serviceType !== null &&
            serviceType !== undefined &&
            serviceType !== ''
          ) {

            const selectedEndorsement = this.allEndorsements.find(
              (item: any) =>
                String(item.endorsementType)
                  .trim()
                  .toLowerCase() ===
                String(serviceType)
                  .trim()
                  .toLowerCase()
            );

            if (selectedEndorsement) {

              this.addEditTransactionForm.patchValue({
                Service: selectedEndorsement.endorsementType
              }, { emitEvent: false });

            } else {

              console.warn(
                'Saved endorsement type not found:',
                serviceType
              );

            }

          }

          console.log(
            'Loaded Endorsements:',
            this.allEndorsements
          );

          console.log(
            'Restored Service:',
            this.addEditTransactionForm.get('Service')?.value
          );

          this.showSpiner = false;
          this.cdr.detectChanges();

        });

      },

      error: (err: any) => {

        console.error('Endorsement API Error:', err);

        this.ngZone.run(() => {

          this.allEndorsements = [];
          this.showSpiner = false;

          this.cdr.detectChanges();

        });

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
    this.addEditTransactionForm.patchValue({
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

  this.addEditTransactionForm.patchValue({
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
    this.addEditTransactionForm.getRawValue()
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

  this.addEditTransactionForm.get('EffectiveDate')?.setValue(
    formatted,
    { emitEvent: false }
  );

  const expiry = this.calculateExpiryDate(formatted);

  this.addEditTransactionForm.get('ExpireDate')?.setValue(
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
  const carrierId = this.addEditTransactionForm.get('CarrierID')?.value;

  console.log('Selected Carrier ID:', carrierId);
  console.log('Selected Sub Carrier ID:', subCarrierId);

  if (
    carrierId === null ||
    carrierId === undefined ||
    carrierId === ''
  ) {
    this.listOfSubCarrier = [];

    this.addEditTransactionForm.patchValue(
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

          this.addEditTransactionForm.patchValue(
            { UnderCarrierID: exists ? subCarrierId : null },
            { emitEvent: false }
          );
        } else {
          // Clear the old Under Carrier when the Carrier changes
          const currentUnderCarrier =
            this.addEditTransactionForm.get('UnderCarrierID')?.value;

          const exists = this.listOfSubCarrier.some(
            (item: any) =>
              String(item.id ?? item.ID) ===
              String(currentUnderCarrier)
          );

          if (!exists) {
            this.addEditTransactionForm.patchValue(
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

        this.addEditTransactionForm.patchValue(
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
  const value = this.addEditTransactionForm?.get(controlName)?.value;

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

  // ============================================
  // VALIDATE FORM
  // ============================================

  const transactionType =
    this.addEditTransactionForm.get('TransactionType')?.value;

  const serviceControl =
    this.addEditTransactionForm.get('Service');

  const serviceValue = serviceControl?.value;

  // Initial Payment: Service must be 0
  if (transactionType === 'Initial Payment') {

    serviceControl?.setValue(0);
    serviceControl?.clearValidators();
    serviceControl?.updateValueAndValidity();

  }
  // Other transaction types: Service is required
  else if (transactionType) {

    serviceControl?.setValidators([Validators.required]);
    serviceControl?.updateValueAndValidity();

  }

  // Check form validation
  if (this.addEditTransactionForm.invalid) {

    this.addEditTransactionForm.markAllAsTouched();

    if (
      transactionType !== 'Initial Payment' &&
      (!serviceValue || serviceValue === 0)
    ) {

      this.snackBar.open(
        'Please select endorsement type.',
        'Close',
        {
          duration: 3000
        }
      );
      this.dialogRef.close(true);

    } else {

      this.snackBar.open(
        'Please fill all required fields.',
        'Close',
        {
          duration: 3000
        }
      );
      this.dialogRef.close(true);

    }

    return;
  }


  // ============================================
  // GET FORM DATA
  // ============================================

  const formValue =
    this.addEditTransactionForm.getRawValue();

  console.log(
    'Transaction Form Value:',
    formValue
  );


  // ============================================
  // PREPARE API PAYLOAD
  // ============================================

  const payload = {

    TransactionID:
      this.toNumberOrNull(formValue.TransactionID) ?? 0,

    InvoiceID:
      this.toNumberOrNull(formValue.InvoiceID),

    AccountID:
      this.toNumberOrNull(formValue.AccountID),

    MarkedPolicyID:
      this.toNumberOrNull(formValue.MarkedPolicyID),


    // DATE FIELDS
    GenerateInvoice:
      this.toApiDate(formValue.GenerateInvoice),

    BillingEffective:
      this.toApiDate(formValue.BillingEffective),

    ARDue:
      this.toApiDate(formValue.ARDue),


    AccountMonth:
      formValue.AccountMonth ?? '',

    ProductionMonth:
      formValue.ProductionMonth ?? '',

    Department:
      formValue.Department ?? 'COMMERCIAL Line',

    TransactionType:
      formValue.TransactionType ?? '',


    // USER INFORMATION
    EnteredBy:
      formValue.EnteredBy || this.userName,

    EnteredDateTime:
      formValue.EnteredDateTime || null,

    UpdatedBy:
      formValue.UpdatedBy || this.userName,

    UpdatedDateTime:
      formValue.UpdatedDateTime || null,


    // TRANSACTION INFORMATION
    Policy:
      this.toNumberOrNull(formValue.Policy),

    Service:
      transactionType === 'Initial Payment'
        ? 0
        : this.toNumberOrNull(formValue.Service),

    TransCode:
      formValue.TransCode ?? '',


    // AMOUNTS
    Amount:
      this.toNumberOrNull(formValue.Amount),

    PolicyFee:
      this.toNumberOrNull(formValue.PolicyFee),

    SurpluxTax:
      this.toNumberOrNull(formValue.SurpluxTax),


    CompanyFinanced:
      formValue.CompanyFinanced ?? '',


    EffectiveDate:
      this.toApiDate(formValue.EffectiveDate),


    Total:
      this.toNumberOrNull(formValue.Total),

    OpeningBalance:
      this.toNumberOrNull(formValue.OpeningBalance),

    ReceiveAmount:
      this.toNumberOrNull(formValue.ReceiveAmount),

    AgencyDiscount:
      this.toNumberOrNull(formValue.AgencyDiscount),


    UserName:
      formValue.UserName || this.userName,


    TransactionDate:
      formValue.TransactionDate || null,


    AgencyFees:
      this.toNumberOrNull(formValue.AgencyFees),

    Notes:
      formValue.Notes ?? '',

    PaymentMode:
      formValue.PaymentMode ?? '',

    State:
      formValue.State ?? '',

    StamingFee:
      this.toNumberOrNull(formValue.StamingFee),


    DriverService:
      this.toNumberOrNull(formValue.DriverService),


    // SQL says varchar
    Tria:
      formValue.Tria ?? '0',

    Flat_Tira:
      formValue.Flat_Tira ?? '0',


    Commission:
      this.toNumberOrNull(formValue.Commission),

    ExtraTax:
      this.toNumberOrNull(formValue.ExtraTax)

  };


  console.log(
    'Final Transaction Payload:',
    payload
  );


  // ============================================
  // START LOADING
  // ============================================

  this.isLoading = true;


  // ============================================
  // SAVE TRANSACTION
  // ============================================

  this.http
    .addEditDataATA(
      ApiUrl.addEditTransactionBiling,
      payload
    )
    .subscribe({

      // ========================================
      // SUCCESS
      // ========================================

      next: (res: any) => {

        this.isLoading = false;

        console.log(
          'Transaction API Response:',
          res
        );


        if (
          res?.response === 1 ||
          res?.Response === 1 ||
          res?.success === true
        ) {

          this.snackBar.open(
            res?.errorMessage ??
            res?.ErrorMessage ??
            res?.message ??
            'Transaction saved successfully.',
            'Close',
            {
              duration: 3000,
              panelClass: ['success-snackbar']
            }
          );


          // ======================================
          // CLOSE DIALOG
          // ======================================

         this.dialogRef.close(true);

        } else {

          this.snackBar.open(
            res?.errorMessage ??
            res?.ErrorMessage ??
            res?.message ??
            'Unable to save transaction.',
            'Close',
            {
              duration: 4000
            }
          );

        }

      },


      // ========================================
      // ERROR
      // ========================================

      error: (err: any) => {

        this.isLoading = false;

        console.error(
          'Transaction Save API Error:',
          err
        );

        console.error(
          'API Error Body:',
          err?.error
        );

        console.error(
          'Validation Errors:',
          err?.error?.errors
        );


        this.snackBar.open(
          err?.error?.title ??
          err?.error?.errorMessage ??
          err?.error?.message ??
          'Error saving transaction.',
          'Close',
          {
            duration: 4000
          }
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

  if (
    value === null ||
    value === undefined ||
    value === '' ||
    value === 0 ||
    value === '0'
  ) {
    return null;
  }

  const str = String(value).trim();

  // Already YYYY-MM-DD
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) {
    return str;
  }

  // MM/DD/YYYY
  const usaMatch = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(str);

  if (usaMatch) {

    const month = usaMatch[1];
    const day = usaMatch[2];
    const year = usaMatch[3];

    return `${year}-${month}-${day}`;
  }

  // MM-DD-YYYY
  const dashMatch = /^(\d{2})-(\d{2})-(\d{4})$/.exec(str);

  if (dashMatch) {

    const month = dashMatch[1];
    const day = dashMatch[2];
    const year = dashMatch[3];

    return `${year}-${month}-${day}`;
  }

  console.warn(
    'Invalid date value:',
    value
  );

  return null;
}
}
