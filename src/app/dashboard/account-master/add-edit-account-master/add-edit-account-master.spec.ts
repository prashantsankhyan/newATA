import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditAccountMaster } from './add-edit-account-master';

describe('AddEditAccountMaster', () => {
  let component: AddEditAccountMaster;
  let fixture: ComponentFixture<AddEditAccountMaster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditAccountMaster]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditAccountMaster);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
