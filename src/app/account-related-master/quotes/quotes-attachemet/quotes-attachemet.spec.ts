import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuotesAttachemet } from './quotes-attachemet';

describe('QuotesAttachemet', () => {
  let component: QuotesAttachemet;
  let fixture: ComponentFixture<QuotesAttachemet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuotesAttachemet]
    })
    .compileComponents();

    fixture = TestBed.createComponent(QuotesAttachemet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
