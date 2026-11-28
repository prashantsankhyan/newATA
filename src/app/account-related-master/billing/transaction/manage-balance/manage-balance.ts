
import { MaterialModule } from '../../../../material.module';
import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, Inject } from '@angular/core';

import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormArray, FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';

import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AllApiService } from '../../../../_service/all-api.service';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-manage-balance',
  imports: [CommonModule,MaterialModule,RouterModule,ReactiveFormsModule,FormsModule],
  templateUrl: './manage-balance.html',
  styleUrl: './manage-balance.scss',
})
export class ManageBalance {
addEditForm!:FormGroup ;
  TransactionID:any;
  OpeningBalance:any;
  reciveBalacne:any;
  submit = false ;
  AccountID=''
  listOfCombineMoveResSubPolicy:any =[];
  listOfPolicyLine:any =[];
  listOfServicePolicy:any =[];

  markedPolicyID ='';
 
  Flag='';
  Id =''

  showPolicyAndService = false;
  toggle = true;
  status = 'Enable';
  userPermission:any ;
  userPermissionList:any =[];
  IsSaveAllowed= true;
  alertMessage =''
 
  dataResponse:any;
  errorMessage ='';
  DateofBirth = new Date()
  DateofHired = new Date();

  messageSuccess = true;
  listTransationCode:any =[]
  InvoiceID:any;
  LoginUserName:any;
  
  constructor( @Inject(MAT_DIALOG_DATA) public data:any,private fb: FormBuilder,private http:AllApiService ,private cRouter:ActivatedRoute, private router:Router ,public dialog: MatDialog,public dialogRef: MatDialogRef<ManageBalance>,) {
  
  }

 ngOnInit(): void {
   this.data;
   this.InvoiceID = this.data.InvoiceID
  this.AccountID = this.data.AccountID;
  this.TransactionID = this.data.TransactionID
  console.log('Manage Balance Data:', this.data);
console.log('InvoiceID:', this.InvoiceID);
console.log('TransactionID:', this.TransactionID);
console.log('AccountID:', this.AccountID)
  this.LoginUserName = localStorage.getItem('LoginUserName');
 
   this.makeForm()
 }


 makeForm(){
   
  this.addEditForm = this.fb.group({
    TransactionID:[this.TransactionID],
    // AccountID:[this.AccountID],
    ReceiveAmount:[''],
    Notes:[''],
    UserName:[this.LoginUserName],

  });
}




onSubmit(): void {

  this.submit = true;

  if (this.addEditForm.invalid) {
    this.addEditForm.markAllAsTouched();
    this.submit = false;
    return;
  }

  const obj: any = {
    ...this.addEditForm.value
  };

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

          // Success
          this.alertMessage = message || 'Amount updated successfully';

          this.messageSuccess = true;
          this.submit = false;

          // Close dialog and send success result
          this.dialogRef.close({
            success: true,
            message: this.alertMessage
          });

        } else {

          // API validation error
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


showSuccess() {

  this.changeLocation()

} 
getService(data:any){

}

error() {

  this.changeLocation()
}
get f() {
  return this.addEditForm.controls;
  
}


onNoClick1(): void {
  this.dialogRef.close();
 
}


changeLocation() {

  // save current route first
  let currentRoute = this.router.url;
  console.log("rute" , currentRoute)
  this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
  this.router.navigate([currentRoute]); // navigate to same route
  }); 
}
}
