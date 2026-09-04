import { Component } from '@angular/core';
import { AccountNavBar } from './account-nav-bar/account-nav-bar';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../material.module';

@Component({
  selector: 'app-account-related-master',
  imports: [CommonModule,AccountNavBar,MaterialModule],
  templateUrl: './account-related-master.html',
  styleUrl: './account-related-master.scss',
})
export class AccountRelatedMaster {

}
