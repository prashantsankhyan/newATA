import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddQuotesAttcement } from './add-quotes-attcement';

describe('AddQuotesAttcement', () => {
  let component: AddQuotesAttcement;
  let fixture: ComponentFixture<AddQuotesAttcement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddQuotesAttcement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddQuotesAttcement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
