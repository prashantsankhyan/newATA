import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndStatus } from './end-status';

describe('EndStatus', () => {
  let component: EndStatus;
  let fixture: ComponentFixture<EndStatus>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndStatus]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndStatus);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
