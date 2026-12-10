
import { MaterialModule } from '../../../../material.module';
import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';

import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef
} from '@angular/material/dialog';

import { AllApiService } from '../../../../_service/all-api.service';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-manage-balance',
  standalone: true,
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule
  ],
  templateUrl: './manage-balance.html',
  styleUrl: './manage-balance.scss',
})
export class ManageBalance implements OnInit {

  addEditForm!: FormGroup;

  TransactionID: any;
  OpeningBalance: any;
  reciveBalacne: any;

  submit = false;

  AccountID = '';

  listOfCombineMoveResSubPolicy: any = [];
  listOfPolicyLine: any = [];
  listOfServicePolicy: any = [];

  markedPolicyID = '';

  Flag = '';
  Id = '';

  showPolicyAndService = false;
  toggle = true;
  status = 'Enable';

  userPermission: any;
  userPermissionList: any = [];

  IsSaveAllowed = true;

  alertMessage = '';

  dataResponse: any;
  errorMessage = '';

  DateofBirth = new Date();
  DateofHired = new Date();

  messageSuccess = true;

  listTransationCode: any = [];

  InvoiceID: any;
  LoginUserName: any;

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder,
    private http: AllApiService,
    private cRouter: ActivatedRoute,
    private router: Router,
    public dialog: MatDialog,
    public dialogRef: MatDialogRef<ManageBalance>
  ) {}

  ngOnInit(): void {

    this.InvoiceID = this.data?.InvoiceID;
    this.AccountID = this.data?.AccountID;
    this.TransactionID = this.data?.TransactionID;

    console.log('Manage Balance Data:', this.data);
    console.log('InvoiceID:', this.InvoiceID);
    console.log('TransactionID:', this.TransactionID);
    console.log('AccountID:', this.AccountID);

    this.LoginUserName = localStorage.getItem('LoginUserName');

    this.makeForm();
  }

  makeForm(): void {

    this.addEditForm = this.fb.group({

      TransactionID: [this.TransactionID],

      ReceiveAmount: ['', [
        Validators.required,
        Validators.min(0.01)
      ]],

      NoteType: ['', Validators.required],

      Notes: [''],

      UserName: [this.LoginUserName]

    });

    // Automatically update Notes when Note Type changes
    this.addEditForm.get('NoteType')?.valueChanges.subscribe(value => {

      const notesControl = this.addEditForm.get('Notes');

      if (value === 'Manual') {

        notesControl?.setValue('');
        notesControl?.setValidators([Validators.required]);

      } else {

        notesControl?.setValue(value || '');
        notesControl?.clearValidators();

      }

      notesControl?.updateValueAndValidity();

    });

  }

  onSubmit(): void {

    this.submit = true;

    if (this.addEditForm.invalid) {

      this.addEditForm.markAllAsTouched();
      return;

    }

    const obj: any = {
      ...this.addEditForm.value
    };

    // Remove NoteType if API does not require it
    delete obj.NoteType;

    if (this.InvoiceID) {
      obj.InvoiceID = this.InvoiceID;
    }

    console.log('Manage Balance Request:', obj);

    this.http.addEditData(ApiUrl.updateReevngAmmount, obj)
      .subscribe({

        next: (data: any) => {

          console.log('Manage Balance Response:', data);

          const response = Number(
            data?.response ?? data?.Response ?? 0
          );

          const message =
            data?.errorMessage ||
            data?.ErrorMessage ||
            '';

          if (response === 1) {

            this.alertMessage = message || 'Amount updated successfully';

            this.messageSuccess = true;
            this.submit = false;

            this.dialogRef.close({
              success: true,
              message: this.alertMessage
            });

          } else {

            this.alertMessage = message || 'Unable to update amount';

            this.messageSuccess = false;
            this.submit = false;

          }

        },

        error: (error: any) => {

          console.error('Manage Balance API Error:', error);

          this.alertMessage =
            error?.error?.errorMessage ||
            error?.error?.ErrorMessage ||
            'Unable to update received amount.';

          this.messageSuccess = false;
          this.submit = false;

        }

      });

  }

  get f() {
    return this.addEditForm.controls;
  }

  showSuccess() {
    this.changeLocation();
  }

  getService(data: any) {}

  error() {
    this.changeLocation();
  }

  onNoClick1(): void {
    this.dialogRef.close();
  }

  changeLocation(): void {

    const currentRoute = this.router.url;

    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentRoute]);
    });

  }

}
