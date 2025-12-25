import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { LaBoqueriaMarketFiestaService } from './la-boqueria-market-fiesta.service';

describe('LaBoqueriaMarketFiestaService', () => {
  let service: LaBoqueriaMarketFiestaService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(LaBoqueriaMarketFiestaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
