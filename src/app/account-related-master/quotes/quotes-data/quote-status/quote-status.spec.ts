import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuoteStatus } from './quote-status';

describe('QuoteStatus', () => {
  let component: QuoteStatus;
  let fixture: ComponentFixture<QuoteStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuoteStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuoteStatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
