import { ChangeDetectorRef, Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { AddSubmissionAttachment } from './add-submission-attachment/add-submission-attachment';
import { MaterialModule } from '../../../../material.module';
import { CommonModule } from '@angular/common';
import { AllApiService } from '../../../../_service/all-api.service';
import { ApiUrl } from '../../../../_core/apiUrl';

@Component({
  selector: 'app-submission-attachement',
  imports: [MaterialModule,CommonModule],
  templateUrl: './submission-attachement.html',
  styleUrl: './submission-attachement.scss',
})
export class SubmissionAttachement {
  showSpiner = true;
  submissionId:any;
  listOfAllFatchData: any[] = [];
   searchTerm = '';
   selectedSelections: string[] = [];
fileSelections: string[] = [
  'Applications',
  'Units List',
  'Drivers List',
  'Owner License',
  'Owner MVR',
  'Driver Licenses',
  'MVRs',
  'IFTA',
  'Loss Runs',
  'Account Summary',
  'Accident Reports',
  'Business Search',
  'Carrier Software',
  'CAB Reports'
];

constructor(
    private dialog: MatDialog,private router: Router,private route: ActivatedRoute,
     private http: AllApiService,
    private cdr: ChangeDetectorRef
  ) {}

ngOnInit(): void {

  this.route.queryParams.subscribe(params => {

    console.log('ALL QUERY PARAMS:', params);

    const submissionId = params['SubmissionID'];

    console.log('Raw SubmissionID:', submissionId);

    if (submissionId) {

      this.submissionId = Number(submissionId);

      console.log(
        'Submission ID:',
        this.submissionId
      );

      // ID मिलने के बाद ही data load करें
      this.getSubmissionSelections()
      this.getAllFile();

    } else {

      console.error(
        'SubmissionID is missing from URL'
      );

      this.submissionId = 0;
      this.listOfAllFatchData = [];

    }

  });

}

onSelectionChange(
  event: Event,
  selection: string
): void {

  const checked =
    (event.target as HTMLInputElement).checked;

  if (checked) {

    if (!this.selectedSelections.includes(selection)) {
      this.selectedSelections.push(selection);
    }

  } else {

    this.selectedSelections =
      this.selectedSelections.filter(
        x => x !== selection
      );

  }

  console.log(
    'Selected:',
    this.selectedSelections
  );
}


submitSelections(): void {

  const payload = {
    SubmissionID: Number(this.submissionId),
    SelectedSelections: this.selectedSelections.join(',')
  };

  console.log('POST Payload:', payload);

  this.http
    .addEditDataCheck(
      ApiUrl.addSubmissionSection,
      payload
    )
    .subscribe({

      next: (response: any) => {

        console.log(
          'API Response:',
          response
        );

      },

      error: (error: any) => {

        console.error(
          'API Error:',
          error
        );

      }

    });
}

getSubmissionSelections(): void {

  if (!this.submissionId) {
    console.log('Submission ID not available');
    return;
  }

  console.log(
    'Loading selections for:',
    this.submissionId
  );

  this.http
    .getAllDataId(
      ApiUrl.getSubmissionSection,
      this.submissionId
    )
    .subscribe({

      next: (response: any) => {

        console.log(
          'Submission Selections Response:',
          response
        );

        const saved =
          response?.SubmissionSelections?.[0]
            ?.SelectedSelections;

        if (saved) {

          this.selectedSelections =
            saved
              .split(',')
              .map((x: string) => x.trim())
              .filter((x: string) => x);

        } else {

          this.selectedSelections = [];

        }

        console.log(
          'Selected Selections:',
          this.selectedSelections
        );

        // Force UI update
        this.cdr.detectChanges();

      },

      error: (error: any) => {

        console.error(
          'Get submission selections error:',
          error
        );

        this.selectedSelections = [];

        this.cdr.detectChanges();

      }

    });
}

  // =========================================================
  // GET ALL ACCOUNT ATTACHMENTS
  // =========================================================

  getAllFile(): void {

    this.showSpiner = true;

    this.http
      .getAllData(ApiUrl.NewGetAllSubmissionFile)
      .subscribe({

        next: (data: any) => {

          console.log(
            'FULL ATTACHMENT RESPONSE:',
            data
          );


          const attachments =
            data?.AttachmentDetail || [];


          // Latest uploaded file first
          attachments.sort(
            (a: any, b: any) =>
              new Date(
                b.EnteredDate || 0
              ).getTime()
              -
              new Date(
                a.EnteredDate || 0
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

    if (!file?.FileUrl) {

      return;

    }


    const httpsFileUrl =
      file.FileUrl.replace(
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

  const dialogRef = this.dialog.open(
    AddSubmissionAttachment,
    {
      width: '650px',
      maxWidth: '95vw',
      maxHeight: '100vh',
      data: {
        submissionId: this.submissionId
      }
    }
  );

  dialogRef.afterClosed().subscribe(result => {

    if (result) {

      setTimeout(() => {
        this.getAllFile();
      }, 0);

    }

  });
}
}
