import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LocalEatsGuideService } from './local-eats-guide.service';

describe('LocalEatsGuideService', () => {
  let service: LocalEatsGuideService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(LocalEatsGuideService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
