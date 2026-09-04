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

  constructor(private router: Router) {}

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

  @HostListener('window:resize', ['$event'])
  onResize(event: Event): void {
    const width = (event.target as Window).innerWidth;

    if (width > 991) {
      this.mobileSidebarOpen = false;
    }
  }
}
