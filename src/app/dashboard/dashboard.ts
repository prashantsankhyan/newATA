import { Component } from '@angular/core';
import { MainNavbar } from './main-navbar/main-navbar';

@Component({
  selector: 'app-dashboard',
  imports: [MainNavbar],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {

}
