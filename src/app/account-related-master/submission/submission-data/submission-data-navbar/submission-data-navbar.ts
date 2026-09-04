import { Component } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { RouterLink, RouterModule, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-submission-data-navbar',
    imports: [MaterialModule,RouterModule],
  templateUrl: './submission-data-navbar.html',
  styleUrl: './submission-data-navbar.scss',
})
export class SubmissionDataNavbar {

}
