import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-detail-navbar',
  imports: [CommonModule,MaterialModule  ,RouterOutlet,RouterLink,RouterModule],
  templateUrl: './detail-navbar.html',
  styleUrl: './detail-navbar.scss',
})
export class DetailNavbar {
sidebarCollapsed = false;
  mobileSidebarOpen = false;
    isEndorsement = false;
    PolicyId: any;
EndorsementId: any;
QuoteId: any;
Quote:any;
Policy:any;
Endrosement:any;
LineName:any;
accountName:any;
lookUpCode:any;

  constructor(private router: Router) {}
  ngOnInit(): void {
const endrosememt = localStorage.getItem('end');

  this.isEndorsement = endrosememt === 'end';
      this.accountName =
      localStorage.getItem('AccountName') || '';

       this.lookUpCode = localStorage.getItem('lookUpCode') || '';
      

  this.PolicyId = localStorage.getItem('PolicyId');
  this.EndorsementId = localStorage.getItem('EndorsementId');
  this.QuoteId = localStorage.getItem('QuoteId');
   this.Quote = localStorage.getItem('Quote');
   this.Policy = localStorage.getItem('Policy');
   this.LineName = localStorage.getItem('LineName');
   
    this.Endrosement = localStorage.getItem('Endrosement');
    if (
  !this.Quote &&
  !this.Policy &&
  !this.Endrosement
) {
  this.router.navigate(['/accountRelatedMaster/accountFile']);
  return;
}
   

     
   

  
  


    
 

  console.log('PolicyId:', this.PolicyId);
  console.log('EndorsementId:', this.EndorsementId);
  console.log('QuoteId:', this.QuoteId);


 


}

  toggleSidebar(): void {
    this.sidebarCollapsed = !this.sidebarCollapsed;
  }

  toggleMobileSidebar(): void {
    this.mobileSidebarOpen = !this.mobileSidebarOpen;
  }

  closeMobileSidebar(): void {
    this.mobileSidebarOpen = false;
  }

  navigate(url: string): void {
    this.router.navigate([url]);
    this.closeMobileSidebar();
  }

backToQuote(): void {

  // QUOTE
if (this.Quote === 'Quote') {
  this.router.navigate(['/accountRelatedMaster/Quotes/quotesData']);
  return;
}

// POLICY
if (this.Policy === 'Policy') {
  this.router.navigate(['/accountRelatedMaster/Policy/policyData']);
  return;
}

// ENDORSEMENT
if (this.Endrosement === 'Endrosement') {
  this.router.navigate(['/accountRelatedMaster/endrosement/endDetails']);
  return;
}
}
  logout(): void {
    // Add your logout logic here

    localStorage.removeItem('token');
    sessionStorage.clear();

    this.router.navigate(['/login']);
  }

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const width = (event.target as Window).innerWidth;

    if (width > 991) {
      this.mobileSidebarOpen = false;
    }
  }
}
