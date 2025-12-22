import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { DMKService } from './dmk.service';

describe('DMKService', () => {
  let service: DMKService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(DMKService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
