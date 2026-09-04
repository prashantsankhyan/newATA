import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VehicleFile } from './vehicle-file';

describe('VehicleFile', () => {
  let component: VehicleFile;
  let fixture: ComponentFixture<VehicleFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VehicleFile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VehicleFile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
