import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component, HostListener, ViewChild } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { FormsModule } from '@angular/forms';
import { AddEditAccountMaster } from './add-edit-account-master/add-edit-account-master';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { ActivatedRoute, Router } from '@angular/router';
import { MatTooltipModule } from '@angular/material/tooltip';
import { AccountBaseViewData } from './account-base-view-data/account-base-view-data';
import { AllApiService } from '../../_service/all-api.service';
import { ApiUrl } from '../../_core/apiUrl';

@Component({
  selector: 'app-account-master',
  imports: [
    CommonModule,
    MaterialModule,
    FormsModule,
    MatTooltipModule
  ],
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

  showSpiner = true;

  // ===============================
  // ACCOUNT LIST
  // ===============================

  listOfSale: any[] = [];
  originalList: any[] = [];
  hoveredClient: any = null;

hoverLeft = 0;
hoverTop = 0;

private hoverHideTimer: ReturnType<typeof setTimeout> | null = null;

  @ViewChild(MatPaginator)
  paginator!: MatPaginator;

  @ViewChild(MatSort)
  sort!: MatSort;

  constructor(
    private dialog: MatDialog,
    private router: Router,
    private http: AllApiService,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  // ===============================
  // INIT
  // ===============================

  ngOnInit(): void {
     localStorage.removeItem('AccountID');
      localStorage.removeItem('lookUpCode');
      localStorage.removeItem('agentDetail');

    this.searchText =
      localStorage.getItem('AccountName') || '';

    console.log(
      'AccountName:',
      this.searchText
    );

    this.getAllAccount();
  }
  // ===============================
// CLOSE HOVER CARD WHEN CLICKING
// OUTSIDE THE CARD
// ===============================

@HostListener('document:click', ['$event'])
onDocumentClick(event: MouseEvent): void {

  const target =
    event.target as HTMLElement;

  // If click is inside hover card
  if (
    target.closest('.client-hover-card')
  ) {
    return;
  }

  // If click is on client name
  if (
    target.closest('.client-hover-wrapper')
  ) {
    return;
  }

  // Otherwise close
  this.hoveredClient = null;

  this.cdr.detectChanges();
}

  // ===============================
  // GET ALL ACCOUNTS
  // ===============================

 getAllAccount(): void {

  this.http.getAllData(ApiUrl.getAllNewAccount).subscribe({
    next: (res: any) => {
      console.log('Account API Response:', res);

      if (res?.response === 1) {
        this.listOfSale = (res.newAccount || [])
          .filter((account: any) => account.isDeleted !== true)
          .map((account: any) => ({
            ...account,

            // Compatibility with existing HTML bindings
            AccountID: account.accountID,
            LookUpCode: account.lookUpCode,
            AccountName: account.accountName,
            DBA: account.dba,
            AccountType: account.accountType,
            CA: account.ca,
            MC: account.mc,
            RefferedBy: account.refferedBy,
            AgentDetail: (account.agentDetail || []).map((agent: any) => ({
              ...agent,
              AgentID: agent.agentID,
              AgentName: agent.agentName,
              AgencyName: agent.agencyName,
              AgentCode: agent.agentCode,
              PhoneNumber: agent.phoneNumber,
              Email: agent.email,
              Address: agent.address,
              Fax: agent.fax,
              EODate: agent.eoDate
            })),
            TypeofBusiness: account.typeofBusiness,
            BusinessNumber: account.businessNumber,
            EmailAddress: account.emailAddress,
            YearInBusiness: account.yearInBusiness,
            TypeofOperation: account.typeofOperation,
            MailingAddress: account.mailingAddress,
            City: account.city,
            State: account.state,
            Zip: account.zip,
            GaragingAddress: account.garagingAddress,
            GaragingCity: account.garagingCity,
            GaragingState: account.garagingState,
            GaragingZip: account.garagingZip,
            EffectiveDate: account.effectiveDate,
            RadiusType: account.radiusType,
            Radis: account.radis,
            NoOfUnit: account.noOfUnit,
            NoOfDriver: account.noOfDriver,
            PolicyType: account.policyType,
            TaxID: account.taxID,
            ClientContact: account.clientContact,
            EnteredBy: account.enteredBy,
            UpdatedBy: account.updatedBy,
            EnteredDateTime: account.enteredDateTime,
            UpdatedDateTime: account.updatedDateTime,
            IsDeleted: account.isDeleted
          }));

        this.originalList = [...this.listOfSale];

        if (this.searchText) {
          this.applyFilter();
        }
      } else {
        this.listOfSale = [];
        this.originalList = [];
      }

      this.dataSource.data = this.listOfSale;
      this.showSpiner = false;
      this.cdr.detectChanges();
    },

    error: (error: any) => {
      console.error('getAllAccount error:', error);

      this.listOfSale = [];
      this.originalList = [];
      this.dataSource.data = [];

      this.showSpiner = false;
      this.cdr.detectChanges();
    }
  });
}

  // ===============================
  // SEARCH
  // ===============================

 applyFilter(): void {
  const text = (this.searchText || '').trim().toLowerCase();

  if (!text) {
    this.listOfSale = [...this.originalList];
    this.dataSource.data = this.listOfSale;
    return;
  }

  this.listOfSale = this.originalList.filter((item: any) => {
    const searchableText = [
      item.accountName ?? item.AccountName,
      item.lookUpCode ?? item.LookUpCode,
      item.dba ?? item.DBA,
      item.accountType ?? item.AccountType,
      item.emailAddress ?? item.EmailAddress,
      item.businessNumber ?? item.BusinessNumber,
      item.ca ?? item.CA,
      item.mc ?? item.MC,
      item.refferedBy ?? item.RefferedBy,
      item.typeofBusiness ?? item.TypeofBusiness,
      item.yearInBusiness ?? item.YearInBusiness,
      item.typeofOperation ?? item.TypeofOperation,
      item.clientContact ?? item.ClientContact,
      item.garagingAddress ?? item.GaragingAddress,
      item.garagingCity ?? item.GaragingCity,
      item.garagingState ?? item.GaragingState,
      item.garagingZip ?? item.GaragingZip,
      item.mailingAddress ?? item.MailingAddress,
      item.city ?? item.City,
      item.state ?? item.State,
      item.zip ?? item.Zip,
      item.enteredBy ?? item.EnteredBy,
      item.updatedBy ?? item.UpdatedBy,

      // Search agent information
      ...(item.agentDetail ?? item.AgentDetail ?? []).flatMap((agent: any) => [
        agent.agentName ?? agent.AgentName,
        agent.agencyName ?? agent.AgencyName,
        agent.agentCode ?? agent.AgentCode,
        agent.phoneNumber ?? agent.PhoneNumber,
        agent.email ?? agent.Email,
        agent.address ?? agent.Address
      ])
    ]
      .filter((value: any) => value !== null && value !== undefined)
      .join(' ')
      .toLowerCase();

    return searchableText.includes(text);
  });

  this.dataSource.data = this.listOfSale;
}

  // ===============================
  // CLEAR SEARCH
  // ===============================

  clearSearch(): void {

    this.searchText = '';

    this.applyFilter();

  }

  // ===============================
  // RESET FILTERS
  // ===============================

  resetFilters(): void {

    this.searchText = '';
    this.selectedAccountType = '';
    this.selectedStatus = '';

    this.applyFilter();

  }

  // ===============================
  // DATE
  // ===============================

  fixDate(date: string): Date | null {

    if (!date) {
      return null;
    }

    const cleanDate =
      date.replace(/:\d{3}$/, ':000');

    const d = new Date(cleanDate);

    return isNaN(d.getTime())
      ? null
      : d;
  }

  // ===============================
  // ADD / EDIT
  // ===============================

  addEditAccount(account: any = null): void {

    const dialogRef =
      this.dialog.open(
        AddEditAccountMaster,
        {
          width: '1200px',
          maxWidth: '95vw',
          maxHeight: '90vh',
          data: account,
          autoFocus: false,
          disableClose: true
        }
      );

    dialogRef
      .afterClosed()
      .subscribe(result => {

        if (result) {
          this.getAllAccount();
        }

      });
  }

  // ===============================
  // EDIT
  // ===============================

  editAccount(
    account: any,
    event?: Event
  ): void {

    event?.stopPropagation();

    console.log(
      'Edit Account:',
      account
    );

    this.addEditAccount(account);
  }

  // ===============================
  // DELETE
  // ===============================

  deleteAccount(
    account: any,
    event?: Event
  ): void {

    event?.stopPropagation();

    console.log(
      'Delete Account:',
      account
    );

    // Add your delete API here
  }

  // ===============================
  // ACCOUNT CLICK
  // ===============================

// selectAccount(account: any): void {
//   console.log('Selected Account:', account);

//   const accountID = account?.accountID ?? account?.AccountID;
//   const accountName = account?.accountName ?? account?.AccountName;
//   const lookUpCode = account?.lookUpCode ?? account?.lookUpCode;
//   const agentDetail = Array.isArray(account?.agentDetail)
//     ? account.agentDetail
//     : [];
//   if (accountID !== null && accountID !== undefined) {
//     localStorage.setItem('AccountID', accountID.toString());
//   }

//   if (accountName !== null && accountName !== undefined) {
//     localStorage.setItem('AccountName', accountName.toString());
//   }

//   if (lookUpCode !== null && lookUpCode !== undefined) {
//     localStorage.setItem('lookUpCode', lookUpCode.toString());
//   }

//    localStorage.setItem('agentDetail', JSON.stringify(agentDetail));
//   this.goToAccountRelatedMaster();
// }
selectAccount(account: any): void {

  console.log('Selected Account:', account);

  localStorage.setItem('AccountID', account.accountID?.toString() ?? '');
  
  localStorage.setItem('AccountName', account.accountName ?? '');
  localStorage.setItem('lookUpCode', account.lookUpCode ?? '');

  const agentDetail = account.agentDetail ?? [];

  localStorage.setItem('agentDetail', JSON.stringify(agentDetail));

  console.log('Saved AccountID:', localStorage.getItem('AccountID'));
  console.log('Saved AgentDetail:', JSON.parse(localStorage.getItem('agentDetail') || '[]'));

  this.goToAccountRelatedMaster();
}

clearAccountStorage(): void {
  localStorage.removeItem('AccountID');
  localStorage.removeItem('AccountName');
  localStorage.removeItem('lookUpCode');
    localStorage.removeItem('agentDetail');

}

  // ===============================
  // ACCOUNT RELATED MASTER
  // ===============================

  goToAccountRelatedMaster(): void {

    this.router.navigate([
      './accountRelatedMaster'
    ]);

  }

  // ===============================
  // REFRESH ACCOUNTS
  // ===============================

  getAccounts(): void {

    this.getAllAccount();

  }

  // ===============================
  // VIEW ACCOUNT
  // ===============================

  viewAccount(): void {

    this.dialog.open(
      AccountBaseViewData,
      {
        width: '800px',
        maxWidth: '95vw',
        maxHeight: '90vh',
        data: {}
      }
    );

  }
// ===============================
// CLIENT HOVER - SHOW
// ===============================

showClientHover(
  account: any,
  event: MouseEvent
): void {

  // Cancel pending hide
  if (this.hoverHideTimer) {
    clearTimeout(this.hoverHideTimer);
    this.hoverHideTimer = null;
  }

  this.hoveredClient = account;

  const element =
    event.currentTarget as HTMLElement;

  if (!element) {
    return;
  }

  const rect =
    element.getBoundingClientRect();

  /*
   * Hover card dimensions
   */
  const cardWidth = 520;
  const gap = 12;
  const screenPadding = 15;

  /*
   * Approximate card height.
   * The actual card is also limited by viewport.
   */
  const cardHeight = 560;

  let left = rect.left;
  let top = rect.bottom + gap;


  // ==========================================
  // KEEP CARD INSIDE RIGHT SIDE OF SCREEN
  // ==========================================

  if (
    left + cardWidth >
    window.innerWidth - screenPadding
  ) {

    left =
      window.innerWidth -
      cardWidth -
      screenPadding;

  }


  // ==========================================
  // KEEP CARD INSIDE LEFT SIDE
  // ==========================================

  if (left < screenPadding) {

    left = screenPadding;

  }


  // ==========================================
  // IF NOT ENOUGH SPACE BELOW
  // SHOW ABOVE ROW
  // ==========================================

  if (
    top + cardHeight >
    window.innerHeight - screenPadding
  ) {

    top =
      rect.top -
      cardHeight -
      gap;

  }


  // ==========================================
  // KEEP CARD INSIDE TOP
  // ==========================================

  if (top < screenPadding) {

    top = screenPadding;

  }


  this.hoverLeft = left;
  this.hoverTop = top;

  this.cdr.detectChanges();
}


// ===============================
// CLIENT HOVER - HIDE
// ===============================

// ===============================
// CLIENT HOVER - MOUSE LEAVE
// ===============================

hideClientHover(): void {

  // Do NOT close immediately.
  // Card remains open after leaving Client Name.

  if (this.hoverHideTimer) {

    clearTimeout(this.hoverHideTimer);

    this.hoverHideTimer = null;

  }
}


// ===============================
// CLIENT HOVER - KEEP OPEN
// ===============================

keepClientHover(): void {

  if (this.hoverHideTimer) {

    clearTimeout(this.hoverHideTimer);

    this.hoverHideTimer = null;

  }
}
}