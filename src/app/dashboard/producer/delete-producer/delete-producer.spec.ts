import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DeleteProducer } from './delete-producer';

describe('DeleteProducer', () => {
  let component: DeleteProducer;
  let fixture: ComponentFixture<DeleteProducer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteProducer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DeleteProducer);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
