import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { PostsType } from '../../models/generate3-user-posts-with-author-profile-pic-te/posts-type';
import { Generate3UserPostsWithAuthorProfilePicTeService } from '../../services/generate3-user-posts-with-author-profile-pic-te.service';

@Component({
  selector: 'app-publicaciones',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective],
  templateUrl: './publicaciones.component.html',
  styleUrls: ['./publicaciones.component.scss']
})
export class PublicacionesComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public generate3UserPostsWithAuthorProfilePicTePosts: PostsType[] = [];

  constructor(
    public generate3UserPostsWithAuthorProfilePicTeService: Generate3UserPostsWithAuthorProfilePicTeService,
  ) {}


  ngOnInit() {
    this.generate3UserPostsWithAuthorProfilePicTeService.getPosts().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.generate3UserPostsWithAuthorProfilePicTePosts = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
