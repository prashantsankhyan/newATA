import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddEditProducer } from './add-edit-producer';

describe('AddEditProducer', () => {
  let component: AddEditProducer;
  let fixture: ComponentFixture<AddEditProducer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddEditProducer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddEditProducer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
