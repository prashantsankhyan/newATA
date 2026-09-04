import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { DetailNavbar } from './detail-navbar/detail-navbar';
import { MaterialModule } from '../material.module';

@Component({
  selector: 'app-detail',
   imports: [CommonModule,DetailNavbar,MaterialModule],
  templateUrl: './detail.html',
  styleUrl: './detail.scss',
})
export class Detail {

}
