import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleNavar } from './vehicle-navar';

describe('VehicleNavar', () => {
  let component: VehicleNavar;
  let fixture: ComponentFixture<VehicleNavar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleNavar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleNavar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
