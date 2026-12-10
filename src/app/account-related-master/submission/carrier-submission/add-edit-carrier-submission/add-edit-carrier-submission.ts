import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ApiUrl } from '../../../../_core/apiUrl';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../../_service/all-api.service';

@Component({
  selector: 'app-add-edit-carrier-submission',
  imports: [ CommonModule,
    ReactiveFormsModule,
    RouterModule],
  templateUrl: './add-edit-carrier-submission.html',
  styleUrl: './add-edit-carrier-submission.scss',
})
export class AddEditCarrierSubmission {
addEditAttachmentForm!: FormGroup;
 isSubmitting = false;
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
 LineName:any;

constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: { submissionId: number;LineName?: string; },

    private fb: FormBuilder,
    private http: AllApiService,
    private cRouter: ActivatedRoute,
    private router: Router,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<AddEditCarrierSubmission>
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
      this.LineName = this.data?.LineName || '';
  
   

   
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
    abc: [[], Validators.required],
    submissionID: [this.submissionId, Validators.required],
    description: ['', Validators.required],
    enteredBy: [this.userName || '']
  });

  console.log(
    'Form SubmissionID:',
    this.addEditAttachmentForm.get('submissionID')?.value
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
            data?.folders || [];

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

  // Prevent multiple API calls
  if (this.isSubmitting) {
    return;
  }

  this.submit = true;

  if (this.addEditAttachmentForm.invalid) {
    this.addEditAttachmentForm.markAllAsTouched();
    return;
  }

  if (!this.myFile || this.myFile.length === 0) {
    this.addEditAttachmentForm.get('abc')?.setErrors({
      required: true
    });
    return;
  }

  const formValue = this.addEditAttachmentForm.getRawValue();
  const productFormData = new FormData();

  for (const file of this.myFile) {
    productFormData.append('abc', file, file.name);
  }

  productFormData.append(
    'submissionID',
    String(formValue.submissionID)
  );

  productFormData.append(
    'description',
    formValue.description || ''
  );

  productFormData.append(
    'enteredBy',
    formValue.enteredBy || ''
  );

  // Lock submit immediately
  this.isSubmitting = true;
  this.showFiv = false;

  this._addProduct(productFormData);
}



  // =====================================================
  // API UPLOAD
  // =====================================================

private _addProduct(productData: FormData): void {

  this.http
    .addEditFormDataNew(
      ApiUrl.addCarrierSubmission,
      productData
    )
    .subscribe({

      next: (data: any) => {

        console.log('UPLOAD SUCCESS:', data);

        this.isSubmitting = false;
        this.showFiv = true;

        this.dialogRef.close(true);

      },

      error: (error: any) => {

        console.error('UPLOAD ERROR:', error);

        this.isSubmitting = false;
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
