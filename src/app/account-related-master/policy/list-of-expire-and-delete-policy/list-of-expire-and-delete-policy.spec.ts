import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListOfExpireAndDeletePolicy } from './list-of-expire-and-delete-policy';

describe('ListOfExpireAndDeletePolicy', () => {
  let component: ListOfExpireAndDeletePolicy;
  let fixture: ComponentFixture<ListOfExpireAndDeletePolicy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListOfExpireAndDeletePolicy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListOfExpireAndDeletePolicy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
