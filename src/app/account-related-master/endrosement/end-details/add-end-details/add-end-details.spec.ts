import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEndDetails } from './add-end-details';

describe('AddEndDetails', () => {
  let component: AddEndDetails;
  let fixture: ComponentFixture<AddEndDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEndDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEndDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
