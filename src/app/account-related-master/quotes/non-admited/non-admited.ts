import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone, OnDestroy, OnInit } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';
import { FormsModule } from '@angular/forms';
import { NgxPrintDirective } from 'ngx-print';
@Component({
  selector: 'app-non-admited',
   imports: [CommonModule,MaterialModule,MatButtonModule, MatMenuModule,NgxPrintDirective, FormsModule],
  templateUrl: './non-admited.html',
  styleUrl: './non-admited.scss',
})
export class NonAdmited implements OnInit, OnDestroy {
  
  LineShortName:any;
  // ================= BASIC =================
  date: Date = new Date(
  new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles'
  })
);
  ChildPolicys: any;
  listOfFile: any[] = [];

  city: string = '';
  ChildPolicyName: any;
  ChildPolicyID:any;
  CarrierName: any;
  CarrierAddress: any;
  PolicyType: any;
  Address:any;

  From1 = 'Sarbjit Reynolds';
  From2 = 'sreynolds@atamga.com';
  RE = 'D J Cargo Xpress Inc';
  minimumAnnualOptions: number[] = [];
quoteID!: number;
accountID!: number;
submissionID!: number;
carrierID!: number;
underCarrierID!: number;
lineName: string = '';
agentDetail: any[] = [];
quoteDetail: any = {};
accountName:any;
flatTRIA:any;
tria:any;
constructor(
    
  @Inject(MAT_DIALOG_DATA) public data: any,

  private http: AllApiService,
  private cdr: ChangeDetectorRef,
  private ngZone: NgZone
  ) {}
ngOnInit() {
  this.quoteDetail = this.data || {};
  

  this.agentDetail = JSON.parse(
    localStorage.getItem('agentDetail') || '[]'
  );

  this.accountName = localStorage.getItem('AccountName');

  this.minimumAnnualOptions = [
    0,
    ...Array.from({ length: 41 }, (_, i) => i + 60)
  ];
}
get totalPremium(): number {
  const premium = Number(this.quoteDetail?.premium || 0);

  const stampingFee = Number(this.quoteDetail?.stampingFee || 0);
  const stateTax = Number(this.quoteDetail?.stateTax || 0);
  const carrierFee = Number(this.quoteDetail?.carrierFee || 0);
  const ataFee = Number(this.quoteDetail?.ataFee || 0);
  const insuranceFee = Number(this.quoteDetail?.insuranceFee || 0);

  // TRIA percentage
  const triaPercent = Number(this.quoteDetail?.tria || 0);

  // Flat TRIA amount
  const flatTRIA = Number(this.quoteDetail?.flatTRIA || 0);

  // Calculate TRIA from Premium
  const triaAmount = (premium * triaPercent) / 100;

  return (
    premium +
    stampingFee +
    stateTax +
    carrierFee +
    ataFee +
    insuranceFee +
    triaAmount +
    flatTRIA
  );
}
formatAmount(value: any): string {
  return Number(value || 0).toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
}
ngOnDestroy() {

    localStorage.removeItem('QuoteData');

    localStorage.removeItem('PolicyId');
    localStorage.removeItem('EndorsementId');
    localStorage.removeItem('QuoteId');
    localStorage.removeItem('Quote');
    localStorage.removeItem('Policy');
    localStorage.removeItem('Endrosement');
    localStorage.removeItem('LineName');

    console.log('NonAdmitted page left - localStorage data cleared');
  }

 getDataByAccountId(): void {
  this.http
    .getAllDataId(ApiUrl.getAllNewAccoungById, this.accountID)
    .subscribe({
      next: (res: any) => {
        console.log('Get Account By ID Response:', res);

        const data = res?.newAccount?.[0];

        console.log('Account Data:', data);
      },
      error: (err: any) => {
        console.error('Get Account By ID API Error:', err);
      }
    });
}
}
