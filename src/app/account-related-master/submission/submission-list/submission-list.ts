import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { MatDialog } from '@angular/material/dialog';
import { Router, RouterModule, RouterOutlet } from '@angular/router';
import { AddEditSubmission } from '../add-edit-submission/add-edit-submission';
import { AllApiService } from '../../../_service/all-api.service';
import { FormsModule } from '@angular/forms';
import { ApiUrl } from '../../../_core/apiUrl';
import { ConfirmSubmission } from '../confirm-submission/confirm-submission';

@Component({
  selector: 'app-submission-list',
  imports: [
    CommonModule,
      MaterialModule,
    
    RouterModule,
    FormsModule],
  templateUrl: './submission-list.html',
  styleUrl: './submission-list.scss',
})
export class SubmissionList {
 showSpiner = true;

  listOfAllFatchData: any[] = [];

  accountId: any;
  accountName = '';

  MarkedPolicyId: any;
  ChildPolicyID: any;
  IsChildPolicyExist: any;
  EndorsementID: any;

  searchTerm = '';
  teamName: any;
filteredSubmissionList: any[] = [];

  constructor(
    private http: AllApiService,
    private router: Router,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef
  ) {

    this.http.listen().subscribe((m: any) => {

      console.log('Refresh event:', m);

      this.getAllSubmission();

    });

  }


  ngOnInit(): void {

    this.accountId =
      localStorage.getItem('AccountID');

    this.accountName =
      localStorage.getItem('AccountName') || '';

    this.teamName =
      localStorage.getItem('teamName');

    this.getAllSubmission();

  }


  // =========================================================
  // GET ALL SUBMISSIONS
  // =========================================================

 getAllSubmission(): void {

  this.showSpiner = true;

  this.http
    .getAllData(ApiUrl.getAllSubmission)
    .subscribe({

      next: (data: any) => {

        console.log(
          'FULL SUBMISSION RESPONSE:',
          data
        );


        // =====================================================
        // CHECK API RESPONSE
        // =====================================================

        if (
          data?.Response !== 1 ||
          !Array.isArray(data?.Submission)
        ) {

          this.listOfAllFatchData = [];
          this.filteredSubmissionList = [];

          this.showSpiner = false;

          this.cdr.detectChanges();

          return;
        }


        // =====================================================
        // GET SUBMISSION DATA
        // =====================================================

        const submissions = data.Submission;


        // =====================================================
        // PREPARE SUBMISSION DATA
        // =====================================================

        this.listOfAllFatchData =
          submissions.map((submission: any) => {

            const line =
              submission.LineDetail?.[0] || {};

            const carrier =
              submission.CarrierDetail?.[0] || {};

            const underCarrier =
              submission.UnderCarrierDetail?.[0] || {};


            return {

              ...submission,


              // =================================================
              // BASIC
              // =================================================

              SubmissionID:
                submission.SubmissionID ?? null,

              AccountID:
                submission.AccountID ?? null,

              CoverageType:
                submission.CoverageType ?? '',

              comment:
                submission.comment ?? '',

              EnteredBy:
                submission.EnteredBy ?? '',

              EnteredDate:
                submission.EnteredDate ?? null,

              UpdatedBy:
                submission.UpdatedBy ?? '',

              Updatedon:
                submission.Updatedon ?? null,


              // =================================================
              // DATE
              // =================================================

              SubmissionDate:
                submission.SubmissionDate ?? null,

              FollowUpDate:
                submission.FollowUpDate ?? null,


              // =================================================
              // LINE
              // =================================================

              LineID:
                line.ID ?? null,

              LineCode:
                line.LineCode ?? '',

              LineName:
                line.LineName ?? '',


              // =================================================
              // CARRIER
              // =================================================

              CarrierID:
                carrier.ID ?? null,

              CarrierName:
                carrier.CarrierName ?? '',

              CarrierNAIC:
                carrier.NAIC ?? '',

              CarrierEmail:
                carrier.EmailID ?? '',


              // =================================================
              // UNDER CARRIER
              // =================================================

              UnderCarrierID:
                underCarrier.ID ?? null,

              UnderCarrierName:
                underCarrier.Address ?? '',

              UnderCarrierNAIC:
                underCarrier.NAIC ?? ''

            };

          });


        // =====================================================
        // SORT LATEST SUBMISSION FIRST
        // =====================================================

        this.listOfAllFatchData.sort(
          (a: any, b: any) => {

            const dateA =
              a.SubmissionDate
                ? new Date(a.SubmissionDate).getTime()
                : 0;

            const dateB =
              b.SubmissionDate
                ? new Date(b.SubmissionDate).getTime()
                : 0;

            return dateB - dateA;

          }
        );


        // =====================================================
        // INITIAL FILTERED LIST
        // =====================================================

        this.filteredSubmissionList = [
          ...this.listOfAllFatchData
        ];


        // =====================================================
        // LOG
        // =====================================================

        console.log(
          'SUBMISSION DATA:',
          this.listOfAllFatchData
        );


        console.log(
          'FILTERED SUBMISSION DATA:',
          this.filteredSubmissionList
        );


        // =====================================================
        // FINISHED
        // =====================================================

        this.showSpiner = false;

        this.cdr.detectChanges();

      },


      // =====================================================
      // ERROR
      // =====================================================

      error: (error: any) => {

        console.error(
          'Get submission error:',
          error
        );

        this.listOfAllFatchData = [];

        this.filteredSubmissionList = [];

        this.showSpiner = false;

        this.cdr.detectChanges();

      }

    });

}


 onSearch(): void {

  const search = (this.searchTerm || '')
    .trim()
    .toLowerCase();

  if (!search) {
    this.filteredSubmissionList = [
      ...this.listOfAllFatchData
    ];
    return;
  }

  this.filteredSubmissionList = this.listOfAllFatchData.filter(
    (data: any) => {

      const submissionId =
        String(data.SubmissionID ?? '').toLowerCase();

      const lineName =
        String(data.LineName ?? '').toLowerCase();

      const lineCode =
        String(data.LineCode ?? '').toLowerCase();

      const submissionDate =
        data.SubmissionDate
          ? new Date(data.SubmissionDate)
              .toLocaleDateString('en-US')
              .toLowerCase()
          : '';

      const followUpDate =
        data.FollowUpDate
          ? new Date(data.FollowUpDate)
              .toLocaleDateString('en-US')
              .toLowerCase()
          : '';

      const coverageType =
        String(data.CoverageType ?? '').toLowerCase();

      const carrierName =
        String(data.CarrierName ?? '').toLowerCase();

      const underCarrierName =
        String(data.UnderCarrierName ?? '').toLowerCase();

      const comment =
        String(data.comment ?? '').toLowerCase();

      const enteredBy =
        String(data.EnteredBy ?? '').toLowerCase();

      return (
        submissionId.includes(search) ||
        lineName.includes(search) ||
        lineCode.includes(search) ||
        submissionDate.includes(search) ||
        followUpDate.includes(search) ||
        coverageType.includes(search) ||
        carrierName.includes(search) ||
        underCarrierName.includes(search) ||
        comment.includes(search) ||
        enteredBy.includes(search)
      );
    }
  );

  console.log('Search:', search);
  console.log('Filtered:', this.filteredSubmissionList);
}


 openAddAccountDialog(data:any): void {

  const dialogRef = this.dialog.open(
    AddEditSubmission,
    {
      width: '650px',
      maxWidth: '95vw',
      maxHeight: '100vh',
      data: {
        SubmissionID:data.SubmissionID
      }
    }
  );

  dialogRef.afterClosed().subscribe(result => {

    if (result) {
      this.getAllSubmission();
    }

  });
}


 permissionData(data:any): void {

  const dialogRef = this.dialog.open(
    ConfirmSubmission,
      {
    data: {
      SubmissionID: data.SubmissionID,
      specialUpdate: true
    }
  }
  );

  dialogRef.afterClosed().subscribe(result => {

    if (result) {
      this.getAllSubmission();
    }

  });
}
  
  
goToSubmission(submissionId: number): void {
  this.router.navigate(
    ['/accountRelatedMaster/submission/submissionData'],
    {
      queryParams: {
        SubmissionID: submissionId
      }
    }
  );
}

}
  


  //  openAddAccountDialog(): void {

  //   const dialogRef = this.dialog.open(
  //     AddEditSubmission,
  //     {
  //       width: '650px',
  //       maxWidth: '95vw',
  //       maxHeight: '100vh',
        
  //       // disableClose: true
  //     }
  //   );

  //   dialogRef.afterClosed().subscribe(result => {

  //     if (result) {
  //       // this.getAccounts();
  //     }

  //   });
  // }
 

