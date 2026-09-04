import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EndFileUpload } from './end-file-upload';

describe('EndFileUpload', () => {
  let component: EndFileUpload;
  let fixture: ComponentFixture<EndFileUpload>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EndFileUpload]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EndFileUpload);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
