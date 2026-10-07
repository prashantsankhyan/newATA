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
  MatDialog,
  MatDialogRef
} from '@angular/material/dialog';

import {
  ActivatedRoute,
  Router,
  RouterModule
} from '@angular/router';
import { AllApiService } from '../../../../../_service/all-api.service';
import { ApiUrl } from '../../../../../_core/apiUrl';



@Component({
  selector: 'app-add-submission-attachment',
  imports: [ CommonModule,
    ReactiveFormsModule,
    RouterModule],
  templateUrl: './add-submission-attachment.html',
  styleUrl: './add-submission-attachment.scss',
})
export class AddSubmissionAttachment {

  addEditAttachmentForm!: FormGroup;

  submit = false;

  accountId: any;

  FileDisplay!: string | ArrayBuffer;

  files: FileList | null = null;

  file: File | null = null;

  listOfAllFolder: any[] = [];

  fileName = '';

  showFiv = true;

  userPermission: any;

  name = '';

  detail = '';

  myFile: File[] = [];

  saveButtonShow = true;

  userName: any;

  AccountName: any;

  teamName: any;

  isDragOver = false;

  selectedFile: File | null = null;
 submissionId:any;

constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: { submissionId: number },

    private fb: FormBuilder,
    private http: AllApiService,
    private cRouter: ActivatedRoute,
    private router: Router,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<AddSubmissionAttachment>
  ) {}


  // =====================================================
  // INIT
  // =====================================================

    ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');
    this.teamName = localStorage.getItem('teamName');
    this.userName = sessionStorage.getItem('UserName');
    this.AccountName = localStorage.getItem('AccountName');

    // Get Submission ID from dialog data
    this.submissionId = Number(this.data?.submissionId);

    console.log('Dialog data:', this.data);
    console.log('Dialog Submission ID:', this.submissionId);

    this.makeForm();

    this.getAllFileDetail();
  }


  // =====================================================
  // FORM
  // =====================================================

makeForm(): void {

  this.addEditAttachmentForm = this.fb.group({

    abc: [
      [],
      Validators.required
    ],

    SubmissionID: [
      this.submissionId,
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

  console.log(
    'Form SubmissionID:',
    this.addEditAttachmentForm.get('SubmissionID')?.value
  );
}


  // =====================================================
  // FORM CONTROLS
  // =====================================================

  get productForm() {

    return this.addEditAttachmentForm.controls;

  }


  get f() {

    return this.addEditAttachmentForm.controls;

  }


  // =====================================================
  // GET FOLDER DATA
  // =====================================================

  getAllFileDetail(): void {

    this.http
      .getAllData(ApiUrl.getAgentOpitment)
      .subscribe({

        next: (data: any) => {

          this.listOfAllFolder =
            data?.Folders || [];

        },

        error: (error) => {

          console.error(
            'getAllFileDetail error:',
            error
          );

          this.listOfAllFolder = [];

        }

      });

  }


  // =====================================================
  // DRAG OVER
  // =====================================================

  onDragOver(event: DragEvent): void {

    event.preventDefault();

    event.stopPropagation();

    this.isDragOver = true;

  }


  // =====================================================
  // DRAG LEAVE
  // =====================================================

  onDragLeave(event: DragEvent): void {

    event.preventDefault();

    event.stopPropagation();

    this.isDragOver = false;

  }


  // =====================================================
  // DROP
  // =====================================================

  onDrop(event: DragEvent): void {

    event.preventDefault();

    event.stopPropagation();

    this.isDragOver = false;

    const files =
      event.dataTransfer?.files;

    if (
      files &&
      files.length > 0
    ) {

      this.addFiles(files);

    }

  }


  // =====================================================
  // FILE BROWSE
  // =====================================================

  onFileUpload(event: Event): void {

    const input =
      event.target as HTMLInputElement;

    if (
      input.files &&
      input.files.length > 0
    ) {

      this.addFiles(input.files);

    }

  }


  // =====================================================
  // ADD FILES
  // =====================================================

  private addFiles(
    files: FileList
  ): void {

    for (
      let i = 0;
      i < files.length;
      i++
    ) {

      const file =
        files.item(i);

      if (!file) {
        continue;
      }

      this.myFile.push(file);

    }


    // First file for display
    if (this.myFile.length > 0) {

      this.selectedFile =
        this.myFile[0];

      this.file =
        this.myFile[0];

      this.files =
        files;

      this.detail =
        this.selectedFile.name;

    }


    // Update form control
    this.addEditAttachmentForm
      .get('abc')
      ?.setValue(this.myFile);

    this.addEditAttachmentForm
      .get('abc')
      ?.markAsTouched();

    this.addEditAttachmentForm
      .get('abc')
      ?.updateValueAndValidity();


    console.log(
      'Selected files:',
      this.myFile
    );

  }


  // =====================================================
  // SUBMIT
  // =====================================================

  onSubmit(): void {

   
    this.submit = true;

    if (
      this.addEditAttachmentForm.invalid
    ) {

      this.addEditAttachmentForm
        .markAllAsTouched();

      return;

    }


    if (
      !this.myFile ||
      this.myFile.length === 0
    ) {

      this.addEditAttachmentForm
        .get('abc')
        ?.setErrors({
          required: true
        });

      return;

    }


    const productFormData =
      new FormData();


    // ================================================
    // FILES
    // ================================================

    for (
      const file of this.myFile
    ) {

      productFormData.append(
        'abc',
        file,
        file.name
      );

    }


    // ================================================
    // ACCOUNT ID
    // ================================================

    productFormData.append(
      'SubmissionID',
      this.addEditAttachmentForm
        .get('SubmissionID')
        ?.value || ''
    );


    // ================================================
    // DESCRIPTION
    // ================================================

    productFormData.append(
      'Description',
      this.addEditAttachmentForm
        .get('Description')
        ?.value || ''
    );


    // ================================================
    // ENTERED BY
    // ================================================

    productFormData.append(
      'EnteredBy',
      this.addEditAttachmentForm
        .get('EnteredBy')
        ?.value || ''
    );


    console.log(
      'Uploading:',
      this.myFile
    );


    this._addProduct(
      productFormData
    );

  }


  // =====================================================
  // API UPLOAD
  // =====================================================

private _addProduct(productData: FormData): void {

  this.showFiv = false;

  this.http
    .addEditFormData(
      ApiUrl.newUploadSubmissionFile,
      productData
    )
    .subscribe({

      next: (data: any) => {

        console.log('UPLOAD SUCCESS:', data);

        this.dialogRef.close(true);
      },

      error: (error: any) => {

        console.error('UPLOAD ERROR:', error);
        console.error('Status:', error?.status);
        console.error('Error body:', error?.error);
        console.error('URL:', error?.url);

        this.showFiv = true;
      }

    });
    console.log(
  'SubmissionID:',
  this.addEditAttachmentForm.get('SubmissionID')?.value
);

console.log(
  'Description:',
  this.addEditAttachmentForm.get('Description')?.value
);

console.log(
  'EnteredBy:',
  this.addEditAttachmentForm.get('EnteredBy')?.value
);
}


  // =====================================================
  // CLOSE DIALOG
  // =====================================================

  onNoClick1(): void {

    this.dialogRef.close(true);

  }


  // =====================================================
  // REFRESH CURRENT PAGE
  // =====================================================

  changeLocation(): void {

    const currentRoute =
      this.router.url;

    console.log(
      'Current route:',
      currentRoute
    );

    this.router
      .navigateByUrl(
        '/',
        {
          skipLocationChange: true
        }
      )
      .then(() => {

        this.router.navigate([
          currentRoute
        ]);

      });

  }

}
