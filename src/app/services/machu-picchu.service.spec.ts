import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MachuPicchuService } from './machu-picchu.service';

describe('MachuPicchuService', () => {
  let service: MachuPicchuService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(MachuPicchuService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
