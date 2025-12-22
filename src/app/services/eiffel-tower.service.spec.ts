import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { EiffelTowerService } from './eiffel-tower.service';

describe('EiffelTowerService', () => {
  let service: EiffelTowerService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(EiffelTowerService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
