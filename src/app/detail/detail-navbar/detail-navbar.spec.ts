import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DetailNavbar } from './detail-navbar';

describe('DetailNavbar', () => {
  let component: DetailNavbar;
  let fixture: ComponentFixture<DetailNavbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailNavbar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DetailNavbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
