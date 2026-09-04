import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditRemarks } from './add-edit-remarks';

describe('AddEditRemarks', () => {
  let component: AddEditRemarks;
  let fixture: ComponentFixture<AddEditRemarks>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditRemarks]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditRemarks);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
