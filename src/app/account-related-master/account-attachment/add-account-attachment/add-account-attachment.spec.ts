import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddAccountAttachment } from './add-account-attachment';

describe('AddAccountAttachment', () => {
  let component: AddAccountAttachment;
  let fixture: ComponentFixture<AddAccountAttachment>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddAccountAttachment]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddAccountAttachment);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
