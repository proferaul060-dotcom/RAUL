import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SocialMediaPostsType } from '../models/social-media-posts/social-media-posts-type';
import { SocialMediaPosts } from '../static-data/social-media-posts';

@Injectable({
  providedIn: 'root'
})
export class SocialMediaPostsService {
  public getSocialMediaPosts(): Observable<SocialMediaPostsType[]> {
    return of(SocialMediaPosts['SocialMediaPostsType']);
  }
}
