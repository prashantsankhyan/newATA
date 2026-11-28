import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditPolicyAttachment } from './add-edit-policy-attachment';

describe('AddEditPolicyAttachment', () => {
  let component: AddEditPolicyAttachment;
  let fixture: ComponentFixture<AddEditPolicyAttachment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditPolicyAttachment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditPolicyAttachment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
