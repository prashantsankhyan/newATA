
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-delete-quote',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './delete-quote.html',
  styleUrl: './delete-quote.scss',
})
export class DeleteQuote {
  isLoading = false;
  alertMessage = '';

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private http: AllApiService,
    private dialogRef: MatDialogRef<DeleteQuote>
  ) {}

  onSubmit(): void {
    const quoteID = Number(this.data?.quoteID);

    if (!quoteID) {
      this.alertMessage = 'Quote ID is required.';
      return;
    }

    this.isLoading = true;
    this.alertMessage = '';

    const payload = {
      QuoteID: quoteID
    };

    console.log('Delete Quote Payload:', payload);

    this.http.addEditDataDetail(
      ApiUrl.deleteQuote,
      payload
    ).subscribe({
      next: (res: any) => {
        console.log('Delete Quote Response:', res);

        this.isLoading = false;

        const response =
          res?.response ??
          res?.Response ??
          res?.data?.response ??
          res?.Data?.Response;

        if (Number(response) === 1) {
          this.dialogRef.close({
            success: true,
            quoteID: quoteID
          });
        } else {
          this.alertMessage =
            res?.errorMessage ??
            res?.ErrorMessage ??
            'Unable to delete quote.';
        }
      },

      error: (err: any) => {
        console.error('Delete Quote API Error:', err);
        this.isLoading = false;

        this.alertMessage =
          err?.error?.errorMessage ??
          err?.error?.ErrorMessage ??
          'Server error occurred while deleting quote.';
      }
    });
  }

  closeModel(): void {
    this.dialogRef.close(false);
  }
}
