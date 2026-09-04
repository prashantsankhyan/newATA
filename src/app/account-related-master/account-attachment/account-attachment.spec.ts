import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountAttachment } from './account-attachment';

describe('AccountAttachment', () => {
  let component: AccountAttachment;
  let fixture: ComponentFixture<AccountAttachment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountAttachment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountAttachment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
