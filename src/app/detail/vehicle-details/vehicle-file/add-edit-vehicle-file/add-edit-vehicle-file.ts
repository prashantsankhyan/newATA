import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MaterialModule } from '../../../../material.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-edit-vehicle-file',
  imports: [
    CommonModule,
    MaterialModule,
    RouterModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './add-edit-vehicle-file.html',
  styleUrl: './add-edit-vehicle-file.scss',
})
export class AddEditVehicleFile {
isDragOver = false;
selectedFile: File | null = null;


onDragOver(event: DragEvent): void {
  event.preventDefault();
  event.stopPropagation();

  this.isDragOver = true;
}


onDragLeave(event: DragEvent): void {
  event.preventDefault();
  event.stopPropagation();

  this.isDragOver = false;
}


onDrop(event: DragEvent): void {
  event.preventDefault();
  event.stopPropagation();

  this.isDragOver = false;

  const files = event.dataTransfer?.files;

  if (files && files.length > 0) {

    this.selectedFile = files[0];

    // Use your existing upload logic
    this.onFileUpload({
      target: {
        files: files
      }
    });

  }
}


onFileUpload(event: any): void {

  const files: FileList = event.target.files;

  if (!files || files.length === 0) {
    return;
  }

  this.selectedFile = files[0];

  console.log('Selected file:', this.selectedFile);

  // Your existing upload logic here
}
}
