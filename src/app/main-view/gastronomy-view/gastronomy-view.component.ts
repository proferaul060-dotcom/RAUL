import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { LocalRestaurantsType } from '../../models/the-gourmet-spot/local-restaurants-type';
import { TheGourmetSpotService } from '../../services/the-gourmet-spot.service';

@Component({
  selector: 'app-gastronomy-view',
  imports: [IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent],
  templateUrl: './gastronomy-view.component.html',
  styleUrls: ['./gastronomy-view.component.scss']
})
export class GastronomyViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public theGourmetSpotLocalRestaurants: LocalRestaurantsType[] = [];

  constructor(
    public theGourmetSpotService: TheGourmetSpotService,
  ) {}


  ngOnInit() {
    this.theGourmetSpotService.getLocalRestaurants().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.theGourmetSpotLocalRestaurants = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
