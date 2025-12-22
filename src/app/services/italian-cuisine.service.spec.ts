import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ItalianCuisineService } from './italian-cuisine.service';

describe('ItalianCuisineService', () => {
  let service: ItalianCuisineService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(ItalianCuisineService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
