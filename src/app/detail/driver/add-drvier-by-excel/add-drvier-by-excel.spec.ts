import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddDrvierByExcel } from './add-drvier-by-excel';

describe('AddDrvierByExcel', () => {
  let component: AddDrvierByExcel;
  let fixture: ComponentFixture<AddDrvierByExcel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddDrvierByExcel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddDrvierByExcel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
