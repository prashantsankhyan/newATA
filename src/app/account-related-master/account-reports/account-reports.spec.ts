import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountReports } from './account-reports';

describe('AccountReports', () => {
  let component: AccountReports;
  let fixture: ComponentFixture<AccountReports>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountReports]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountReports);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
