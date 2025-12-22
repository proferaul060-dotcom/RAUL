import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { BeachBashService } from './beach-bash.service';

describe('BeachBashService', () => {
  let service: BeachBashService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(BeachBashService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
