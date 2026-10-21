import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { Router } from '@angular/router';

import { AddAccountAttachment } from './add-account-attachment/add-account-attachment';
import { AllApiService } from '../../_service/all-api.service';
import { ApiUrl } from '../../_core/apiUrl';

@Component({
  selector: 'app-account-attachment',
  imports: [
    MaterialModule,
    CommonModule
  ],
  templateUrl: './account-attachment.html',
  styleUrl: './account-attachment.scss',
})
export class AccountAttachment implements OnInit {

  showSpiner = true;

  listOfAllFatchData: any[] = [];

  accountId: any;

  accountName = '';

  MarkedPolicyId: any;

  ChildPolicyID: any;

  IsChildPolicyExist: any;

  EndorsementID: any;

  searchTerm = '';

  teamName: any;

  constructor(
    private http: AllApiService,
    private router: Router,
    public dialog: MatDialog,
    private cdr: ChangeDetectorRef
  ) {

    this.http.listen().subscribe((m: any) => {

      console.log('Refresh event:', m);

      this.getAllFile();

    });

  }


  ngOnInit(): void {

    this.accountId = localStorage.getItem('AccountID');
 

    this.accountName =
      localStorage.getItem('AccountName') || '';

    this.teamName =
      localStorage.getItem('teamName');

    this.getAllFile();

  }


  // =========================================================
  // GET ALL ACCOUNT ATTACHMENTS
  // =========================================================

  getAllFile(): void {

    this.showSpiner = true;

    this.http
      .getAllDataId(ApiUrl.getNewAccountFile,this.accountId)
      .subscribe({

        next: (data: any) => {

          console.log(
            'FULL ATTACHMENT RESPONSE:',
            data
          );


          const attachments =
            data?.attachmentDetail || [];


          // Latest uploaded file first
          attachments.sort(
            (a: any, b: any) =>
              new Date(
                b.enteredDate || 0
              ).getTime()
              -
              new Date(
                a.enteredDate || 0
              ).getTime()
          );


          this.listOfAllFatchData = [
            ...attachments
          ];


          console.log(
            'ATTACHMENT DATA:',
            this.listOfAllFatchData
          );


          this.showSpiner = false;

          this.cdr.detectChanges();

        },

        error: (error: any) => {

          console.error(
            'Get attachment error:',
            error
          );

          this.listOfAllFatchData = [];

          this.showSpiner = false;

          this.cdr.detectChanges();

        }

      });

  }


  // =========================================================
  // SEARCH
  // =========================================================

  get filteredAttachments(): any[] {

    const term =
      (this.searchTerm || '')
        .trim()
        .toLowerCase();


    if (!term) {

      return this.listOfAllFatchData;

    }


    return this.listOfAllFatchData.filter(
      (item: any) => {

        return Object.keys(item).some(
          (key: string) => {

            const value = item[key];


            if (value == null) {

              return false;

            }


            // Date search
            if (key === 'EnteredDate') {

              const date =
                new Date(value);


              const formattedDate =
                ('0' +
                  (date.getMonth() + 1)
                ).slice(-2)
                + '/'
                +
                ('0' +
                  date.getDate()
                ).slice(-2)
                + '/'
                +
                date.getFullYear();


              return formattedDate
                .toLowerCase()
                .includes(term);

            }


            return value
              .toString()
              .toLowerCase()
              .includes(term);

          }
        );

      }
    );

  }


  // =========================================================
  // FORMAT DATE
  // =========================================================

  formatDate(dateValue: any): string {

    if (!dateValue) {

      return '-';

    }


    const date =
      new Date(dateValue);


    if (isNaN(date.getTime())) {

      return '-';

    }


    return (
      ('0' + (date.getMonth() + 1)).slice(-2)
      + '/'
      +
      ('0' + date.getDate()).slice(-2)
      + '/'
      +
      date.getFullYear()
    );

  }


  // =========================================================
  // FORMAT FILE SIZE
  // =========================================================

  formatFileSize(bytes: number): string {

    if (!bytes || bytes === 0) {

      return '0 KB';

    }


    if (bytes < 1024) {

      return bytes + ' B';

    }


    if (bytes < 1024 * 1024) {

      return (
        (bytes / 1024).toFixed(1)
        + ' KB'
      );

    }


    return (
      (bytes / (1024 * 1024)).toFixed(1)
      + ' MB'
    );

  }


  // =========================================================
  // FILE ICON
  // =========================================================

  getFileIcon(fileName: string): string {

    const extension =
      fileName
        ?.split('.')
        .pop()
        ?.toLowerCase();


    switch (extension) {

      case 'pdf':
        return 'bi-file-earmark-pdf';

      case 'doc':
      case 'docx':
        return 'bi-file-earmark-word';

      case 'xls':
      case 'xlsx':
        return 'bi-file-earmark-excel';

      case 'ppt':
      case 'pptx':
        return 'bi-file-earmark-ppt';

      case 'txt':
        return 'bi-file-earmark-text';

      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'bi-file-earmark-image';

      case 'wav':
      case 'mp3':
        return 'bi-file-earmark-music';

      default:
        return 'bi-file-earmark';
    }

  }


  // =========================================================
  // OPEN / DOWNLOAD FILE
  // =========================================================

  onRowClick(file: any): void {

    if (!file?.fileUrl) {

      return;

    }


    const httpsFileUrl =
      file.fileUrl.replace(
        'http://',
        'https://'
      );


    console.log(
      'Opening file:',
      httpsFileUrl
    );


    window.open(
      httpsFileUrl,
      '_blank'
    );

  }


  // =========================================================
  // ADD FILE
  // =========================================================

  openAddAccountDialog(): void {

    const dialogRef =
      this.dialog.open(
        AddAccountAttachment,
        {
          width: '650px',
          maxWidth: '95vw',
          maxHeight: '100vh'
        }
      );


    dialogRef.afterClosed()
      .subscribe((result: any) => {

        if (result) {

          this.getAllFile();

        }

      });

  }


  addSubmissionData(): void {
    // Reserved for future navigation
  }

}