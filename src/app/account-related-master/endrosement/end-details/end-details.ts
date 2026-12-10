
import {
  ChangeDetectorRef,
  Component,
  NgZone,
  OnInit
} from '@angular/core';

import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { AddEndDetails } from './add-end-details/add-end-details';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';
import { MaterialModule } from '../../../material.module';
import { EndStatus } from './end-status/end-status';

@Component({
  selector: 'app-end-details',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule
  ],
  templateUrl: './end-details.html',
  styleUrl: './end-details.scss',
})
export class EndDetails implements OnInit {

  showSpiner = false;

  // Original API data
  allEndorsements: any[] = [];

  // Filtered table data
  listOfAllFatchData: any[] = [];

  searchText = '';

  accountId: any;

  policyId: number = 0;
  lineCode:any;
  lineName:any;
quoteId:any;
  constructor(
    private dialog: MatDialog,
    private router: Router,
    private acRoute: ActivatedRoute,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  // =========================================
  // INIT
  // =========================================

  ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');

    this.acRoute.queryParams.subscribe(params => {

      this.policyId = Number(params['policyId'] || 0);
      this.quoteId = params['quoteId'],
       this.lineCode = params['lineCode'];
       this.lineName = params['lineName'];

      console.log('Policy ID:', this.policyId);

      if (this.policyId > 0) {
        this.getListOfEndrosement();
      } else {
        this.allEndorsements = [];
        this.listOfAllFatchData = [];
        this.showSpiner = false;
      }

    });

  }

  // =========================================
  // GET ENDORSEMENT LIST
  // =========================================

  getListOfEndrosement(): void {

    if (!this.policyId) {
      return;
    }

    this.showSpiner = true;

    this.http
      .getAllDataId(
        ApiUrl.endrosementFileGetByPolicyId,
        this.policyId
      )
      .subscribe({

        next: (res: any) => {

          console.log('Endorsement API Response:', res);

          this.ngZone.run(() => {

            if (
              res?.response === 1 &&
              Array.isArray(res?.attachmentDetail)
            ) {

              // Store original API data
              this.allEndorsements = res.attachmentDetail.map(
                (item: any, index: number) => ({

                  ...item,

                  rowNumber: index + 1,

                  endorsementID: item.endorsementID,
                  policyID: item.policyID,

                  endorsementType:
                    item.endorsmentType ??
                    item.EndrosementType ??
                    '',

                  description: item.description ?? '',
                  enteredBy: item.enteredBy ?? '',
                  enteredDate: item.enteredDate ?? null,
                  fileName: item.fileName ?? '',
                  fileUrl: item.fileUrl ?? '',
                  effectiveDate: item.effectiveDate ?? null,
                  status: item.status ?? 'Pending'

                })
              );

            } else {

              this.allEndorsements = [];

            }

            // Apply current search after refreshing API
            this.filterEndorsements();

            this.showSpiner = false;

            this.cdr.detectChanges();

          });

        },

        error: (err: any) => {

          console.error('Endorsement API Error:', err);

          this.ngZone.run(() => {

            this.allEndorsements = [];
            this.listOfAllFatchData = [];

            this.showSpiner = false;

            this.cdr.detectChanges();

          });

        }

      });

  }

  // =========================================
  // SEARCH / FILTER
  // =========================================

  filterEndorsements(): void {

    const search = (this.searchText || '').trim().toLowerCase();

    if (!search) {

      this.listOfAllFatchData = [...this.allEndorsements];

      return;
    }

    this.listOfAllFatchData = this.allEndorsements.filter(
      (item: any) => {

        const endorsementType =
          String(item.endorsementType ?? '').toLowerCase();

        const description =
          String(item.description ?? '').toLowerCase();

        const fileName =
          String(item.fileName ?? '').toLowerCase();

        const enteredBy =
          String(item.enteredBy ?? '').toLowerCase();

        const status =
          String(item.status ?? '').toLowerCase();

        const enteredDate =
          item.enteredDate
            ? new Date(item.enteredDate)
                .toLocaleDateString('en-GB')
                .toLowerCase()
            : '';

        const effectiveDate =
          item.effectiveDate
            ? new Date(item.effectiveDate)
                .toLocaleDateString('en-GB')
                .toLowerCase()
            : '';

        return (
          endorsementType.includes(search) ||
          description.includes(search) ||
          fileName.includes(search) ||
          enteredBy.includes(search) ||
          status.includes(search) ||
          enteredDate.includes(search) ||
          effectiveDate.includes(search)
        );

      }
    );

  }

  // =========================================
  // CLEAR SEARCH
  // =========================================

  clearSearch(): void {

    this.searchText = '';

    this.filterEndorsements();

  }

  // =========================================
  // ADD ENDORSEMENT
  // =========================================

  openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEndDetails,
      {
        width: '700px',
        maxWidth: '95vw',
        maxHeight: '100vh',

        data: {
          policyId: this.policyId
        }

      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result === true) {

        this.getListOfEndrosement();

      }

    });

  }

  // =========================================
  // DOWNLOAD FILE
  // =========================================

  downloadFile(fileUrl: string, fileName: string): void {

    if (!fileUrl) {
      return;
    }

    const link = document.createElement('a');

    link.href = fileUrl;
    link.download = fileName || 'EndorsementFile';

    link.target = '_blank';
    link.rel = 'noopener noreferrer';

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);

  }

  // =========================================
  // CHANGE ENDORSEMENT STATUS
  // =========================================

  endStatus(data: any): void {

    const dialogRef = this.dialog.open(
      EndStatus,
      {
        width: '600px',
        maxWidth: '95vw',
        maxHeight: '100vh',

        data: {
          endorsementID: data.endorsementID,
          status: data.status
        }

      }
    );

    dialogRef.afterClosed().subscribe((result: any) => {

      if (!result?.success) {
        return;
      }

      // Update the correct endorsement using endorsementID
      this.allEndorsements = this.allEndorsements.map(
        (item: any) => {

          if (
            Number(item.endorsementID) ===
            Number(result.endorsementID)
          ) {

            return {
              ...item,
              status: result.status
            };

          }

          return item;

        }
      );

      // Update filtered table
      this.filterEndorsements();

      // Refresh from database
      this.getListOfEndrosement();

    });

  }

  // =========================================
  // NAVIGATION
  // =========================================

 goToDetails(data: any) {
  const lineDetail =
    data?.quoteDetail?.submissionDet?.[0]?.lineDetail;
  localStorage.setItem('PolicyId', data?.policyID);
  localStorage.setItem('EndorsementId', data?.endorsementID);
  localStorage.setItem('QuoteId', this.quoteId);

  localStorage.setItem('Quote', 'notMach');
  localStorage.setItem('Policy', 'notMach');
  localStorage.setItem('Endrosement', 'Endrosement');

  localStorage.setItem('LineName', this.lineName);
   localStorage.setItem('lineCode', this.lineCode);

  this.router.navigateByUrl('/detail');
}

}
