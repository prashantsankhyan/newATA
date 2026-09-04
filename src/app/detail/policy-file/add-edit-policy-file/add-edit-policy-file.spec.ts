import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditPolicyFile } from './add-edit-policy-file';

describe('AddEditPolicyFile', () => {
  let component: AddEditPolicyFile;
  let fixture: ComponentFixture<AddEditPolicyFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditPolicyFile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditPolicyFile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
