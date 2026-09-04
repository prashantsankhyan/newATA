import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LossRun } from './loss-run';

describe('LossRun', () => {
  let component: LossRun;
  let fixture: ComponentFixture<LossRun>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LossRun]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LossRun);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
