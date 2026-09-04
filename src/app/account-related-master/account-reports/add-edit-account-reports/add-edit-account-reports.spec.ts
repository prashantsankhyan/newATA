import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAccountReports } from './add-edit-account-reports';

describe('AddEditAccountReports', () => {
  let component: AddEditAccountReports;
  let fixture: ComponentFixture<AddEditAccountReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditAccountReports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditAccountReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
