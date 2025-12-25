import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { UpcomingConcertsPartiesService } from './upcoming-concerts-parties.service';

describe('UpcomingConcertsPartiesService', () => {
  let service: UpcomingConcertsPartiesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(UpcomingConcertsPartiesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
