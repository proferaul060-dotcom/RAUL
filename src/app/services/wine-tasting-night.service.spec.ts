import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { WineTastingNightService } from './wine-tasting-night.service';

describe('WineTastingNightService', () => {
  let service: WineTastingNightService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(WineTastingNightService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
