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

import { AllApiService } from '../../../_service/all-api.service';
import { ApiUrl } from '../../../_core/apiUrl';

@Component({
  selector: 'app-add-account-attachment',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ],
  templateUrl: './add-account-attachment.html',
  styleUrl: './add-account-attachment.scss'
})
export class AddAccountAttachment implements OnInit {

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


  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: any,

    private fb: FormBuilder,

    private http: AllApiService,

    private cRouter: ActivatedRoute,

    private router: Router,

    public dialog: MatDialog,

    public dialogRef:
      MatDialogRef<AddAccountAttachment>
  ) {}


  // =====================================================
  // INIT
  // =====================================================

  ngOnInit(): void {

    this.accountId =
      localStorage.getItem('AccountID');

    this.teamName =
      localStorage.getItem('teamName');

    this.userName =
      sessionStorage.getItem('UserName');
      alert(this.userName)

    this.AccountName =
      localStorage.getItem('AccountName');

    this.makeForm();

    this.getAllFileDetail();
  }


  // =====================================================
  // FORM
  // =====================================================

  makeForm(): void {

    this.addEditAttachmentForm =
      this.fb.group({

        abc: [
          [],
          Validators.required
        ],

        NewAccountID: [
          this.accountId,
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

    alert('0')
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
      'NewAccountID',
      this.addEditAttachmentForm
        .get('NewAccountID')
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

  private _addProduct(
    productData: FormData
  ): void {

    this.showFiv = false;

    this.http
      .addEditFormData(
        ApiUrl.ulloadnewAccount,
        productData
      )
      .subscribe({

        next: (data: any) => {

          console.log(
            'Upload response:',
            data
          );

          this.changeLocation();

          this.onNoClick1();

        },

        error: (error) => {

          console.error(
            'File upload error:',
            error
          );

          this.showFiv = true;

        }

      });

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