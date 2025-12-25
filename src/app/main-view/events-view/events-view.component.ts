import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { UpcomingConcertsType } from '../../models/upcoming-concerts-parties/upcoming-concerts-type';
import { UpcomingConcertsPartiesService } from '../../services/upcoming-concerts-parties.service';

@Component({
  selector: 'app-events-view',
  imports: [IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent],
  templateUrl: './events-view.component.html',
  styleUrls: ['./events-view.component.scss']
})
export class EventsViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public upcomingConcertsPartiesUpcomingConcerts: UpcomingConcertsType[] = [];

  constructor(
    public upcomingConcertsPartiesService: UpcomingConcertsPartiesService,
  ) {}


  ngOnInit() {
    this.upcomingConcertsPartiesService.getUpcomingConcerts().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.upcomingConcertsPartiesUpcomingConcerts = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
