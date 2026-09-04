import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-remarks',
    imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './remarks.html',
  styleUrl: './remarks.scss',
})
export class Remarks {
 remarks: any[] = [];

policyId = 1;

addRemark(): void {

  // Check if remark already exists for this policy
  const existingRemark = this.remarks.find(
    x => x.policyId === this.policyId
  );

  if (existingRemark) {
    return;
  }

  this.remarks.push({
    policyId: this.policyId,
    text: ''
  });
}

editRemark(remark: any): void {

  // Your edit logic
  console.log('Edit remark:', remark);

}

deleteRemark(remark: any): void {

  this.remarks = this.remarks.filter(
    x => x.policyId !== remark.policyId
  );

}

}
