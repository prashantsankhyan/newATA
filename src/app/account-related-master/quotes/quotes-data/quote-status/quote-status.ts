import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AllApiService } from '../../../../_service/all-api.service';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-quote-status',
  imports: [CommonModule, MaterialModule, ReactiveFormsModule, FormsModule],
  templateUrl: './quote-status.html',
  styleUrl: './quote-status.scss',
})
export class QuoteStatus {

  updateForm!: FormGroup;
  submit = false;
  quoteID: any;

  loading = false; // ✅ loader
  

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private snackBar: MatSnackBar,
     private cdr: ChangeDetectorRef, 
    public dialogRef: MatDialogRef<QuoteStatus>
  ) {}

 ngOnInit(): void {
  this.quoteID = this.data?.quoteID;

  this.updateForm = this.fb.group({
    Status: ['', Validators.required]
  });
}


onSubmit(): void {

  this.submit = true;

  if (this.updateForm.invalid) {
    this.updateForm.markAllAsTouched();
    return;
  }

  this.loading = true;

  // Get selected status from form
  const newStatus = this.updateForm.get('Status')?.value;

  console.log('Quote ID:', this.quoteID);
  console.log('Selected Status:', newStatus);

  const url =
    `${ApiUrl.issueQuoteStatus}/${this.quoteID}/${encodeURIComponent(newStatus)}`;

  console.log('API URL:', url);

  this.http.addEditDataATA(url, {}).subscribe({

    next: (res: any) => {

      if (res?.response === 1) {

        this.snackBar.open(
          'Quote status changed successfully',
          'Close',
          { duration: 2000 }
        );

        this.dialogRef.close(true);

      } else {

        this.snackBar.open(
          res?.errorMessage || 'Unable to change status',
          'Close',
          { duration: 3000 }
        );

      }

      this.loading = false;
      this.cdr.detectChanges();

    },

    error: (err: any) => {

      console.error('Change Quote Status Error:', err);

      this.loading = false;

      this.snackBar.open(
        'Server error occurred',
        'Close',
        { duration: 3000 }
      );

      this.cdr.detectChanges();

    }

  });
}


get f() {
  return this.updateForm.controls;
}
  // ❌ CANCEL / CLOSE
  closeModel(): void {
    this.dialogRef.close(false);
  }

}
