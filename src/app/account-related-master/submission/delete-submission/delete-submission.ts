import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-delete-submission',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-submission.html',
  styleUrl: './delete-submission.scss'
})
export class DeleteSubmission {

  isLoading = false;
  alertMessage = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: AllApiService,
    private dialogRef: MatDialogRef<DeleteSubmission>
  ) {}

  onSubmit(): void {

    const submissionId = Number(
      this.data?.SubmissionID ??
      this.data?.submissionID
    );

    if (!submissionId) {

      this.alertMessage = 'Submission ID is required.';
      return;

    }

    this.isLoading = true;
    this.alertMessage = '';

    const apiUrl =
      `${ApiUrl.deleteSubmission}/${submissionId}`;

    console.log('Delete Submission API:', apiUrl);

    this.http.addEditDataDetail(
      apiUrl,
      {}
    ).subscribe({

      next: (res: any) => {

        console.log('Delete Submission Response:', res);

        this.isLoading = false;

        const response =
          res?.response ??
          res?.Response ??
          res?.data?.response ??
          res?.Data?.Response;

        if (Number(response) === 1) {

          this.dialogRef.close({
            success: true,
            SubmissionID: submissionId
          });

        } else {

          this.alertMessage =
            res?.errorMessage ??
            res?.ErrorMessage ??
            res?.data?.errorMessage ??
            'Unable to delete submission.';

        }

      },

      error: (err: any) => {

        console.error(
          'Delete Submission API Error:',
          err
        );

        this.isLoading = false;

        this.alertMessage =
          err?.error?.errorMessage ??
          err?.error?.ErrorMessage ??
          'Server error occurred while deleting submission.';

      }

    });

  }

  closeModel(): void {
    this.dialogRef.close(false);
  }

}