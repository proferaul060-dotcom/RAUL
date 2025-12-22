import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PostsType } from '../models/generate3-user-posts-with-author-profile-pic-te/posts-type';
import { Generate3UserPostsWithAuthorProfilePicTe } from '../static-data/generate3-user-posts-with-author-profile-pic-te';

@Injectable({
  providedIn: 'root'
})
export class Generate3UserPostsWithAuthorProfilePicTeService {
  public getPosts(): Observable<PostsType[]> {
    return of(Generate3UserPostsWithAuthorProfilePicTe['PostsType']);
  }
}
