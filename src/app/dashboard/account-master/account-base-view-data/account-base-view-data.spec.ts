import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountBaseViewData } from './account-base-view-data';

describe('AccountBaseViewData', () => {
  let component: AccountBaseViewData;
  let fixture: ComponentFixture<AccountBaseViewData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountBaseViewData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountBaseViewData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
