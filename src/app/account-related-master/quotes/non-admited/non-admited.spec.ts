import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NonAdmited } from './non-admited';

describe('NonAdmited', () => {
  let component: NonAdmited;
  let fixture: ComponentFixture<NonAdmited>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NonAdmited]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NonAdmited);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
