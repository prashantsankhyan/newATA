
import { ChangeDetectorRef, Component, NgZone, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';

import { AllApiService } from '../../_service/all-api.service';
import { ApiUrl } from '../../_core/apiUrl';
import { AddEditProducer } from './add-edit-producer/add-edit-producer';
import { DeleteProducer } from './delete-producer/delete-producer';

@Component({
  selector: 'app-producer',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './producer.html',
  styleUrl: './producer.scss'
})
export class Producer implements OnInit {

  listOfProducer: any[] = [];
  searchText = '';

  showSpiner = false;

  constructor(
    private dialog: MatDialog,
    private http: AllApiService,
    private cdr: ChangeDetectorRef,
  private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.getAllProducer();
  }

  // FILTERED PRODUCER LIST
  get filteredProducers(): any[] {

    const search = this.searchText.trim().toLowerCase();

    if (!search) {
      return this.listOfProducer;
    }

    return this.listOfProducer.filter((item: any) => {

      return [
        item.producerID,
        item.fieldName,
        item.assignEmployee,
        item.detail,
        item.enteredDateTime
      ].some(value =>
        String(value ?? '').toLowerCase().includes(search)
      );

    });
  }

 
getAllProducer(): void {

  this.showSpiner = true;

  this.http.getAllData(ApiUrl.getAllProducer).subscribe({

    next: (res: any) => {

      console.log('Producer API Response:', res);

      this.ngZone.run(() => {

        if (
          Number(res?.response) === 1 &&
          Array.isArray(res?.producers)
        ) {

          this.listOfProducer = res.producers.map((item: any) => ({
            producerID: item.producerID ?? 0,
            fieldName: item.fieldName ?? '',
            assignEmployee: item.assignEmployee ?? '',
            detail: item.detail ?? '',
            enteredDateTime: item.enteredDateTime ?? null
          }));

        } else {

          this.listOfProducer = [];

        }

        this.showSpiner = false;

        // Immediately update HTML
        this.cdr.detectChanges();

      });

    },

    error: (err: any) => {

      console.error('Producer API Error:', err);

      this.ngZone.run(() => {

        this.listOfProducer = [];
        this.showSpiner = false;

        this.cdr.detectChanges();

      });

    }

  });

}


  // ADD PRODUCER

addEditProducer(producer: any = null): void {

  const dialogRef = this.dialog.open(AddEditProducer, {
    width: '600px',
    maxWidth: '95vw',
    maxHeight: '90vh',
    data: producer,
    autoFocus: false,
    disableClose: true
  });

  dialogRef.afterClosed().subscribe((result: any) => {

    if (result === true) {

      // Refresh list after successful save/update
      setTimeout(() => {
        this.getAllProducer();
      }, 500);

    }

  });

}


  // EDIT PRODUCER
  editProducer(producer: any, event?: Event): void {

    event?.stopPropagation();

    this.addEditProducer(producer);

  }


deleteProducer(producer: any, event?: Event): void {

  event?.stopPropagation();

  const dialogRef = this.dialog.open(DeleteProducer, {
    width: '400px',
    data: producer,
    autoFocus: false,
    disableClose: true
  });

  dialogRef.afterClosed().subscribe((confirmed: boolean) => {

    if (confirmed) {
      this.callDeleteProducerApi(producer.producerID);
    }

  });

}

callDeleteProducerApi(id: number): void {

  this.showSpiner = true;

  const apiUrl = `${ApiUrl.deleteProducdre}/${id}`;

  this.http.addEditDataDetail(apiUrl, {}).subscribe({

    next: (res: any) => {

      console.log('Delete Response:', res);

      if (Number(res?.response ?? res?.Response) === 1) {

       

        this.getAllProducer();

      } else {

        this.showSpiner = false;
       

      }

    },

    error: (err: any) => {

      console.error('Delete API Error:', err);

      this.showSpiner = false;

      alert(err?.error?.errorMessage || 'Unable to delete producer.');

    }

  });

}



  // REFRESH
  refreshProducer(): void {

    this.searchText = '';
    this.getAllProducer();

  }

}
