
import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../../_service/all-api.service';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-add-end-details',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-end-details.html',
  styleUrl: './add-end-details.scss'
})
export class AddEndDetails implements OnInit {

  // =========================================
  // FORM
  // =========================================

  addEditAttachmentForm!: FormGroup;

  submit = false;

  // =========================================
  // VARIABLES
  // =========================================

  policyId: number = 0;

  accountId: any;
  userName: any;
  AccountName: any;
  teamName: any;

  myFile: File[] = [];

  selectedFile: File | null = null;

  isDragOver = false;

  showFiv = true;

  isUploading = false;

  listOfAllFolder: any[] = [];

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: any,

    private fb: FormBuilder,

    private http: AllApiService,

    public dialogRef: MatDialogRef<AddEndDetails>
  ) {}

  // =========================================
  // INIT
  // =========================================

  ngOnInit(): void {

    this.policyId = Number(this.data?.policyId || 0);

    this.accountId = localStorage.getItem('AccountID');

    this.teamName = localStorage.getItem('teamName');

    this.userName = sessionStorage.getItem('UserName');

    this.AccountName = localStorage.getItem('AccountName');

    this.makeForm();

    this.getAllFileDetail();

  }

  // =========================================
  // FORM
  // =========================================

  makeForm(): void {

    this.addEditAttachmentForm = this.fb.group({

      abc: [
        [],
        Validators.required
      ],

      PolicyID: [
        this.policyId,
        Validators.required
      ],

      EndrosementType: [
        '',
        Validators.required
      ],

      Description: [
        '',
        Validators.required
      ],

      EnteredBy: [
        this.userName || ''
      ]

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
  // GET FOLDER DATA
  // =========================================

  getAllFileDetail(): void {

    this.http
      .getAllData(ApiUrl.getQuoteFile)
      .subscribe({

        next: (data: any) => {

          this.listOfAllFolder = data?.Folders || [];

        },

        error: (error: any) => {

          console.error('getAllFileDetail error:', error);

          this.listOfAllFolder = [];

        }

      });

  }

  // =========================================
  // DRAG OVER
  // =========================================

  onDragOver(event: DragEvent): void {

    event.preventDefault();
    event.stopPropagation();

    this.isDragOver = true;

  }

  // =========================================
  // DRAG LEAVE
  // =========================================

  onDragLeave(event: DragEvent): void {

    event.preventDefault();
    event.stopPropagation();

    this.isDragOver = false;

  }

  // =========================================
  // DROP FILES
  // =========================================

  onDrop(event: DragEvent): void {

    event.preventDefault();
    event.stopPropagation();

    this.isDragOver = false;

    const files = event.dataTransfer?.files;

    if (files && files.length > 0) {

      this.addFiles(files);

    }

  }

  // =========================================
  // FILE BROWSE
  // =========================================

  onFileUpload(event: Event): void {

    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {

      this.addFiles(input.files);

      // Allow selecting the same file again
      input.value = '';

    }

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

      // Avoid duplicate files with same name and size
      const alreadyExists = this.myFile.some(
        x => x.name === file.name && x.size === file.size
      );

      if (!alreadyExists) {

        this.myFile.push(file);

      }

    }

    this.updateFileControl();

  }

  // =========================================
  // UPDATE FILE CONTROL
  // =========================================

  private updateFileControl(): void {

    this.selectedFile = this.myFile.length
      ? this.myFile[0]
      : null;

    this.addEditAttachmentForm
      .get('abc')
      ?.setValue(this.myFile);

    this.addEditAttachmentForm
      .get('abc')
      ?.updateValueAndValidity();

  }

  // =========================================
  // REMOVE FILE
  // =========================================

  removeFile(index: number, event?: Event): void {

    event?.stopPropagation();

    this.myFile.splice(index, 1);

    this.updateFileControl();

  }

  // =========================================
  // SUBMIT
  // =========================================

 
onSubmit(): void {

  this.submit = true;

  if (this.isUploading) {
    return;
  }

  if (this.addEditAttachmentForm.invalid || !this.myFile.length) {

    this.addEditAttachmentForm.markAllAsTouched();

    if (!this.myFile.length) {
      this.addEditAttachmentForm
        .get('abc')
        ?.setErrors({ required: true });
    }

    return;
  }

  const formValue = this.addEditAttachmentForm.getRawValue();

  const formData = new FormData();

  // FILES
  this.myFile.forEach((file: File) => {
    formData.append('abc', file, file.name);
  });

  // POLICY ID
  formData.append('PolicyID', String(this.policyId));

  // ENDORSEMENT TYPE
  formData.append(
    'EndorsmentType',
    String(formValue.EndrosementType)
  );

  // DESCRIPTION
  formData.append(
    'Description',
    String(formValue.Description || '')
  );

  // ENTERED BY
  formData.append(
    'EnteredBy',
    String(formValue.EnteredBy || '')
  );

  // ACCOUNT ID
  formData.append(
    'AccountID',
    String(this.accountId || '')
  );

  // DEBUG
  console.log('Form Values:', formValue);

  formData.forEach((value, key) => {
    console.log(
      key,
      value instanceof File ? value.name : value
    );
  });

  this._addProduct(formData);
}


  // =========================================
  // API UPLOAD
  // =========================================

  private _addProduct(productData: FormData): void {

    this.showFiv = false;

    this.isUploading = true;

    this.http
      .addEditDataUpdateAccout(
        ApiUrl.uploadMultifile,
        productData,
        'text'
      )
      .subscribe({

        next: (response: string) => {

          console.log('Upload response:', response);

          this.isUploading = false;

          this.showFiv = true;

          this.dialogRef.close(true);

        },

        error: (error: any) => {

          console.error('File upload error:', {

            status: error.status,

            message: error.message,

            response: error.error,

            url: error.url

          });

          this.isUploading = false;

          this.showFiv = true;

        }

      });

  }

  // =========================================
  // CLOSE DIALOG
  // =========================================

  onNoClick1(): void {

    this.dialogRef.close(false);

  }

}
