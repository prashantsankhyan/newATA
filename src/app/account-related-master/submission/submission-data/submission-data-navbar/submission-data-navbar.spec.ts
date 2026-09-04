import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmissionDataNavbar } from './submission-data-navbar';

describe('SubmissionDataNavbar', () => {
  let component: SubmissionDataNavbar;
  let fixture: ComponentFixture<SubmissionDataNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmissionDataNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmissionDataNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
