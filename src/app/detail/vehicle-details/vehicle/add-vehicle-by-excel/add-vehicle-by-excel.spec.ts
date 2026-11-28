import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddVehicleByExcel } from './add-vehicle-by-excel';

describe('AddVehicleByExcel', () => {
  let component: AddVehicleByExcel;
  let fixture: ComponentFixture<AddVehicleByExcel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddVehicleByExcel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddVehicleByExcel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
