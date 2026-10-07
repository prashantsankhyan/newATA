import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmSubmission } from './confirm-submission';

describe('ConfirmSubmission', () => {
  let component: ConfirmSubmission;
  let fixture: ComponentFixture<ConfirmSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmSubmission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ConfirmSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
