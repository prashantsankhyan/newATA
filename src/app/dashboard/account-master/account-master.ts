import { CommonModule } from '@angular/common';
import { Component, ViewChild } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormsModule } from '@angular/forms';
import { AddEditAccountMaster } from './add-edit-account-master/add-edit-account-master';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { Router, RouterLink } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AccountBaseViewData } from './account-base-view-data/account-base-view-data';

@Component({
  selector: 'app-account-master',
  imports: [CommonModule,MaterialModule,FormsModule,MatTooltipModule],
  templateUrl: './account-master.html',
  styleUrl: './account-master.scss',
})
export class AccountMaster {
 displayedColumns: string[] = [
    'index',
    'accountCode',
    'accountName',
    'accountType',
    'phone',
    'status',
    'action'
  ];

  dataSource = new MatTableDataSource<any>([]);

  searchText = '';
  selectedAccountType = '';
  selectedStatus = '';

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(
    private dialog: MatDialog,private router: Router
  ) {}

  openAddAccountDialog(): void {

    const dialogRef = this.dialog.open(
      AddEditAccountMaster,
      {
        width: '18050px',
        maxWidth: '95vw',
        maxHeight: '100vh',
        autoFocus: false,
        disableClose: true
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        this.getAccounts();
      }

    });
  }

  editAccount(account: any): void {

    const dialogRef = this.dialog.open(
      AddEditAccountMaster,
      {
        width: '850px',
        maxWidth: '95vw',
        maxHeight: '90vh',
        data: account,
        autoFocus: false,
        disableClose: true
      }
    );

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        this.getAccounts();
      }

    });
  }

  deleteAccount(account: any): void {

    // Your delete logic
    console.log('Delete:', account);

  }

  applyFilter(): void {

    const search = this.searchText
      .trim()
      .toLowerCase();

    this.dataSource.filterPredicate = (data: any) => {

      const matchesSearch =
        !search ||
        data.accountName?.toLowerCase().includes(search) ||
        data.accountCode?.toLowerCase().includes(search) ||
        data.email?.toLowerCase().includes(search);

      const matchesType =
        !this.selectedAccountType ||
        data.accountType === this.selectedAccountType;

      const matchesStatus =
        !this.selectedStatus ||
        data.status === this.selectedStatus;

      return matchesSearch && matchesType && matchesStatus;
    };

    this.dataSource.filter = search || 'all';

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  clearSearch(): void {

    this.searchText = '';

    this.applyFilter();

  }

  resetFilters(): void {

    this.searchText = '';
    this.selectedAccountType = '';
    this.selectedStatus = '';

    this.applyFilter();

  }
  goToAccountRelatedMaster() {
  this.router.navigate(['./accountRelatedMaster']);
}
  getAccounts(): void {

    // Call your API here

  }


viewAccount(): void {

  this.dialog.open(AccountBaseViewData, {
    width: '800px',
    maxWidth: '95vw',
    maxHeight: '90vh',
    data: {
      // accountId: accountId
    }
  });
}
}
