import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AccountNavBar } from './account-nav-bar';

describe('AccountNavBar', () => {
  let component: AccountNavBar;
  let fixture: ComponentFixture<AccountNavBar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountNavBar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AccountNavBar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
