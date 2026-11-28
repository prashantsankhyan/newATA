import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BillingAttachment } from './billing-attachment';

describe('BillingAttachment', () => {
  let component: BillingAttachment;
  let fixture: ComponentFixture<BillingAttachment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BillingAttachment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BillingAttachment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
