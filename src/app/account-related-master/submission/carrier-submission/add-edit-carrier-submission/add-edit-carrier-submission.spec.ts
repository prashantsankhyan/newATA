import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditCarrierSubmission } from './add-edit-carrier-submission';

describe('AddEditCarrierSubmission', () => {
  let component: AddEditCarrierSubmission;
  let fixture: ComponentFixture<AddEditCarrierSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditCarrierSubmission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditCarrierSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
