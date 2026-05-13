import { TestBed } from '@angular/core/testing';

import { GymData } from './gym-data';

describe('GymData', () => {
  let service: GymData;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GymData);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
