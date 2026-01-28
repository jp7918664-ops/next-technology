import { TestBed } from '@angular/core/testing';

import { Apisevice } from './apisevice';

describe('Apisevice', () => {
  let service: Apisevice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Apisevice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
