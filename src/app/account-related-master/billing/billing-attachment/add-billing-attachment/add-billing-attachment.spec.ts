import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddBillingAttachment } from './add-billing-attachment';

describe('AddBillingAttachment', () => {
  let component: AddBillingAttachment;
  let fixture: ComponentFixture<AddBillingAttachment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddBillingAttachment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddBillingAttachment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
