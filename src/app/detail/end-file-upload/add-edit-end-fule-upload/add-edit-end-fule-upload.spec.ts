import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditEndFuleUpload } from './add-edit-end-fule-upload';

describe('AddEditEndFuleUpload', () => {
  let component: AddEditEndFuleUpload;
  let fixture: ComponentFixture<AddEditEndFuleUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditEndFuleUpload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditEndFuleUpload);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
