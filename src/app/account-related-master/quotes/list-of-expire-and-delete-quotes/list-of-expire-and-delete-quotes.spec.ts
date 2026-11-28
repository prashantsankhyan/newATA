import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfExpireAndDeleteQuotes } from './list-of-expire-and-delete-quotes';

describe('ListOfExpireAndDeleteQuotes', () => {
  let component: ListOfExpireAndDeleteQuotes;
  let fixture: ComponentFixture<ListOfExpireAndDeleteQuotes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfExpireAndDeleteQuotes]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfExpireAndDeleteQuotes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
