import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Admited } from './admited';

describe('Admited', () => {
  let component: Admited;
  let fixture: ComponentFixture<Admited>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Admited]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Admited);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
