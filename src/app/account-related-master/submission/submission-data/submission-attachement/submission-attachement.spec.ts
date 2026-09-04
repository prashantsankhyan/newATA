import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SubmissionAttachement } from './submission-attachement';

describe('SubmissionAttachement', () => {
  let component: SubmissionAttachement;
  let fixture: ComponentFixture<SubmissionAttachement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SubmissionAttachement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SubmissionAttachement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
