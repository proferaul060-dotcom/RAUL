import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { TheGourmetSpotService } from './the-gourmet-spot.service';

describe('TheGourmetSpotService', () => {
  let service: TheGourmetSpotService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(TheGourmetSpotService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
