import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { VehicleNavar } from './vehicle-navar/vehicle-navar';

@Component({
  selector: 'app-vehicle-details',
  imports: [CommonModule,VehicleNavar],
  templateUrl: './vehicle-details.html',
  styleUrl: './vehicle-details.scss',
})
export class VehicleDetails {

}
