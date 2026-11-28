import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { MaterialModule } from '../../material.module';
import { Router, RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-account-nav-bar',
    imports: [CommonModule,MaterialModule  ,RouterOutlet,RouterLink,RouterModule],
  templateUrl: './account-nav-bar.html',
  styleUrl: './account-nav-bar.scss',
})
export class AccountNavBar {
sidebarCollapsed = false;
  mobileSidebarOpen = false;
  accountName:any;
  lookUpCode:any;

  constructor(private router: Router) {}
   ngOnInit(): void {

    this.accountName =
      localStorage.getItem('AccountName') || '';

       this.lookUpCode = localStorage.getItem('lookUpCode') || '';
      
if (!this.lookUpCode.trim()) {
  this.router.navigateByUrl('/dashboard/accountMaster');
  return;
}
      

  }
submissionMenuOpen = false;

toggleSubmissionMenu(): void {
  this.submissionMenuOpen = !this.submissionMenuOpen;
}
policyMenuOpen = false;
quoteMenuOpen = false;

togglePolicyMenu(): void {
  this.policyMenuOpen = !this.policyMenuOpen;
  console.log(window.location.pathname);
}

toggleQuoteMenu(): void {
  this.quoteMenuOpen = !this.quoteMenuOpen;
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

  logout(): void {
    // Add your logout logic here

    localStorage.removeItem('token');
    sessionStorage.clear();

    this.router.navigate(['/login']);
  }

 goBackToDashboard(): void {
  this.router.navigate(['/dashboard/accountMaster']);
}
  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const width = (event.target as Window).innerWidth;

    if (width > 991) {
      this.mobileSidebarOpen = false;
    }
  }
}
