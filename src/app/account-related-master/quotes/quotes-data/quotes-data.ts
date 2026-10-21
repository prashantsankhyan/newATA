import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AddEditSubmission } from '../../submission/add-edit-submission/add-edit-submission';
import { AddEditQuoteData } from './add-edit-quote-data/add-edit-quote-data';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-quotes-data',
    imports: [CommonModule,MaterialModule],
  templateUrl: './quotes-data.html',
  styleUrl: './quotes-data.scss',
})
export class QuotesData {
  showSpiner = true;
  listOfAllFatchData: any[] = [];
  accountId: any;
  listOfQuote:any[] =[];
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

  this.router.navigate(
    ['/accountRelatedMaster/Quotes/quotesAttachment'],
    {
      queryParams: { quoteID }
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
 
}
