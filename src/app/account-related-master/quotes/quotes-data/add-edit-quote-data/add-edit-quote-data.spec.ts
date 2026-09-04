import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditQuoteData } from './add-edit-quote-data';

describe('AddEditQuoteData', () => {
  let component: AddEditQuoteData;
  let fixture: ComponentFixture<AddEditQuoteData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditQuoteData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditQuoteData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
