import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ApiUrl } from '../../_core/apiUrl';
import { AllApiService } from '../../_service/all-api.service';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-endrosement',
  imports: [CommonModule,MaterialModule,FormsModule],
  templateUrl: './endrosement.html',
  styleUrl: './endrosement.scss',
})
export class Endrosement {
showSpiner = true;
  listOfAllFatchData: any[] = [];
  accountId: any;
  listOfQuote:any[] =[];
  searchText: string = '';
constructor(
    private dialog: MatDialog,private router: Router,
    
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
  ) {}

  
 ngOnInit(): void {

    this.accountId =
      localStorage.getItem('AccountID');
      this.getListOfPolicy();

  }




getListOfPolicy(): void {
  const accountId = Number(this.accountId);

  if (!accountId || accountId <= 0) {
    console.error('Invalid Account ID:', this.accountId);
    this.listOfAllFatchData = [];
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
            this.listOfAllFatchData = policies.map((policy: any) => ({
              ...policy,

              // Normalize API fields for the HTML table
              policyID: policy.policyID ?? policy.PolicyID ?? 0,
              accountID: policy.accountID ?? policy.AccountID ?? 0,
              quoteId: policy.quoteId ?? policy.QuoteId ?? 0,
              policyNumber: policy.policyNumber ?? policy.PolicyNumber ?? '',
              effectiveDate: policy.effectiveDate ?? policy.EffectiveDate ?? null,
              expireDate: policy.expireDate ?? policy.ExpireDate ?? null,
              carrierID: policy.carrierID ?? policy.CarrierID ?? null,
              underCarrierID: policy.underCarrierID ?? policy.UnderCarrierID ?? null,
              state: policy.state ?? policy.State ?? '',
              premium: policy.premium ?? policy.Premium ?? null
            }));
          } else {
            this.listOfAllFatchData = [];
            console.warn('No policy data found:', res?.errorMessage);
          }

          this.showSpiner = false;
          this.cdr.detectChanges();
        });
      },

      error: (err: any) => {
        this.ngZone.run(() => {
          console.error('Policy API Error:', err);

          this.listOfAllFatchData = [];
          this.showSpiner = false;
          this.cdr.detectChanges();
        });
      }
    });
}

get filteredPolicies(): any[] {

  const search = this.searchText.trim().toLowerCase();

  return this.listOfAllFatchData.filter((policy: any) => {

    // Only Issue policies
    if (policy.status !== 'Issue') {
      return false;
    }

    if (!search) {
      return true;
    }

    const policyName =
      policy.quoteDetail?.submissionDet?.[0]?.lineDetail?.lineName || '';

    const policyNumber = policy.policyNumber || '';

    const carrierName =
      policy.carrierDetail?.carrierName || '';

    const state = policy.state || '';

    const premium = policy.premium ?? '';

    return (
      String(policyName).toLowerCase().includes(search) ||
      String(policyNumber).toLowerCase().includes(search) ||
      String(carrierName).toLowerCase().includes(search) ||
      String(state).toLowerCase().includes(search) ||
      String(premium).toLowerCase().includes(search)
    );

  });
}

// addSubmissionData(): void {
//   this.router.navigate([
//     '/accountRelatedMaster/Quotes/quotesAttachment'
//   ]);
// }


   
 
 

  //  endDetails(data:any): void {
  //   this.router.navigate([
  //     '/accountRelatedMaster/endrosement/endDetails'
  //   ], {
  //     queryParams: { policyId: data.policyID }
  //   },);
  // }
  endDetails(data: any): void {

  const lineDetail = data?.quoteDetail?.submissionDet?.[0]?.lineDetail;

  this.router.navigate(
    ['/accountRelatedMaster/endrosement/endDetails'],
    {
      queryParams: {
        policyId: data.policyID,
        quoteId: data?.quoteDetail?.quoteID,
        lineId: lineDetail?.id,
        lineCode: lineDetail?.lineCode,
        lineName: lineDetail?.lineName
      }
    }
  );
}


}
