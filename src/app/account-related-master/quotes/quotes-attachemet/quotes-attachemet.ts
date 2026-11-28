import { ChangeDetectorRef, Component } from '@angular/core';
import { MaterialModule } from '../../../material.module';
import { CommonModule } from '@angular/common';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { AddQuotesAttcement } from './add-quotes-attcement/add-quotes-attcement';
import { ApiUrl } from '../../../_core/apiUrl';
import { AllApiService } from '../../../_service/all-api.service';

@Component({
  selector: 'app-quotes-attachemet',
  imports: [MaterialModule,CommonModule],
  templateUrl: './quotes-attachemet.html',
  styleUrl: './quotes-attachemet.scss',
})
export class QuotesAttachemet {
  quoteID: number = 0;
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
  LineName:any;

constructor(
    private dialog: MatDialog, private route: ActivatedRoute,
       private http: AllApiService,
    private router: Router,

    private cdr: ChangeDetectorRef
  ) {}

ngOnInit(): void {
  this.route.queryParams.subscribe(params => {
    this.quoteID = Number(params['quoteID'] || 0);

    console.log('Quote ID:', this.quoteID);
    
    this.LineName = params['LineName'] || '';

    if (this.quoteID > 0) {
      this.getAllFile();
    } else {
      console.error('Invalid QuoteID in URL');
      this.listOfAllFatchData = [];
      this.showSpiner = false;
    }
  });
}


 getAllFile(): void {

  

    this.http
      .getAllDataId(ApiUrl.getFileOfQuoteWithQuote,this.quoteID)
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


addSubmissionData(): void {
  // this.router.navigate([
  //   '/accountRelatedMaster/submission/submissionData'
  // ]);
}
  


   openAddAccountDialog(): void {
  const dialogRef = this.dialog.open(AddQuotesAttcement, {
    width: '650px',
    maxWidth: '95vw',
    maxHeight: '100vh',
    data: {
      quoteID: this.quoteID,
      LineName:this.LineName
    }
  });

  dialogRef.afterClosed().subscribe((result: boolean) => {
    if (result) {
      this.getAllFile();
    }
  });
}
}
