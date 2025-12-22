import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { Generate3UserPostsWithAuthorProfilePicTeService } from './generate3-user-posts-with-author-profile-pic-te.service';

describe('Generate3UserPostsWithAuthorProfilePicTeService', () => {
  let service: Generate3UserPostsWithAuthorProfilePicTeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    service = TestBed.inject(Generate3UserPostsWithAuthorProfilePicTeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
