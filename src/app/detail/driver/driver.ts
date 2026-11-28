
import {
  ChangeDetectorRef,
  Component,
  NgZone,
  OnInit
} from '@angular/core';

import { AddEditDriver } from './add-edit-driver/add-edit-driver';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

import { AllApiService } from '../../_service/all-api.service';
import { ApiUrl } from '../../_core/apiUrl';
import { AddDrvierByExcel } from './add-drvier-by-excel/add-drvier-by-excel';

@Component({
  selector: 'app-driver',
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './driver.html',
  styleUrl: './driver.scss',
})
export class Driver implements OnInit {

  showSpiner = false;

  listOfAllFatchData: any[] = [];
  listOfQuote: any[] = [];

  searchText = '';

  accountId: any;
  QuoteId: any;
  PolicyId: any;
  EndorsementId: any;
  userName: any;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  // INITIALIZE
  ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');
    this.PolicyId = localStorage.getItem('PolicyId');
    this.EndorsementId = localStorage.getItem('EndorsementId');
    this.QuoteId = localStorage.getItem('QuoteId');

    this.userName = sessionStorage.getItem('UserName');

    this.getListOfData();

  }

  // GET ALL DRIVERS
  getListOfData(): void {

    this.showSpiner = true;

    this.http.getAllDataByThreId(
      ApiUrl.getAllDriverByAll,
      this.QuoteId,
      this.PolicyId,
      this.EndorsementId
    ).subscribe({

      next: (res: any) => {

        console.log('Driver API Full Response:', res);

        this.ngZone.run(() => {

          const drivers =
            Array.isArray(res?.drivers) ? res.drivers :
            Array.isArray(res?.data?.drivers) ? res.data.drivers :
            Array.isArray(res?.data) ? res.data :
            [];

          this.listOfAllFatchData = [...drivers];

          console.log(
            'All Driver Records:',
            this.listOfAllFatchData
          );

          this.showSpiner = false;

          this.cdr.detectChanges();

        });

      },

      error: (err: any) => {

        console.error('Driver API Error:', err);

        this.ngZone.run(() => {

          this.listOfAllFatchData = [];
          this.listOfQuote = [];

          this.showSpiner = false;

          this.cdr.detectChanges();

        });

      }

    });

  }

  // SEARCH DRIVER
  get filteredDrivers(): any[] {

    const search = this.searchText.toLowerCase().trim();

    if (!search) {
      return this.listOfAllFatchData;
    }

    return this.listOfAllFatchData.filter((driver: any) => {

      return [

        driver.driverName,
        driver.state,
        driver.experience,
        driver.description

      ].some(value =>
        String(value ?? '')
          .toLowerCase()
          .includes(search)
      );

    });

  }

  // ADD / EDIT DRIVER
  openAddAccountDialog(data?: any): void {

    const dialogRef = this.dialog.open(
      AddEditDriver,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '95vh',
        disableClose: true,

        data: data ? {

          ...data,

          driverId: data.driverId ?? data.DriverId,
          quoteId: data.quoteId ?? data.QuoteId,
          policyId: data.policyId ?? data.PolicyId,
          endorsementId: data.endorsementId ?? data.EndorsementId,

          driverName: data.driverName ?? data.DriverName,
          dateOfBirth: data.dateOfBirth ?? data.DateOfBirth,
          state: data.state ?? data.State,
          experience: data.experience ?? data.Experience,
          description: data.description ?? data.Description

        } : {}

      }
    );

    dialogRef.afterClosed().subscribe(result => {

      console.log('Driver Dialog Result:', result);

      if (result?.success || result === true) {

        this.getListOfData();

      }

    });

  }

   addDriverByExcel(data?: any): void {

    const dialogRef = this.dialog.open(
      AddDrvierByExcel,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '95vh',
        disableClose: true,

        data: data ? {

          ...data,

          driverId: data.driverId ?? data.DriverId,
          quoteId: data.quoteId ?? data.QuoteId,
          policyId: data.policyId ?? data.PolicyId,
          endorsementId: data.endorsementId ?? data.EndorsementId,

          driverName: data.driverName ?? data.DriverName,
          dateOfBirth: data.dateOfBirth ?? data.DateOfBirth,
          state: data.state ?? data.State,
          experience: data.experience ?? data.Experience,
          description: data.description ?? data.Description

        } : {}

      }
    );

    dialogRef.afterClosed().subscribe(result => {

      console.log('Driver Dialog Result:', result);

      if (result?.success || result === true) {

        this.getListOfData();

      }

    });

  }

  // CANCEL
  onCancel(): void {
    this.dialog.closeAll();
  }

}
