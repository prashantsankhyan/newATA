import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Endrosement } from './endrosement';

describe('Endrosement', () => {
  let component: Endrosement;
  let fixture: ComponentFixture<Endrosement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Endrosement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Endrosement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
