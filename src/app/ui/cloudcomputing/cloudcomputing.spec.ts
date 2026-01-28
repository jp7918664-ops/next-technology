import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cloudcomputing } from './cloudcomputing';

describe('Cloudcomputing', () => {
  let component: Cloudcomputing;
  let fixture: ComponentFixture<Cloudcomputing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cloudcomputing]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cloudcomputing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
