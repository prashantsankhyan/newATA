import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountRelatedMaster } from './account-related-master';

describe('AccountRelatedMaster', () => {
  let component: AccountRelatedMaster;
  let fixture: ComponentFixture<AccountRelatedMaster>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountRelatedMaster]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountRelatedMaster);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
