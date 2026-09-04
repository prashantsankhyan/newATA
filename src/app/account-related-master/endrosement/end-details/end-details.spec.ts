import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndDetails } from './end-details';

describe('EndDetails', () => {
  let component: EndDetails;
  let fixture: ComponentFixture<EndDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
