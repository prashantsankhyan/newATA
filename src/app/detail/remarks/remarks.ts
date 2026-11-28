import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AllApiService } from '../../_service/all-api.service';
import { ApiUrl } from '../../_core/apiUrl';
import { AddEditRemarks } from './add-edit-remarks/add-edit-remarks';

@Component({
  selector: 'app-remarks',
    imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './remarks.html',
  styleUrl: './remarks.scss',
})
export class Remarks {
 

  showSpiner = false;

  listOfAllFatchData: any[] = [];
  remarks: any[] = [];

  accountId: any;
  QuoteId: any;
  PolicyId: any;
  EndorsementId: any;
  userName: any;
searchText: string = '';
  constructor(
    private dialog: MatDialog,
    private router: Router,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');
    this.PolicyId = localStorage.getItem('PolicyId');
    this.EndorsementId = localStorage.getItem('EndorsementId');
    this.QuoteId = localStorage.getItem('QuoteId');
    this.userName = sessionStorage.getItem('UserName');

    this.getListOfRemakrs();
  }

  // GET VEHICLE LIST
 

getListOfRemakrs(): void {

  const quoteId = Number(this.QuoteId || 0);
  const policyId = Number(this.PolicyId || 0);
  const endorsementId = Number(this.EndorsementId || 0);

  // Check all three IDs
  if (
    quoteId === 0 &&
    policyId === 0 &&
    endorsementId === 0
  ) {

    console.warn('All IDs are null or zero. API not called.');

    this.remarks = [];
    this.showSpiner = false;

    return;
  }

  this.showSpiner = true;

  this.http.getAllDataByThreId(
    ApiUrl.GetAllNewRemarkDetailByQuoteIDandPolicyIDandEndorsementId,
    quoteId,
    policyId,
    endorsementId
  ).subscribe({

    next: (res: any) => {

      console.log('Remarks API Response:', res);

      this.ngZone.run(() => {

        this.remarks = Array.isArray(res?.remarks)
          ? res.remarks
          : [];

        console.log('Remarks displayed:', this.remarks);

        this.showSpiner = false;
        this.cdr.detectChanges();

      });

    },

    error: (err: any) => {

      console.error('Remarks API Error:', err);

      this.ngZone.run(() => {

        this.remarks = [];
        this.showSpiner = false;
        this.cdr.detectChanges();

      });

    }

  });

}


  
get filteredRemakrs(): any[] {

  const search = this.searchText.toLowerCase().trim();

  if (!search) {
    return this.remarks;
  }

  return this.remarks.filter((r: any) =>
    [
      r.remarkId,
      r.quoteId,
      r.policyId,
      r.endorsementId,
      r.remarksDetails,
      r.enteredBy,
      r.enteredDateTime
    ].some(value =>
      String(value ?? '').toLowerCase().includes(search)
    )
  );

}

  // OPEN ADD / EDIT DIALOG
 
addEditRemarks(data?: any): void {

  const dialogRef = this.dialog.open(
    AddEditRemarks,
    {
      width: '700px',
      maxWidth: '95vw',
      maxHeight: '95vh',
      disableClose: true,

      data: data ? {

        ...data,

        // Remark ID (for edit)
        remarkId: data.remarkId ?? data.RemarkId ?? 0,

        // Quote ID
        quoteId: data.quoteId ?? data.QuoteId ?? Number(this.QuoteId || 0),

        // Policy ID
        policyId: data.policyId ?? data.PolicyId ?? Number(this.PolicyId || 0),

        // Endorsement ID
        endorsementId: data.endorsementId ?? data.EndorsementId ?? Number(this.EndorsementId || 0),

        // Remark Details
        remarksDetails: data.remarksDetails ?? data.RemarksDetails ?? '',

        // Entered By
        enteredBy: data.enteredBy ?? data.EnteredBy ?? this.userName

      } : {

        remarkId: 0,
        quoteId: Number(this.QuoteId || 0),
        policyId: Number(this.PolicyId || 0),
        endorsementId: Number(this.EndorsementId || 0),
        remarksDetails: '',
        enteredBy: this.userName

      }

    }
  );

  dialogRef.afterClosed().subscribe(result => {

    console.log('Remarks Dialog Result:', result);

    if (result?.success || result === true) {
      this.getListOfRemakrs();
    }

  });

}


  // ATTACHMENT NAVIGATION
  attachementQuote(data: any): void {

    const quoteID = Number(
      data?.quoteID ?? data?.QuoteID ?? 0
    );

    if (!quoteID) {
      console.error('Invalid QuoteID:', data);
      return;
    }

    this.router.navigate(
      ['/accountRelatedMaster/Quotes/quotesAttachment'],
      {
        queryParams: { quoteID }
      }
    );

  }

  goToDetails(data: any): void {
    console.log('Selected Vehicle:', data);
  }

}
