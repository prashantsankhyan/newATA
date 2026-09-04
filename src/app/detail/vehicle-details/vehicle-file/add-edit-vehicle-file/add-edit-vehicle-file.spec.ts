import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditVehicleFile } from './add-edit-vehicle-file';

describe('AddEditVehicleFile', () => {
  let component: AddEditVehicleFile;
  let fixture: ComponentFixture<AddEditVehicleFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditVehicleFile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditVehicleFile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
