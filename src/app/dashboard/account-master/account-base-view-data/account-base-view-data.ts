import { CommonModule } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogRef
} from '@angular/material/dialog';

@Component({
  selector: 'app-account-base-view-data',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './account-base-view-data.html',
  styleUrl: './account-base-view-data.scss',
})
export class AccountBaseViewData implements OnInit {

  accountDetail: any = {};

  constructor(
    private dialogRef: MatDialogRef<AccountBaseViewData>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {}

  ngOnInit(): void {
    // Supports either a direct account object or wrapped API response
    const response = this.data;

    this.accountDetail =
      response?.ataNew?.[0] ??
      response?.newAccount?.[0] ??
      response?.accountDetail ??
      response?.data?.[0] ??
      response?.data ??
      response ??
      {};

    // Make sure arrays are always safe to use in the HTML
    this.accountDetail.producerDetail =
      Array.isArray(this.accountDetail.producerDetail)
        ? this.accountDetail.producerDetail
        : [];

    this.accountDetail.agentDetail =
      Array.isArray(this.accountDetail.agentDetail)
        ? this.accountDetail.agentDetail
        : [];
  }

  close(): void {
    this.dialogRef.close();
  }

  editAccount(): void {
    this.dialogRef.close({
      edit: true,
      accountID: this.accountDetail?.accountID
    });
  }

  get agentName(): string {
    const agent = this.accountDetail?.agentDetail?.find(
      (item: any) =>
        String(item.agentID) === String(this.accountDetail?.refferedBy)
    );

    return agent?.agentName || '-';
  }
}