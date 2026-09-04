import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuotesData } from './quotes-data';

describe('QuotesData', () => {
  let component: QuotesData;
  let fixture: ComponentFixture<QuotesData>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuotesData]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuotesData);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
