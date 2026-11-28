import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject, NgZone, OnInit } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { RouterModule } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../../_service/all-api.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-add-vehicle-by-excel',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-vehicle-by-excel.html',
  styleUrl: './add-vehicle-by-excel.scss'
})
export class AddVehicleByExcel implements OnInit {

  // =========================================
  // FLAGS
  // =========================================

  showSpiner = false;
  submit = false;
  isLoading = false;
  isUploading = false;

  // =========================================
  // ACCOUNT / USER
  // =========================================

  accountId: string | null = null;
  userName: string | null = null;
  AccountName: string | null = null;

  alertMessage = '';

  // =========================================
  // FORM
  // =========================================

  addEditAttachmentForm!: FormGroup;

  // =========================================
  // IDS
  // =========================================

  QuoteId: string | null = null;
  PolicyId: string | null = null;
  EndorsementId: string | null = null;

  VehicleId = 0;

  // =========================================
  // FILE
  // =========================================

  myFile: File[] = [];
  selectedFile: File | null = null;

  isDragOver = false;
  showFiv = true;

  // =========================================
  // OTHER
  // =========================================

  listOfAllFolder: any[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone,
    private snackBar: MatSnackBar,
    public dialogRef: MatDialogRef<AddVehicleByExcel>
  ) {}

  // =========================================
  // INITIALIZE
  // =========================================

  ngOnInit(): void {

    // -----------------------------------------
    // LOCAL STORAGE
    // -----------------------------------------

   
    this.AccountName = localStorage.getItem('AccountName');

    // -----------------------------------------
    // SESSION STORAGE
    // -----------------------------------------

    this.userName = sessionStorage.getItem('UserName');

    // -----------------------------------------
    // POLICY IDS
    // -----------------------------------------

    this.PolicyId = localStorage.getItem('PolicyId');
    this.EndorsementId = localStorage.getItem('EndorsementId');
    this.QuoteId = localStorage.getItem('QuoteId');

    // -----------------------------------------
    // VEHICLE ID
    // -----------------------------------------

    this.VehicleId = Number(
      this.data?.vehicleId ??
      this.data?.VehicleId ??
      0
    );

    // -----------------------------------------
    // CREATE FORM
    // -----------------------------------------

    this.makeForm();

    console.log('Vehicle Excel Dialog Data:', this.data);
    console.log('VehicleId:', this.VehicleId);
    console.log('PolicyId:', this.PolicyId);
    console.log('QuoteId:', this.QuoteId);
    console.log('EndorsementId:', this.EndorsementId);
    console.log('AccountId:', this.accountId);
  }

  // =========================================
  // CREATE FORM
  // =========================================

  makeForm(): void {

    this.addEditAttachmentForm = this.fb.group({

      VehicleId: [
        this.VehicleId
      ],

      QuoteId: [
        this.QuoteId
      ],

      PolicyId: [
        this.PolicyId
      ],

      EndorsementId: [
        this.EndorsementId
      ],

      abc: [
        [],
        Validators.required
      ],

      EnteredBy: [
        this.userName || ''
      ],

    });

  }

  // =========================================
  // FORM CONTROLS
  // =========================================

  get productForm() {
    return this.addEditAttachmentForm.controls;
  }

  get f() {
    return this.addEditAttachmentForm.controls;
  }

  // =========================================
  // FILE BROWSE
  // =========================================

  onFileUpload(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (!input.files || input.files.length === 0) {
      return;
    }

    this.addFiles(input.files);

    // Allow selecting same file again
    input.value = '';
  }

  // =========================================
  // ADD FILES
  // =========================================

  private addFiles(files: FileList): void {

    for (let i = 0; i < files.length; i++) {

      const file = files.item(i);

      if (!file) {
        continue;
      }

      // ---------------------------------------
      // EXCEL VALIDATION
      // ---------------------------------------

      const isExcel =
        file.name.toLowerCase().endsWith('.xls') ||
        file.name.toLowerCase().endsWith('.xlsx');

      if (!isExcel) {

        this.snackBar.open(
          'Please select an Excel file (.xls or .xlsx).',
          'Close',
          {
            duration: 3000
          }
        );

        continue;
      }

      // ---------------------------------------
      // DUPLICATE CHECK
      // ---------------------------------------

      const alreadyExists = this.myFile.some(
        x =>
          x.name === file.name &&
          x.size === file.size
      );

      if (alreadyExists) {
        continue;
      }

      // ---------------------------------------
      // ADD FILE
      // ---------------------------------------

      this.myFile.push(file);
    }

    this.updateFileControl();
  }

  // =========================================
  // UPDATE FILE CONTROL
  // =========================================

  private updateFileControl(): void {

    this.selectedFile =
      this.myFile.length > 0
        ? this.myFile[0]
        : null;

    const fileControl =
      this.addEditAttachmentForm.get('abc');

    fileControl?.setValue(this.myFile);

    fileControl?.markAsDirty();
    fileControl?.updateValueAndValidity();

    this.cdr.detectChanges();
  }

  // =========================================
  // REMOVE FILE
  // =========================================

  removeFile(index: number, event?: Event): void {

    event?.stopPropagation();

    if (
      index < 0 ||
      index >= this.myFile.length
    ) {
      return;
    }

    this.myFile.splice(index, 1);

    this.updateFileControl();
  }

  // =========================================
  // SUBMIT
  // =========================================

  onSubmit(): void {

    this.submit = true;

    // ---------------------------------------
    // PREVENT DOUBLE SUBMIT
    // ---------------------------------------

    if (this.isUploading) {
      return;
    }

    // ---------------------------------------
    // FILE REQUIRED
    // ---------------------------------------

    if (!this.myFile.length) {

      this.addEditAttachmentForm
        .get('abc')
        ?.setErrors({
          required: true
        });
    }

    // ---------------------------------------
    // FORM VALIDATION
    // ---------------------------------------

    if (this.addEditAttachmentForm.invalid) {

      this.addEditAttachmentForm.markAllAsTouched();

      return;
    }

    // ---------------------------------------
    // GET FORM VALUE
    // ---------------------------------------

    const formValue =
      this.addEditAttachmentForm.getRawValue();

    // ---------------------------------------
    // CREATE FORM DATA
    // ---------------------------------------

    const formData = new FormData();

    // ---------------------------------------
    // FILES
    // ---------------------------------------

    this.myFile.forEach((file: File) => {

      formData.append(
        'abc',
        file,
        file.name
      );

    });

    // ---------------------------------------
    // VEHICLE ID
    // ---------------------------------------

    formData.append(
      'VehicleId',
      String(this.VehicleId || 0)
    );

    // ---------------------------------------
    // POLICY ID
    // ---------------------------------------

    formData.append(
      'PolicyID',
      String(
        formValue.PolicyId ||
        this.PolicyId ||
        ''
      )
    );

    // ---------------------------------------
    // QUOTE ID
    // ---------------------------------------

    formData.append(
      'QuoteId',
      String(
        formValue.QuoteId ||
        this.QuoteId ||
        ''
      )
    );

    // ---------------------------------------
    // ENDORSEMENT ID
    // ---------------------------------------

    formData.append(
      'EndorsementId',
      String(
        formValue.EndorsementId ||
        this.EndorsementId ||
        ''
      )
    );

   

    // ---------------------------------------
    // ENTERED BY
    // ---------------------------------------

    formData.append(
      'EnteredBy',
      String(
        formValue.EnteredBy ||
        this.userName ||
        ''
      )
    );

    // ---------------------------------------
    // ACCOUNT ID
    // ---------------------------------------

    

    // =======================================
    // DEBUG
    // =======================================

    console.log(
      'Vehicle Excel Upload Form Values:',
      formValue
    );

    formData.forEach((value, key) => {

      console.log(
        key,
        value instanceof File
          ? value.name
          : value
      );

    });

    // ---------------------------------------
    // API
    // ---------------------------------------

    this._addProduct(formData);
  }

  // =========================================
  // API UPLOAD
  // =========================================

  private _addProduct(productData: FormData): void {

    this.showFiv = false;
    this.isUploading = true;
    this.isLoading = true;

    this.http
      .addEditDataUpdateAccout(
        ApiUrl.vehilceAddExcel,
        productData,
        'text'
      )
      .subscribe({

        // =====================================
        // SUCCESS
        // =====================================

        next: (response: string) => {

          console.log(
            'Vehicle Excel Upload Response:',
            response
          );

          this.isUploading = false;
          this.isLoading = false;
          this.showFiv = true;

          this.snackBar.open(
            'Vehicle Excel uploaded successfully.',
            'Close',
            {
              duration: 3000
            }
          );

          // -----------------------------------
          // CLOSE DIALOG
          // -----------------------------------

          this.dialogRef.close(true);
        },

        // =====================================
        // ERROR
        // =====================================

        error: (error: any) => {

          console.error(
            'Vehicle Excel Upload Error:',
            {
              status: error?.status,
              message: error?.message,
              response: error?.error,
              url: error?.url
            }
          );

          this.isUploading = false;
          this.isLoading = false;
          this.showFiv = true;

          this.snackBar.open(
            'Vehicle Excel upload failed.',
            'Close',
            {
              duration: 4000
            }
          );

          this.cdr.detectChanges();
        }

      });

  }

  // =========================================
  // CLOSE DIALOG
  // =========================================
onFileDrop(event: DragEvent): void {
  event.preventDefault();
  this.isDragOver = false;

  if (event.dataTransfer?.files?.length) {
    this.addFiles(event.dataTransfer.files);
  }
}
  onNoClick1(): void {

    if (this.isUploading) {
      return;
    }

    this.dialogRef.close(false);
  }
}