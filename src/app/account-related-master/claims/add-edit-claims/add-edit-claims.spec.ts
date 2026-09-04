import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditClaims } from './add-edit-claims';

describe('AddEditClaims', () => {
  let component: AddEditClaims;
  let fixture: ComponentFixture<AddEditClaims>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditClaims]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditClaims);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
