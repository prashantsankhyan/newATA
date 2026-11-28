
import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { MaterialModule } from '../../../material.module';
import { RouterModule } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-add-edit-producer',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
    RouterModule
  ],
  templateUrl: './add-edit-producer.html',
  styleUrl: './add-edit-producer.scss'
})
export class AddEditProducer {

  accountForm!: FormGroup;

  isLoading = false;
  submit = false;

  userName: string = '';
  ProducerID = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private api: AllApiService,
    private snackBar: MatSnackBar,
    private dialogRef: MatDialogRef<AddEditProducer>
  ) {}

  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    this.userName = sessionStorage.getItem('UserName') || '';

    this.ProducerID = Number(
      this.data?.producerID ??
      this.data?.ProducerID ??
      0
    );

    this.createForm();

    if (this.ProducerID > 0) {
      this.getDataByProducerId();
    }
  }

  // =====================================================
  // CREATE FORM
  // =====================================================

  createForm(): void {

    this.accountForm = this.fb.group({

      producerID: [this.ProducerID],

      fieldName: ['', Validators.required],

      assignEmployee: [''],

      detail: ['']

    });

  }

  // =====================================================
  // GET PRODUCER BY ID
  // =====================================================

  getDataByProducerId(): void {

    if (!this.ProducerID) {
      return;
    }

    this.api.getAllDataId(
      ApiUrl.getProducerById,
      this.ProducerID
    ).subscribe({

      next: (res: any) => {

        console.log('Producer By ID Response:', res);

        const producers = Array.isArray(res?.producers)
          ? res.producers
          : [];

        const producer = producers[0] ?? res?.producer ?? res?.data;

        if (Number(res?.response) !== 1 || !producer) {

          this.snackBar.open(
            'Producer details not found.',
            'Close',
            { duration: 3000 }
          );

          return;
        }

        this.accountForm.patchValue({

          producerID: producer.producerID ?? producer.ProducerID ?? 0,

          fieldName: producer.fieldName ?? producer.FieldName ?? '',

          assignEmployee: producer.assignEmployee ?? producer.AssignEmployee ?? '',

          detail: producer.detail ?? producer.Detail ?? ''

        });

      },

      error: (err: any) => {

        console.error('Get Producer Error:', err);

        this.snackBar.open(
          'Unable to load producer details.',
          'Close',
          { duration: 3000 }
        );

      }

    });

  }

  // =====================================================
  // SAVE / UPDATE PRODUCER
  // =====================================================

  onSubmit(): void {

    if (this.isLoading) {
      return;
    }

    this.submit = true;

    if (this.accountForm.invalid) {

      this.accountForm.markAllAsTouched();

      this.snackBar.open(
        'Please enter Field Name.',
        'Close',
        { duration: 3000 }
      );

      return;
    }

    const formValue = this.accountForm.getRawValue();

    const payload = {

      producerID: Number(formValue.producerID) || 0,

      fieldName: String(formValue.fieldName || '').trim(),

      assignEmployee: String(formValue.assignEmployee || '').trim(),

      detail: String(formValue.detail || '').trim()

    };

    console.log('FINAL PRODUCER PAYLOAD:', payload);

    this.isLoading = true;

    this.api.addEditDataDetail(
      ApiUrl.addProducer,
      payload
    ).subscribe({

      next: (res: any) => {

        console.log('SAVE PRODUCER RESPONSE:', res);

        const response =
          res?.response ??
          res?.data?.response ??
          res?.Response ??
          res?.Data?.Response;

        if (Number(response) === 1) {

          this.snackBar.open(
            payload.producerID > 0
              ? 'Producer updated successfully.'
              : 'Producer saved successfully.',
            'Close',
            {
              duration: 3000,
              horizontalPosition: 'center',
              verticalPosition: 'top',
              panelClass: ['success-snackbar']
            }
          );

          this.dialogRef.close(true);

          return;
        }

        this.isLoading = false;

        this.snackBar.open(
          res?.errorMessage ??
          res?.data?.errorMessage ??
          'Failed to save producer.',
          'Close',
          { duration: 3000 }
        );

      },

      error: (err: any) => {

        console.error('Save Producer API Error:', err);

        this.isLoading = false;

        this.snackBar.open(
          err?.error?.message ??
          err?.error?.errorMessage ??
          err?.error?.title ??
          'Something went wrong while saving producer.',
          'Close',
          { duration: 4000 }
        );

      }

    });

  }

  // =====================================================
  // CLOSE DIALOG
  // =====================================================

  closeModel(): void {

    this.dialogRef.close(false);

  }

  // =====================================================
  // FORM CONTROLS
  // =====================================================

  get f() {
    return this.accountForm.controls;
  }

}
