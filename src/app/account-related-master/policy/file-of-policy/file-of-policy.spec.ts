import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FileOfPolicy } from './file-of-policy';

describe('FileOfPolicy', () => {
  let component: FileOfPolicy;
  let fixture: ComponentFixture<FileOfPolicy>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FileOfPolicy]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FileOfPolicy);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
