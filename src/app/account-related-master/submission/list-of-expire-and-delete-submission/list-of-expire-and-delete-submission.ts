import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, NgZone } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-list-of-expire-and-delete-submission',
    imports: [CommonModule,MaterialModule,MatButtonModule, MatMenuModule],
  templateUrl: './list-of-expire-and-delete-submission.html',
  styleUrl: './list-of-expire-and-delete-submission.scss',
})
export class ListOfExpireAndDeleteSubmission {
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


















getListOfQuotes(): void {
  this.showSpiner = true;

  this.http
    .getAllDataId(ApiUrl.gelDeleSubmission, this.accountId)
    .subscribe({
      next: (res: any) => {
        console.log('Quote API Response:', res);

        this.ngZone.run(() => {
          this.listOfAllFatchData = Array.isArray(res?.logSubmissions)
            ? res.logSubmissions
            : [];

          this.listOfQuote = this.listOfAllFatchData;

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
