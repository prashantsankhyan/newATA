
import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AddEditVehicle } from './add-edit-vehicle/add-edit-vehicle';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';
import { FormsModule } from '@angular/forms';
import { AddVehicleByExcel } from './add-vehicle-by-excel/add-vehicle-by-excel';

@Component({
  selector: 'app-vehicle',
  imports: [CommonModule,FormsModule],
  templateUrl: './vehicle.html',
  styleUrl: './vehicle.scss',
})
export class Vehicle implements OnInit {

  showSpiner = false;

  listOfAllFatchData: any[] = [];
  listOfVehicle: any[] = [];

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

    this.getListOfData();
  }

  // GET VEHICLE LIST
  getListOfData(): void {

    this.showSpiner = true;

    this.http.getAllDataByThreId(
      ApiUrl.getVehicleByAllId,
      this.QuoteId,
      this.PolicyId,
      this.EndorsementId
    ).subscribe({

      next: (res: any) => {

        console.log('Vehicle API Full Response:', res);

        this.ngZone.run(() => {

          // Handle different API response formats
          const vehicles =
            Array.isArray(res) ? res :
            Array.isArray(res?.vehicles) ? res.vehicles :
            Array.isArray(res?.data?.vehicles) ? res.data.vehicles :
            Array.isArray(res?.data) ? res.data :
            Array.isArray(res?.vehicleDetail) ? res.vehicleDetail :
            [];

          this.listOfVehicle = [...vehicles];

          console.log(
            'Vehicle records displayed:',
            this.listOfVehicle
          );

          this.showSpiner = false;
          this.cdr.detectChanges();

        });

      },

      error: (err: any) => {

        console.error('Vehicle List API Error:', err);

        this.ngZone.run(() => {

          this.showSpiner = false;
          this.cdr.detectChanges();

        });

      }

    });

  }

  get filteredVehicles(): any[] {

  const search = this.searchText.toLowerCase().trim();

  if (!search) {
    return this.listOfVehicle;
  }

  return this.listOfVehicle.filter((v: any) =>
    [
      v.year,
      v.make,
      v.model,
      v.vinNumber,
      v.bodyType
    ].some(value =>
      String(value ?? '').toLowerCase().includes(search)
    )
  );

}
  // OPEN ADD / EDIT DIALOG
  openAddAccountDialog(data?: any): void {

    const dialogRef = this.dialog.open(
      AddEditVehicle,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '95vh',
        disableClose: true,

        data: data ? {
          ...data,

          vehicleId: data.vehicleId ?? data.VehicleId,
          quoteId: data.quoteId ?? data.QuoteId,
          policyId: data.policyId ?? data.PolicyId,
          endorsementId: data.endorsementId ?? data.EndorsementId

        } : {}
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      console.log('Vehicle Dialog Result:', result);

      if (result?.success || result === true) {

        // Refresh list after successful save
        this.getListOfData();

      }

    });

  }
  
   addVehicleByExcel(data?: any): void {

    const dialogRef = this.dialog.open(
      AddVehicleByExcel,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '95vh',
        disableClose: true,

        data: data ? {
          ...data,

          vehicleId: data.vehicleId ?? data.VehicleId,
          quoteId: data.quoteId ?? data.QuoteId,
          policyId: data.policyId ?? data.PolicyId,
          endorsementId: data.endorsementId ?? data.EndorsementId

        } : {}
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      console.log('Vehicle Dialog Result:', result);

      if (result?.success || result === true) {

        // Refresh list after successful save
        this.getListOfData();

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
