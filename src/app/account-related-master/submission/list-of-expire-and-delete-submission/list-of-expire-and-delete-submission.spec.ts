import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfExpireAndDeleteSubmission } from './list-of-expire-and-delete-submission';

describe('ListOfExpireAndDeleteSubmission', () => {
  let component: ListOfExpireAndDeleteSubmission;
  let fixture: ComponentFixture<ListOfExpireAndDeleteSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfExpireAndDeleteSubmission]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfExpireAndDeleteSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
