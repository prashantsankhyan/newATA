import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-vehicle-navar',
  imports: [CommonModule,RouterOutlet,
  RouterLink,
  RouterLinkActive],
  templateUrl: './vehicle-navar.html',
  styleUrl: './vehicle-navar.scss',
})
export class VehicleNavar {

}
