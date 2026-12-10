import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';
import { NgxPrintDirective } from 'ngx-print';

@Component({
  selector: 'app-file-of-policy',
  imports: [CommonModule,MaterialModule,MatButtonModule,NgxPrintDirective,FormsModule ,MatMenuModule],
  templateUrl: './file-of-policy.html',
  styleUrl: './file-of-policy.scss',
})
export class FileOfPolicy {
   date: Date = new Date(
  new Date().toLocaleString('en-US', {
    timeZone: 'America/Los_Angeles'
  })
);
showSpiner = true;
  listOfAllFatchData: any[] = [];
  accountId: any;
  listOfPolicy:any[] =[];
  QuoteId:any;
  PolicyId:any
  EndorsementId ='0';
   minimumAnnualOptions: number[] = [];
   agentDetail: any[] = [];
   accountName:any;
    From1 = 'Sarbjit Reynolds';
  From2 = 'sreynolds@atamga.com';
  RE = 'D J Cargo Xpress Inc';
constructor(
   @Inject(MAT_DIALOG_DATA) public data: any, private dialog: MatDialog,private router: Router,
    
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
  ) {}

  
 ngOnInit(): void {
   this.agentDetail = JSON.parse(
    localStorage.getItem('agentDetail') || '[]'
  );

  this.accountName = localStorage.getItem('AccountName');

  this.minimumAnnualOptions = [
    0,
    ...Array.from({ length: 41 }, (_, i) => i + 60)
  ];
  
      this.PolicyId = this.data?.policyID ??
      alert(this.PolicyId)
      this.getlistOfPolicys();
     
    
  }















formatDate(value: any): string {
  if (!value) return 'N/A';

  const date = new Date(value);

  if (isNaN(date.getTime())) return 'N/A';

  return date.toLocaleDateString('en-US', {
    month: '2-digit',
    day: '2-digit',
    year: 'numeric',
    timeZone: 'UTC'
  });
}


getlistOfPolicys(): void {

  this.showSpiner = true;

  this.http
    .getAllDataId(ApiUrl.policyFile,this.PolicyId)
    .subscribe({
      next: (res: any) => {
        console.log('Quote API Response:', res);

        this.ngZone.run(() => {
          this.listOfAllFatchData = Array.isArray(res?.newPolicy)
            ? res.newPolicy
            : [];

          this.listOfPolicy = this.listOfAllFatchData;

          this.showSpiner = false;
          this.cdr.detectChanges();
        });
      },

      error: (err: any) => {
        console.error('Quote API Error:', err);

        this.ngZone.run(() => {
          this.listOfAllFatchData = [];
          this.listOfPolicy = [];
          this.showSpiner = false;
          this.cdr.detectChanges();
        });
      }
    });
}
get triaAmount(): number {
  const premium = Number(this.listOfPolicy[0]?.premium) || 0;
  const triaPercent = Number(this.listOfPolicy[0]?.tria) || 0;

  return (premium * triaPercent) / 100;
}

get totalPremium(): number {
  const p = this.listOfPolicy[0];

  return (
    (Number(p?.premium) || 0) +
    (Number(p?.stampingFee) || 0) +
    (Number(p?.stateTax) || 0) +
    (Number(p?.carrierFee) || 0) +
    (Number(p?.ataFee) || 0) +
    (Number(p?.insuranceFee) || 0) +
    this.triaAmount +
    (Number(p?.flatTRIA) || 0)
  );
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






   
  

 
  



}
