import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { LatinAmericaTouristAttractionsType } from '../../models/machu-picchu/latin-america-tourist-attractions-type';
import { MachuPicchuService } from '../../services/machu-picchu.service';

@Component({
  selector: 'app-tourism-view',
  imports: [IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent],
  templateUrl: './tourism-view.component.html',
  styleUrls: ['./tourism-view.component.scss']
})
export class TourismViewComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public machuPicchuLatinAmericaTouristAttractions: LatinAmericaTouristAttractionsType[] = [];

  constructor(
    public machuPicchuService: MachuPicchuService,
  ) {}


  ngOnInit() {
    this.machuPicchuService.getLatinAmericaTouristAttractions().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.machuPicchuLatinAmericaTouristAttractions = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
