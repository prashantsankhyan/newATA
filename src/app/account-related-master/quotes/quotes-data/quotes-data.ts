import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditSubmission } from '../../submission/add-edit-submission/add-edit-submission';
import { AddEditQuoteData } from './add-edit-quote-data/add-edit-quote-data';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';
import { QuoteStatus } from './quote-status/quote-status';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { NonAdmited } from '../non-admited/non-admited';
import { Admited } from '../admited/admited';
import { DeleteQuote } from '../delete-quote/delete-quote';

@Component({
  selector: 'app-quotes-data',
    imports: [CommonModule,MaterialModule,MatButtonModule, MatMenuModule],
  templateUrl: './quotes-data.html',
  styleUrl: './quotes-data.scss',
})
export class QuotesData {
  showSpiner = true;
  listOfAllFatchData: any[] = [];
  accountId: any;
  listOfQuote:any[] =[];
  QuoteId:any;
  PolicyId ='0';
  EndorsementId ='0';
constructor(
    private dialog: MatDialog,private router: Router,
    
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
  ) {}

  
 ngOnInit(): void {

    this.accountId =
      localStorage.getItem('AccountID');
      this.getListOfQuotes();
      this.clearLocalStorage();

  }


goToDetails(data:any) {

  const lineDetail = data?.submissionDet?.[0]?.lineDetail;
   localStorage.setItem('PolicyId', this.PolicyId);
  localStorage.setItem('EndorsementId', this.EndorsementId);
  localStorage.setItem('QuoteId', data.quoteID);
  localStorage.setItem('Quote', 'Quote');
  localStorage.setItem('Policy', 'notMach');
  localStorage.setItem('Endrosement', 'notMach');
    localStorage.setItem('LineName', lineDetail?.lineName || '');


  this.router.navigateByUrl('/detail');
}


goToAdmited(data: any) {
  this.setQuoteData(data);

  this.router.navigateByUrl('/admitted');
}

goToNonAdmited(data: any) {
  this.setQuoteData(data);

  this.router.navigateByUrl('/accountRelatedMaster/Quotes/nonAdmitted');
}

private setQuoteData(data: any) {

  const lineDetail = data?.submissionDet?.[0]?.lineDetail;

  const quoteData = {
    quoteID: data?.quoteID,
    accountID: data?.accountID,
    submissionID: data?.submissionID,
    carrierID: data?.carrierID,
    underCarrierID: data?.underCarrierID,
    lineName: lineDetail?.lineName || '',
     carrierName: data?.carrierDet?.[0]?.carrierName || '',
     effectiveDate: data?.effectiveDate,
  expireDate: data?.expireDate,
  state: data?.state,
  premium: data?.premium,
  stampingFee: data?.stampingFee,
  stateTax: data?.stateTax,
  carrierFee: data?.carrierFee,
  ataFee: data?.ataFee,
  insuranceFee: data?.insuranceFee,
  tria: data?.tria,
  flatTRIA: data?.flatTRIA,
  downPayment_1: data?.downPayment_1,
  downPayment_2: data?.downPayment_2
  };

  localStorage.setItem('QuoteData', JSON.stringify(quoteData));

  // Existing values
  localStorage.setItem('PolicyId', this.PolicyId || '');
  localStorage.setItem('EndorsementId', this.EndorsementId || '');
  localStorage.setItem('Quote', 'Quote');
  localStorage.setItem('Policy', 'notMach');
  localStorage.setItem('Endrosement', 'notMach');
}


showNonAdmited(data: any): void {

  const lineDetail = data?.submissionDet?.[0]?.lineDetail;

  const quoteData = {
    quoteID: data?.quoteID,
    accountID: data?.accountID,
    submissionID: data?.submissionID,
    carrierID: data?.carrierID,
    underCarrierID: data?.underCarrierID,
    lineName: lineDetail?.lineName || '',
    carrierName: data?.carrierDet?.[0]?.carrierName || '',
    effectiveDate: data?.effectiveDate,
    expireDate: data?.expireDate,
    state: data?.state,
    premium: data?.premium,
    stampingFee: data?.stampingFee,
    stateTax: data?.stateTax,
    carrierFee: data?.carrierFee,
    ataFee: data?.ataFee,
    insuranceFee: data?.insuranceFee,
    tria: data?.tria,
    flatTRIA: data?.flatTRIA,
    downPayment_1: data?.downPayment_1,
    downPayment_2: data?.downPayment_2
  };

  this.dialog.open(NonAdmited, {
    width: '95vw',
    maxWidth: '1400px',
    height: '90vh',
    maxHeight: '95vh',
    data: quoteData,
    panelClass: 'non-admitted-dialog'
  });
}


showAdmited(data: any): void {

  const lineDetail = data?.submissionDet?.[0]?.lineDetail;

  const quoteData = {
    quoteID: data?.quoteID,
    accountID: data?.accountID,
    submissionID: data?.submissionID,
    carrierID: data?.carrierID,
    underCarrierID: data?.underCarrierID,
    lineName: lineDetail?.lineName || '',
    carrierName: data?.carrierDet?.[0]?.carrierName || '',
    effectiveDate: data?.effectiveDate,
    expireDate: data?.expireDate,
    state: data?.state,
    premium: data?.premium,
    stampingFee: data?.stampingFee,
    stateTax: data?.stateTax,
    carrierFee: data?.carrierFee,
    ataFee: data?.ataFee,
    insuranceFee: data?.insuranceFee,
    tria: data?.tria,
    flatTRIA: data?.flatTRIA,
    downPayment_1: data?.downPayment_1,
    downPayment_2: data?.downPayment_2
  };

  this.dialog.open(Admited, {
    width: '95vw',
    maxWidth: '1400px',
    height: '90vh',
    maxHeight: '95vh',
    data: quoteData,
    panelClass: 'admitted-dialog'
  });
}






getListOfQuotes(): void {
  this.showSpiner = true;

  this.http
    .getAllDataId(ApiUrl.getQuoteByAccountId, this.accountId)
    .subscribe({
      next: (res: any) => {
        console.log('Quote API Response:', res);

        const quotes = Array.isArray(res?.newQuote)
          ? res.newQuote
          : [];

        this.ngZone.run(() => {
          this.listOfAllFatchData =
            (res?.response === 1 || res?.Response === 1)
              ? quotes
              : [];

          this.listOfQuote = this.listOfAllFatchData.flatMap(
            (quote: any) =>
              Array.isArray(quote?.carrierDet)
                ? quote.carrierDet
                : []
          );

          this.showSpiner = false;
          this.cdr.detectChanges();
        });
      },

      error: (err: any) => {
        console.error('Quote API Error:', err);

        this.ngZone.run(() => {
          this.listOfAllFatchData = [];
          this.listOfQuote = [];
          this.showSpiner = false;
          this.cdr.detectChanges();
        });
      }
    });
}

searchText: string = '';

get filteredQuotes(): any[] {
  const search = this.searchText.trim().toLowerCase();

  if (!search) {
    return this.listOfAllFatchData;
  }

  return this.listOfAllFatchData.filter((quote: any) => {
    return this.getSearchableText(quote).includes(search);
  });
}

private getSearchableText(data: any): string {

  if (data === null || data === undefined) {
    return '';
  }

  if (Array.isArray(data)) {
    return data
      .map(item => this.getSearchableText(item))
      .join(' ')
      .toLowerCase();
  }

  if (typeof data === 'object') {

    return Object.entries(data)
      .map(([key, value]) => {

        let result = `${key} `;

        // Search date in USA format also
        if (
          typeof value === 'string' &&
          (
            key.toLowerCase().includes('date') ||
            key.toLowerCase().includes('dob')
          )
        ) {
          const date = new Date(value);

          if (!isNaN(date.getTime())) {
            result += ` ${date.toLocaleDateString('en-US')}`;
          }
        }

        result += ` ${this.getSearchableText(value)}`;

        return result;

      })
      .join(' ')
      .toLowerCase();
  }

  return String(data).toLowerCase();
}

onSearch(event: Event): void {
  this.searchText = (event.target as HTMLInputElement).value;
}



// addSubmissionData(): void {
//   this.router.navigate([
//     '/accountRelatedMaster/Quotes/quotesAttachment'
//   ]);
// }

attachementQuote(data: any): void {
  const quoteID = Number(data?.quoteID ?? data?.QuoteID ?? 0);

  if (!quoteID) {
    console.error('Invalid QuoteID:', data);
    return;
  }

    const lineDetail = data?.submissionDet?.[0]?.lineDetail;

  const LineCode = lineDetail?.lineCode || '';
  const LineName = lineDetail?.lineName || '';
  this.router.navigate(
    ['/accountRelatedMaster/Quotes/quotesAttachment'],
    {
      // queryParams: { quoteID }
      queryParams: {
        quoteID: quoteID,
        LineCode: LineCode,
        LineName: LineName
      }
    }
  );
}

   
   openAddAccountDialog(data:any): void {

    const dialogRef = this.dialog.open(
      AddEditQuoteData,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        
       data: {
        quoteID:data.quoteID
      }
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
         this.getListOfQuotes();
      }

    });
  }

   quoteStatus(data:any): void {

    const dialogRef = this.dialog.open(
      QuoteStatus,
      {
        width: '600px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        
       data: {
        quoteID:data.quoteID
      }
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
         this.getListOfQuotes();
      }

    });
  }
   deleteQuote(data:any): void {
  
    const dialogRef = this.dialog.open(
      DeleteQuote,
      {
        width: '650px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        data: {
          quoteID:data.quoteID
        }
      }
    );
  
    dialogRef.afterClosed().subscribe(result => {
  
      if (result) {
        this.getListOfQuotes();
      }
  
    });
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
