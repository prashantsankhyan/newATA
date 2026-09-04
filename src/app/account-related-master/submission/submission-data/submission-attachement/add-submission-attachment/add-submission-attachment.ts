import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-add-submission-attachment',
  imports: [CommonModule],
  templateUrl: './add-submission-attachment.html',
  styleUrl: './add-submission-attachment.scss',
})
export class AddSubmissionAttachment {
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
