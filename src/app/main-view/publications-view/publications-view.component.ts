import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { SocialMediaPostsType } from '../../models/social-media-posts/social-media-posts-type';
import { SocialMediaPostsService } from '../../services/social-media-posts.service';

@Component({
  selector: 'app-publications-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxIconButtonDirective, IgxIconComponent, IgxButtonDirective, FormsModule],
  templateUrl: './publications-view.component.html',
  styleUrls: ['./publications-view.component.scss']
})
export class PublicationsViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public socialMediaPostsSocialMediaPosts: SocialMediaPostsType[] = [];

  constructor(
    public socialMediaPostsService: SocialMediaPostsService,
  ) {}


  ngOnInit() {
    this.socialMediaPostsService.getSocialMediaPosts().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.socialMediaPostsSocialMediaPosts = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
