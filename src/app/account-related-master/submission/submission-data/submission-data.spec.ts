import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmissionData } from './submission-data';

describe('SubmissionData', () => {
  let component: SubmissionData;
  let fixture: ComponentFixture<SubmissionData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmissionData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmissionData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
