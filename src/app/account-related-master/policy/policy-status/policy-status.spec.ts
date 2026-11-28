import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyStatus } from './policy-status';

describe('PolicyStatus', () => {
  let component: PolicyStatus;
  let fixture: ComponentFixture<PolicyStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyStatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
