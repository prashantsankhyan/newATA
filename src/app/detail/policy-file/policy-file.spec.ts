import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PolicyFile } from './policy-file';

describe('PolicyFile', () => {
  let component: PolicyFile;
  let fixture: ComponentFixture<PolicyFile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PolicyFile]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PolicyFile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
