import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditLossRun } from './add-edit-loss-run';

describe('AddEditLossRun', () => {
  let component: AddEditLossRun;
  let fixture: ComponentFixture<AddEditLossRun>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditLossRun]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditLossRun);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
