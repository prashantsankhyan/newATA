
import { CommonModule } from '@angular/common';
import {
  ChangeDetectorRef,
  Component,
  Inject,
  NgZone,
  OnInit
} from '@angular/core';

import { MaterialModule } from '../../../../material.module';
import { RouterModule } from '@angular/router';

import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-add-edit-vehicle',
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-edit-vehicle.html',
  styleUrl: './add-edit-vehicle.scss',
})
export class AddEditVehicle implements OnInit {

  showSpiner = false;
  submit = false;
  isLoading = false;

  accountId: any;
  userName: any;
  AccountName: any;

  alertMessage = '';

  detailsForm!: FormGroup;

  QuoteId: any;
  PolicyId: any;
  EndorsementId: any;
  VehicleId = 0;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AddEditVehicle>
  ) {}

  // INITIALIZE
  ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');
    this.AccountName = localStorage.getItem('AccountName');
    this.userName = sessionStorage.getItem('UserName');

    this.PolicyId = localStorage.getItem('PolicyId');
    this.EndorsementId = localStorage.getItem('EndorsementId');
    this.QuoteId = localStorage.getItem('QuoteId');

    this.VehicleId = Number(
      this.data?.vehicleId ??
      this.data?.VehicleId ??
      0
    );

    this.makeForm();

    // EDIT VEHICLE
    if (this.VehicleId > 0) {

      this.detailsForm.patchValue({

        VehicleId: this.VehicleId,

        QuoteId:
          this.data?.quoteId ??
          this.data?.QuoteId ??
          this.QuoteId,

        PolicyId:
          this.data?.policyId ??
          this.data?.PolicyId ??
          this.PolicyId,

        EndorsementId:
          this.data?.endorsementId ??
          this.data?.EndorsementId ??
          this.EndorsementId,

        Model: this.data?.model ?? this.data?.Model ?? '',
        Year: this.data?.year ?? this.data?.Year ?? null,
        Make: this.data?.make ?? this.data?.Make ?? '',
        BodyType: this.data?.bodyType ?? this.data?.BodyType ?? null,

        VinNumber:
          this.data?.vinNumber ??
          this.data?.VinNumber ??
          '',

          VehicleValue:this.data?.vehicleValue ??
          this.data?.VehicleValue??
          '',
        EnteredBy:
          this.data?.enteredBy ??
          this.data?.EnteredBy ??
          this.userName

      });

    }

  }

  // CREATE FORM
  makeForm(): void {

    this.detailsForm = this.fb.group({

      VehicleId: [this.VehicleId],

      QuoteId: [this.QuoteId],
      PolicyId: [this.PolicyId],
      EndorsementId: [this.EndorsementId],

      Model: [''],
      Year: [null],
      Make: [''],
      BodyType: [null],

      VinNumber: [''],
      VehicleValue:[''],

      EnteredBy: [this.userName || '']

    });

  }

  // SAVE VEHICLE
  onSubmit(): void {

    this.submit = true;

    if (this.detailsForm.invalid) {

      this.detailsForm.markAllAsTouched();
      return;

    }

    this.showSpiner = true;

    const payload = {

      ...this.detailsForm.getRawValue(),

      VehicleId: Number(this.VehicleId || 0)

    };

    console.log('Vehicle Save Payload:', payload);

    this.http.addEditData(
      ApiUrl.VehiceAddManula,
      payload
    ).subscribe({

      next: (res: any) => {

        this.ngZone.run(() => {

          console.log('Vehicle Save Response:', res);

          this.showSpiner = false;

          // Check API failure
          if (
            res?.success === false ||
            res?.response === 0
          ) {

            this.snackBar.open(
              res?.message ||
              res?.errorMessage ||
              'Vehicle save failed',
              'Close',
              { duration: 3000 }
            );

            this.cdr.detectChanges();
            return;

          }

          this.snackBar.open(
            res?.message ||
            (this.isEditMode
              ? 'Vehicle updated successfully'
              : 'Vehicle added successfully'),
            'Close',
            { duration: 3000 }
          );

          // CLOSE DIALOG AND REFRESH PARENT
          this.dialogRef.close({
            success: true,
            vehicleId: this.VehicleId,
            action: this.isEditMode ? 'update' : 'add'
          });

          this.cdr.detectChanges();

        });

      },

      error: (err: any) => {

        this.ngZone.run(() => {

          this.showSpiner = false;

          console.error('Vehicle Save Error:', err);

          this.snackBar.open(
            err?.error?.message ||
            err?.error?.errorMessage ||
            'Failed to save vehicle',
            'Close',
            { duration: 3000 }
          );

          this.cdr.detectChanges();

        });

      }

    });

  }
  onCancel(): void {
  this.dialogRef.close(false);
}

  // EDIT MODE
  get isEditMode(): boolean {

    return this.VehicleId > 0;

  }

  get f() {

    return this.detailsForm.controls;

  }

}
