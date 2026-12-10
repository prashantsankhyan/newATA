import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditPolicy } from './add-edit-policy/add-edit-policy';
import { ApiUrl } from '../../_core/apiUrl';
import { AllApiService } from '../../_service/all-api.service';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../material.module';
import { PolicyStatus } from './policy-status/policy-status';
import { FileOfPolicy } from './file-of-policy/file-of-policy';
import { DeletePolicy } from './delete-policy/delete-policy';


@Component({
  selector: 'app-policy',
  imports: [CommonModule,MaterialModule],
  templateUrl: './policy.html',
  styleUrl: './policy.scss',
})
export class Policy {
  showSpiner = true;
  listOfAllFatchData: any[] = [];
  accountId: any;
  listOfQuote:any[] =[];
  EndorsementId='0';
  QuoteId ='0';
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
      this.clearLocalStorage();

  }




getListOfPolicy(): void {
  const accountId = Number(this.accountId);

  if (!accountId || accountId <= 0) {
    console.error('Invalid Account ID:', this.accountId);
    this.listOfAllFatchData = [];
    this.showSpiner = false;
    return;
  }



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



// addSubmissionData(): void {
//   this.router.navigate([
//     '/accountRelatedMaster/Quotes/quotesAttachment'
//   ]);
// }

attachementPolicy(data: any): void {
  const policyID = Number(data?.policyID ?? data?.policyID ?? 0);

  if (!policyID) {
    console.error('Invalid policyID:', data);
    return;
  }

  this.router.navigate(
    ['/accountRelatedMaster/policy/policyAttachement'],
    {
      queryParams: { policyID }
    }
  );
}

   
   openAddAccountDialog(data:any): void {

    const dialogRef = this.dialog.open(
      AddEditPolicy,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        
       data: {
        policyID:data.policyID
      }
      }
    );

   dialogRef.afterClosed().subscribe(result => {
  if (result?.success) {
   
      this.getListOfPolicy();
  
  }
});
  }

  


polictStatus(data: any): void {

  const dialogRef = this.dialog.open(PolicyStatus, {
    width: '600px',
    maxWidth: '95vw',
    maxHeight: '100vh',

    data: {
      policyID: data.policyID,
      status: data.status
    }
  });

  dialogRef.afterClosed().subscribe((result: any) => {

    if (!result?.success) {
      return;
    }

    // Update selected policy immediately
    this.listOfAllFatchData = this.listOfAllFatchData.map(
      (item: any) => {

        if (
          Number(item.policyID) === Number(result.policyID)
        ) {
          return {
            ...item,
            status: result.status
          };
        }

        return item;

      }
    );

    // Refresh latest data from database
    this.getListOfPolicy();

  });

}


fileData(data: any): void {

  const dialogRef = this.dialog.open(FileOfPolicy, {
  width: '95vw',
    maxWidth: '1400px',
    height: '90vh',
    maxHeight: '95vh',

    data: {
      policyID: data.policyID,
      
    }
  });

  dialogRef.afterClosed().subscribe((result: any) => {

    if (!result?.success) {
      return;
    }

    // Update selected policy immediately
    this.listOfAllFatchData = this.listOfAllFatchData.map(
      (item: any) => {

        if (
          Number(item.policyID) === Number(result.policyID)
        ) {
          return {
            ...item,
            status: result.status
          };
        }

        return item;

      }
    );

    // Refresh latest data from database
    this.getListOfPolicy();

  });

}
 deletePolicy(data:any): void {
  
    const dialogRef = this.dialog.open(
      DeletePolicy,
      {
        width: '650px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        data: {
          policyID:data.policyID
        }
      }
    );
  
    dialogRef.afterClosed().subscribe(result => {
  
      if (result) {
        this.getListOfPolicy();
      }
  
    });
  }
 

goToDetails(data: any) {

 
  const lineDetail =
    data?.quoteDetail?.submissionDet?.[0]?.lineDetail;

  localStorage.setItem('PolicyId', data?.policyID?.toString() || '');
  localStorage.setItem('EndorsementId', this.EndorsementId?.toString() || '');
  localStorage.setItem('QuoteId', data.quoteId);

  localStorage.setItem('Quote', 'notMach');
  localStorage.setItem('Policy', 'Policy');
  localStorage.setItem('Endrosement', 'notMach');

  localStorage.setItem('LineName', lineDetail?.lineName || '');

  this.router.navigateByUrl('/detail');
}


clearLocalStorage(){
    localStorage.removeItem('PolicyId');
localStorage.removeItem('EndorsementId');
localStorage.removeItem('QuoteId')
localStorage.removeItem('Quote')
localStorage.removeItem('Policy')
localStorage.removeItem('Endrosement')
localStorage.removeItem('LineName')



  }


 
}
