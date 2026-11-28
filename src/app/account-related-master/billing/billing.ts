import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';
import { MaterialModule } from '../../material.module';

@Component({
  selector: 'app-billing',
  imports: [CommonModule,RouterModule,MaterialModule],
  templateUrl: './billing.html',
  styleUrl: './billing.scss',
})
export class Billing {

}
