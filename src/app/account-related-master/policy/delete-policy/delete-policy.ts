
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { ApiUrl } from '../../../_core/apiUrl';
import { AllApiService } from '../../../_service/all-api.service';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-delete-policy',
 imports: [CommonModule, FormsModule],
  templateUrl: './delete-policy.html',
  styleUrl: './delete-policy.scss',
})
export class DeletePolicy {

 isLoading = false;
  alertMessage = '';

  deleteBy = '';
  reason = '';
userName:any;
  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: AllApiService,
    private dialogRef: MatDialogRef<DeletePolicy>
  ) {}

  ngOnInit(): void {

    this.userName =
      sessionStorage.getItem('UserName');
       alert(this.userName)

  }

  onSubmit(): void {

     
    const policyID = Number(this.data?.policyID);

    if (!policyID) {
      this.alertMessage = 'Policy ID is required.';
      return;
    }

    this.isLoading = true;
    this.alertMessage = '';

    const payload = {
      policyID: policyID,
      deleteBy: this.userName,
      reason: this.data?.reason ?? ''
    };

    console.log('Delete Policy Payload:', payload);

    this.http.addEditDataDetail(
      ApiUrl.policyDelete,
      payload
    ).subscribe({
      next: (res: any) => {

        console.log('Delete Policy Response:', res);

        this.isLoading = false;

        const response =
          res?.response ??
          res?.Response ??
          res?.data?.response ??
          res?.Data?.Response;

        if (Number(response) === 1) {

          this.dialogRef.close({
            success: true,
            policyID: policyID
          });

        } else {

          this.alertMessage =
            res?.errorMessage ??
            res?.ErrorMessage ??
            'Unable to delete policy.';
        }
      },

      error: (err: any) => {

        console.error('Delete Policy API Error:', err);

        this.isLoading = false;

        this.alertMessage =
          err?.error?.errorMessage ??
          err?.error?.ErrorMessage ??
          'Server error occurred while deleting policy.';
      }
    });
  }

  closeModel(): void {
    this.dialogRef.close(false);
  }
}
