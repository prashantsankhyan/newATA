import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarrierSubmission } from './carrier-submission';

describe('CarrierSubmission', () => {
  let component: CarrierSubmission;
  let fixture: ComponentFixture<CarrierSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarrierSubmission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CarrierSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
