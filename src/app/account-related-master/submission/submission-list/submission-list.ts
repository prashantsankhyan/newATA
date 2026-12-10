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
import { DeleteSubmission } from '../delete-submission/delete-submission';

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
    .getAllDataId(ApiUrl.getNewSubmission,this.accountId)
    .subscribe({
      next: (data: any) => {
        console.log('FULL SUBMISSION RESPONSE:', data);

        // API response uses lowercase/camelCase property names
        const submissions = data?.submission;

        if (
          data?.response !== 1 ||
          !Array.isArray(submissions)
        ) {
          this.listOfAllFatchData = [];
          this.filteredSubmissionList = [];
          this.showSpiner = false;
          this.cdr.detectChanges();
          return;
        }

        this.listOfAllFatchData = submissions.map(
          (submission: any) => {
            const line = submission.lineDetail?.[0] ?? {};
            const carrier = submission.carrierDetail?.[0] ?? {};
            const underCarrier =
              submission.underCarrierDetail?.[0] ?? {};

            return {
              ...submission,

              // BASIC
              SubmissionID: submission.submissionID ?? null,
              AccountID: submission.accountID ?? null,
              CoverageType: submission.coverageType ?? '',
              comment: submission.comment ?? '',
              EnteredBy: submission.enteredBy ?? '',
              EnteredDate: submission.enteredDate ?? null,
              UpdatedBy: submission.updatedBy ?? '',
              Updatedon: submission.updatedon ?? null,

              // DATES
              SubmissionDate: submission.submissionDate ?? null,
              FollowUpDate: submission.followUpDate ?? null,

              // LINE
              LineID: line.id ?? null,
              LineCode: line.lineCode ?? '',
              LineName: line.lineName ?? '',

              // CARRIER
              CarrierID: carrier.id ?? null,
              CarrierName: carrier.carrierName ?? '',
              CarrierNAIC: carrier.naic ?? '',
              CarrierEmail: carrier.emailID ?? '',

              // UNDER CARRIER
              UnderCarrierID: underCarrier.id ?? null,
              UnderCarrierName: underCarrier.address ?? '',
              UnderCarrierNAIC: underCarrier.naic ?? ''
            };
          }
        );

        // Latest submission first
        this.listOfAllFatchData.sort(
          (a: any, b: any) => {
            const dateA = a.SubmissionDate
              ? new Date(a.SubmissionDate).getTime()
              : 0;

            const dateB = b.SubmissionDate
              ? new Date(b.SubmissionDate).getTime()
              : 0;

            return dateB - dateA;
          }
        );

        this.filteredSubmissionList = [
          ...this.listOfAllFatchData
        ];

        console.log(
          'MAPPED SUBMISSIONS:',
          this.listOfAllFatchData
        );

        this.showSpiner = false;
        this.cdr.detectChanges();
      },

      error: (error: any) => {
        console.error('Get submission error:', error);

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

 deleteSubmission(data:any): void {

  const dialogRef = this.dialog.open(
    DeleteSubmission,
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
  
  
// goToSubmission(submissionId: number): void {
//   this.router.navigate(
//     ['/accountRelatedMaster/submission/submissionData'],
//     {
//       queryParams: {
//         SubmissionID: submissionId
//       }
//     }
//   );
// }
goToSubmission(data: any): void {

  this.router.navigate(
    ['/accountRelatedMaster/submission/submissionData'],
    {
      queryParams: {
        SubmissionID: data.submissionID,
        LineCode: data.lineDetail?.[0]?.lineCode || '',
        LineName: data.lineDetail?.[0]?.lineName || ''
      }
    }
  );

}

goToCarrierSubmission(data: any): void {

  this.router.navigate(
    ['/accountRelatedMaster/submission/carrierSubmission'],
    {
      queryParams: {
        SubmissionID: data.submissionID,
        LineCode: data.lineDetail?.[0]?.lineCode || '',
        LineName: data.lineDetail?.[0]?.lineName || ''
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
 

