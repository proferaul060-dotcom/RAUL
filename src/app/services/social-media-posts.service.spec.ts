import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { SocialMediaPostsService } from './social-media-posts.service';

describe('SocialMediaPostsService', () => {
  let service: SocialMediaPostsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(SocialMediaPostsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
