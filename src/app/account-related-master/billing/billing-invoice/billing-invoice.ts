import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog'
import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormsModule } from '@angular/forms';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-billing-invoice',
  imports: [ CommonModule,
        MaterialModule,
        RouterModule,
        FormsModule,],
  templateUrl: './billing-invoice.html',
  styleUrl: './billing-invoice.scss',
})
export class BillingInvoice {
  accountId:any;
  invoiceId:any;
  getAllData:any[]=[];
 constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
     private fb: FormBuilder,
  
      private http: AllApiService,
  
      private cdr: ChangeDetectorRef,
  private ngZone: NgZone,
  ) {}

  ngOnInit(): void {
     this.accountId = this.data?.AccountID;
     this.invoiceId = this.data?.InvoiceID
     this.getAllInvoiceBill();

   

  }

    getAllInvoiceBill(): void {
      this.http
        .getAllDataByTwoId(
          ApiUrl.billInvoice,
          this.accountId,this.invoiceId
        )
        .subscribe({
  
          next: (data: any) => {
  
            console.log('Transaction API Response:', data);
  
            // API response property is ataNew
            this.getAllData = data?.ataNew || [];
  
           
  
            this.cdr.detectChanges();
  
          },
  
          error: (error: any) => {
  
            console.error('Transaction API Error:', error);
  
           
  
            this.cdr.detectChanges();
  
          }
  
        });
  
    }


}
