import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { RestaurantsType } from '../../models/local-eats-guide/restaurants-type';
import { LocalEatsGuideService } from '../../services/local-eats-guide.service';

@Component({
  selector: 'app-hungry-view',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './hungry-view.component.html',
  styleUrls: ['./hungry-view.component.scss']
})
export class HungryViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public localEatsGuideRestaurants: RestaurantsType[] = [];

  constructor(
    public localEatsGuideService: LocalEatsGuideService,
  ) {}


  ngOnInit() {
    this.localEatsGuideService.getRestaurants().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.localEatsGuideRestaurants = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
