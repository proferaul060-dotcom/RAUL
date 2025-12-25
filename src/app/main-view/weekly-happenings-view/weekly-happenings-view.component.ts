import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { WeeklyRegionalFestivitiesType } from '../../models/la-boqueria-market-fiesta/weekly-regional-festivities-type';
import { LaBoqueriaMarketFiestaService } from '../../services/la-boqueria-market-fiesta.service';

@Component({
  selector: 'app-weekly-happenings-view',
  imports: [IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent],
  templateUrl: './weekly-happenings-view.component.html',
  styleUrls: ['./weekly-happenings-view.component.scss']
})
export class WeeklyHappeningsViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public laBoqueriaMarketFiestaWeeklyRegionalFestivities: WeeklyRegionalFestivitiesType[] = [];

  constructor(
    public laBoqueriaMarketFiestaService: LaBoqueriaMarketFiestaService,
  ) {}


  ngOnInit() {
    this.laBoqueriaMarketFiestaService.getWeeklyRegionalFestivities().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.laBoqueriaMarketFiestaWeeklyRegionalFestivities = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
