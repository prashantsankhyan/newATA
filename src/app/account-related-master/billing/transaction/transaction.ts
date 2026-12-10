
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  OnInit
} from '@angular/core';

import { MaterialModule } from '../../../material.module';

import {
  FormArray,
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { AllApiService } from '../../../_service/all-api.service';
import { ActivatedRoute, Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ApiUrl } from '../../../_core/apiUrl';

import { DeleteEntryTransactionId } from './delete-entry-transaction-id/delete-entry-transaction-id';
import { AddEditTransaction } from './add-edit-transaction/add-edit-transaction';
import { ManageBalance } from './manage-balance/manage-balance';
import { NewInvoiceBilling } from './new-invoice-billing/new-invoice-billing';
import { PdfConverter } from './pdf-converter/pdf-converter';
import { CrcPdf } from './crc-pdf/crc-pdf';
import { BillingInvoice } from '../billing-invoice/billing-invoice';

@Component({
  selector: 'app-transaction',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './transaction.html',
  styleUrl: './transaction.scss',
  providers: [DatePipe, CurrencyPipe]
})
export class Transaction implements OnInit {

  // ================= FORM =================

  genrateInvoiceIdForm!: FormGroup;

  get TransactionIDs(): FormArray {
    return this.genrateInvoiceIdForm.get('TransactionIDs') as FormArray;
  }

  // ================= ACCOUNT DETAILS =================

  AccountName: any = '';
  AccountID: any = null;

  // ================= TRANSACTION DATA =================

  listOfTransactions: any[] = [];
  filteredTransactions: any[] = [];

  TotalBalance: any = 0;
  showSpiner = false;

  // ================= INVOICE =================

  submit = false;
  submitFormAlert = true;
  alertMessage = '';
  messageSuccess = true;

  // ================= SEARCH =================

  searchText = '';

  searchCriteria = {
    ARDue: '',
    amount: '',
    enteredBy: '',
    GenerateInvoice: '',
    Child_EffectiveDate: '',
    Child_ExpirationDate: ''
  };

  // ================= PAGINATION =================

  page = 1;
  count = 0;
  tableSize = 20;
  tableSizes: number[] = [10, 50, 100, 1000];

  // ================= OTHER VARIABLES =================

  Description = '';
  LineName = '';
  newLineList: any[] = [];

  userPermission: any;
  userPermissionList: any[] = [];
  employeePermission: any;
  pagePermission: any;
  savePermission: any;
  updatePermissin: any;
  deletePermission: any;

  constructor(
    private fb: FormBuilder,
    private http: AllApiService,
    private cRouter: ActivatedRoute,
    private router: Router,
    private cdr: ChangeDetectorRef,
    public dialog: MatDialog,
    private datePipe: DatePipe,
    private currencyPipe: CurrencyPipe
  ) {}

  // =====================================================
  // INITIALIZATION
  // =====================================================

  ngOnInit(): void {

    this.AccountID = localStorage.getItem('AccountID');
    this.AccountName = localStorage.getItem('AccountName');

    // Initialize form before calling API
    this.makeForm();

    // Load transactions
    this.getAllTransationByAccountId();
  }

  // =====================================================
  // FORM INITIALIZATION
  // =====================================================

  makeForm(): void {

    this.genrateInvoiceIdForm = this.fb.group({

      AccountID: [
        this.AccountID,
        Validators.required
      ],

      TransactionIDs: this.fb.array([])

    });

  }

  // =====================================================
  // SELECTED TRANSACTION COUNT
  // =====================================================

  get selectedCount(): number {

    if (!this.genrateInvoiceIdForm) {
      return 0;
    }

    return this.TransactionIDs.length;

  }

  // =====================================================
  // SELECT ALL CHECKBOX STATUS
  // =====================================================

  get isAllSelected(): boolean {

    return (
      this.filteredTransactions.length > 0 &&
      this.filteredTransactions.every((item: any) =>
        this.isSelected(item.transactionID)
      )
    );

  }

  get isPartiallySelected(): boolean {

    const selected = this.filteredTransactions.some((item: any) =>
      this.isSelected(item.transactionID)
    );

    return selected && !this.isAllSelected;

  }

  // =====================================================
  // GET ALL TRANSACTIONS
  // =====================================================

  getAllTransationByAccountId(): void {

    if (!this.AccountID) {

      console.error('Account ID not found');

      this.listOfTransactions = [];
      this.filteredTransactions = [];
      this.showSpiner = false;

      return;
    }

    this.showSpiner = true;

    this.http
      .getAllDataId(
        ApiUrl.getTransactionByAccountId,
        this.AccountID
      )
      .subscribe({

        next: (data: any) => {

          console.log('Transaction API Response:', data);

          // API response property is ataNew
          this.listOfTransactions = data?.ataNew || [];

          this.TotalBalance = data?.totalBalance ?? 0;

          // Apply search filter
          this.applyFilter();

          this.count = this.filteredTransactions.length;

          this.showSpiner = false;

          this.cdr.detectChanges();

        },

        error: (error: any) => {

          console.error('Transaction API Error:', error);

          this.listOfTransactions = [];
          this.filteredTransactions = [];

          this.TotalBalance = 0;

          this.showSpiner = false;

          this.cdr.detectChanges();

        }

      });

  }

  // =====================================================
  // SEARCH FILTER
  // =====================================================

  applyFilter(): void {

    const search = (this.searchText || '')
      .toString()
      .toLowerCase()
      .trim();

    this.filteredTransactions = this.listOfTransactions.filter(
      (item: any) => {

        return (

          String(item.transactionID ?? '')
            .toLowerCase()
            .includes(search) ||

          String(item.transactionType ?? '')
            .toLowerCase()
            .includes(search) ||

          String(item.policy ?? '')
            .toLowerCase()
            .includes(search) ||

          String(item.transCode ?? '')
            .toLowerCase()
            .includes(search) ||

          String(item.paymentMode ?? '')
            .toLowerCase()
            .includes(search) ||

          String(item.enteredBy ?? '')
            .toLowerCase()
            .includes(search) ||

          String(item.department ?? '')
            .toLowerCase()
            .includes(search)

        );

      }
    );

    this.count = this.filteredTransactions.length;

    this.page = 1;

  }

  // =====================================================
  // CHECK IF TRANSACTION IS SELECTED
  // =====================================================

  isSelected(transactionID: number | string): boolean {

    if (!this.genrateInvoiceIdForm) {
      return false;
    }

    return this.TransactionIDs.controls.some(
      (control: any) =>
        Number(control.get('TransactionID')?.value) ===
        Number(transactionID)
    );

  }

  // =====================================================
  // SELECT / UNSELECT SINGLE TRANSACTION
  // =====================================================

  cehckboxcehck(event: any, transactionID?: number): void {

    const id = Number(
      transactionID ?? event?.target?.value
    );

    if (!id) {
      return;
    }

    const index = this.TransactionIDs.controls.findIndex(
      (control: any) =>
        Number(control.get('TransactionID')?.value) === id
    );

    if (event.target.checked) {

      // Prevent duplicate transaction IDs
      if (index === -1) {

        this.TransactionIDs.push(
          this.fb.group({
            TransactionID: [id.toString()]
          })
        );

      }

    } else {

      if (index !== -1) {
        this.TransactionIDs.removeAt(index);
      }

    }

    console.log(
      'Selected Transactions:',
      this.TransactionIDs.value
    );

  }

  // =====================================================
  // SELECT ALL / UNSELECT ALL
  // =====================================================

  toggleSelectAll(event: any): void {

    const checked = event.target.checked;

    this.filteredTransactions.forEach((item: any) => {

      const id = Number(item.transactionID);

      if (!id) {
        return;
      }

      const index = this.TransactionIDs.controls.findIndex(
        (control: any) =>
          Number(control.get('TransactionID')?.value) === id
      );

      if (checked && index === -1) {

        this.TransactionIDs.push(
          this.fb.group({
            TransactionID: [id.toString()]
          })
        );

      } else if (!checked && index !== -1) {

        this.TransactionIDs.removeAt(index);

      }

    });

  }

  // =====================================================
  // GENERATE INVOICE
  // =====================================================

  generateInvoice(): void {

    if (this.selectedCount === 0) {

      alert('Please select at least one transaction.');

      return;
    }

    this.submitForm();

  }

  // =====================================================
  // SUBMIT INVOICE FORM
  // =====================================================

  submitForm(): void {

    this.submit = true;

    if (this.genrateInvoiceIdForm.invalid) {

      this.genrateInvoiceIdForm.markAllAsTouched();

      return;
    }

    if (this.selectedCount === 0) {

      alert('Please select at least one transaction.');

      return;
    }

    const requestData = this.genrateInvoiceIdForm.value;

    console.log('Invoice Request:', requestData);

    this.submitFormAlert = false;
    this.messageSuccess = false;

    this.http
      .addEditData(ApiUrl.genrateInvoiceIdForNew, requestData)
      .subscribe({

        next: (data: any) => {

          console.log('Invoice API Response:', data);

          this.alertMessage =
            data?.errorMessage ||
            data?.ErrorMessage ||
            'Invoice generated successfully';

          this.messageSuccess = true;

          this.submitFormAlert = true;

          // Clear selected transactions
          this.TransactionIDs.clear();

          this.submit = false;

          // Refresh transaction list
          this.getAllTransationByAccountId();

        },

        error: (error: any) => {

          console.error('Invoice Generation Error:', error);

          this.alertMessage =
            error?.error?.errorMessage ||
            error?.error?.ErrorMessage ||
            'Unable to generate invoice. Please try again.';

          this.messageSuccess = false;

          this.submitFormAlert = true;

          this.submit = false;

        }

      });

  }

  // =====================================================
  // SEARCH CRITERIA
  // =====================================================

  updateSearchCriteria(criteria: any): void {

    this.searchCriteria = {
      ...this.searchCriteria,
      ...criteria
    };

    this.cdr.markForCheck();

  }

  onARDueChange(newARDue: string): void {
    this.updateSearchCriteria({ ARDue: newARDue });
  }

  onAmountChange(newAmount: string): void {
    this.updateSearchCriteria({ amount: newAmount });
  }

  onEnteredByChange(newEnteredBy: string): void {
    this.updateSearchCriteria({ enteredBy: newEnteredBy });
  }

  onGenerateInvoiceChange(newGenerateInvoice: string): void {
    this.updateSearchCriteria({
      GenerateInvoice: newGenerateInvoice
    });
  }

  onChild_EffectiveDateChange(newChild_EffectiveDate: string): void {
    this.updateSearchCriteria({
      Child_EffectiveDate: newChild_EffectiveDate
    });
  }

  onChild_ExpirationDateChange(newChild_ExpirationDate: string): void {
    this.updateSearchCriteria({
      Child_ExpirationDate: newChild_ExpirationDate
    });
  }

  // =====================================================
  // TOOLTIP DETAILS
  // =====================================================

  getTooltip(data: any): string {

    const money = (value: any) =>
      this.currencyPipe.transform(
        Number(value || 0),
        'USD',
        'symbol',
        '1.2-2'
      );

    return (
      `Amount: ${money(data.amount ?? data.Amount)}\n` +
      `Policy Fee: ${money(data.policyFee ?? data.PolicyFee)}\n` +
      `Surplus Tax: ${data.surpluxTax ?? data.SurpluxTax ?? 0}%\n` +
      `Manual Tax: ${data.extraTax ?? data.ExtraTax ?? 0}%\n` +
      `Stamping Fee: ${data.stamingFee ?? data.StamingFee ?? 0}%\n` +
      `TRIA: ${data.tria ?? data.Tria ?? 0}%\n` +
      `Flat TRIA: ${money(data.flat_Tira ?? data.Flat_Tira)}\n` +
      `Commission: ${data.commission ?? data.Commission ?? 0}%\n` +
      `Total: ${money(data.total ?? data.Total)}\n` +
      `Opening Balance: ${money(data.openingBalance ?? data.OpeningBalance)}`
    );

  }

  // =====================================================
  // PAGINATION
  // =====================================================

  onTableDataChange(event: any): void {

    this.page = event;

  }

  onTableSizeChange(event: any): void {

    this.tableSize = Number(event.target.value);

    this.page = 1;

  }

  // =====================================================
  // DELETE TRANSACTION
  // =====================================================

  
  DeleteEntryByTransactionId(data: any): void {

    const dialogRef = this.dialog.open(
      DeleteEntryTransactionId,
      {
        width: '95vw',
        maxWidth: '500px',
        height: '60vh',
        maxHeight: '60vh',

        data: {
          TransactionID:
            data?.transactionID ?? data?.TransactionID
        }

      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result === true) {

        this.getAllTransationByAccountId();

      }

    });

  }


   openInvoicePDF(data: any): void {

  const dialogRef = this.dialog.open(BillingInvoice, {
    width: '95vw',
    maxWidth: '500px',
    height: '60vh',
    maxHeight: '60vh',

    data: {
      TransactionID: data?.transactionID ?? data?.TransactionID,
      AccountID:data.accountID,
      InvoiceID: data?.invoiceID ?? data?.InvoiceID
    }
  });

  dialogRef.afterClosed().subscribe(result => {

    if (result === true) {
      this.getAllTransationByAccountId();
    }

  });

}

  // =====================================================
  // ADD / EDIT TRANSACTION
  // =====================================================

  // addEditData(data?: any): void {

  //   const dialogRef = this.dialog.open(
  //     AddEditTransaction,
  //     {
  //       width: '95vw',
  //       maxWidth: '1500px',

  //       data: {
  //         TransactionID:
  //           data?.transactionID ??
  //           data?.TransactionID ??
  //           null
  //       }

  //     }
  //   );

  //   dialogRef.afterClosed().subscribe(result => {

  //     if (result === true) {

  //       this.getAllTransationByAccountId();

  //     }

  //   });

  // }
addEditData(data?: any): void {

  const dialogRef = this.dialog.open(AddEditTransaction, {
    width: '95vw',
    maxWidth: '1500px',
    disableClose: true,
    data: {
      TransactionID:
        data?.transactionID ??
        data?.TransactionID ??
        null
    }
  });

  dialogRef.afterClosed().subscribe((result: boolean) => {

    console.log('Transaction Dialog Closed:', result);

    if (result === true) {
      this.getAllTransationByAccountId();
    }

  });

}
  addEditTransactions(data?: any): void {
    // Existing method kept for compatibility.
  }

  viewTransactions(data?: any): void {
    // Existing method kept for compatibility.
  }

  // =====================================================
  // MANAGE BALANCE
  // =====================================================

  manageBalance(data?: any): void {

    // this.dialog.open(
    //   ManageBalance,
    //   {
    //     width: '400px',
    //     height: '400px',

    //     data: {
    //       InvoiceID: data?.invoiceID ?? data?.InvoiceID,
    //       AccountID: data?.accountID ?? data?.AccountID,
    //       TransactionID:
    //         data?.transactionID ?? data?.TransactionID
    //     }

    //   }
    // );
    const dialogRef = this.dialog.open(ManageBalance, {
  width: '600px',
 data: {
          InvoiceID: data?.invoiceID ?? data?.InvoiceID,
          AccountID: data?.accountID ?? data?.AccountID,
          TransactionID:
            data?.transactionID ?? data?.TransactionID
        }
});

dialogRef.afterClosed().subscribe(result => {

  if (result?.success) {

    console.log('Balance updated successfully');

    // Refresh transaction list
    this.getAllTransationByAccountId();

  }

});

  }

  // =====================================================
  // BROKER / CARRIER
  // =====================================================

  displayDataBrokerMG(data?: any): void {
    // Existing method kept for compatibility.
  }

  // =====================================================
  // PDF INVOICE
  // =====================================================

  addInvoice(data?: any): void {

    this.dialog.open(
      PdfConverter,
      {
        width: '95vw',
        maxWidth: '1500px',
        height: '700px',
        maxHeight: '100vh',

        data: {
          InvoiceID: data?.invoiceID ?? data?.InvoiceID,
          AccountID: data?.accountID ?? data?.AccountID,
          Service: data?.service ?? data?.Service
        }

      }
    );

  }

  // =====================================================
  // NEW INVOICE BILLING
  // =====================================================

  addNewInvoice(data?: any): void {

    this.dialog.open(
      NewInvoiceBilling,
      {
        width: '95vw',
        maxWidth: '1500px',
        height: '700px',
        maxHeight: '100vh',

        data: {
          InvoiceID: data?.invoiceID ?? data?.InvoiceID,
          AccountID: data?.accountID ?? data?.AccountID,
          Service: data?.service ?? data?.Service
        }

      }
    );

  }

  // =====================================================
  // CRC PDF
  // =====================================================

  crcPdfvoice(data?: any): void {
 
   

    this.dialog.open(
      CrcPdf,
      {
        width: '95vw',
        maxWidth: '1500px',
        height: '700px',
        maxHeight: '100vh',

        data: {
          InvoiceID: data?.invoiceID,
          AccountID: data?.accountID,
          Service: data?.service ?? data?.Service,
          GenerateInvoice:
            data?.generateInvoice ?? data?.GenerateInvoice
        }

      }
    );

  }

  // =====================================================
  // RECEIPT
  // =====================================================

  receipt(data?: any): void {
    // Existing method kept for compatibility.
  }

  // =====================================================
  // ROUTING
  // =====================================================

  changeLocation(): void {

    const currentRoute = this.router.url;

    this.router.navigateByUrl(
      '/',
      { skipLocationChange: true }
    ).then(() => {

      this.router.navigateByUrl(currentRoute);

    });

  }

  showSuccess(): void {

    this.messageSuccess = false;

    this.changeLocation();

  }

  goToAttachement(): void {

    this.router.navigateByUrl(
      '/dashboard/billing/billingTransaction'
    );

  }

}
