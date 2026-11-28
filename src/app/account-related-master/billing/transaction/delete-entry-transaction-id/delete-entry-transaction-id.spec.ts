import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteEntryTransactionId } from './delete-entry-transaction-id';

describe('DeleteEntryTransactionId', () => {
  let component: DeleteEntryTransactionId;
  let fixture: ComponentFixture<DeleteEntryTransactionId>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteEntryTransactionId]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteEntryTransactionId);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
