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

  constructor(private router: Router) {}
  ngOnInit(): void {
const endrosememt = localStorage.getItem('end');

this.isEndorsement = endrosememt === 'end';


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

backtoPoclic(): void {
  this.router.navigate(['/accountRelatedMaster/policy']);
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
