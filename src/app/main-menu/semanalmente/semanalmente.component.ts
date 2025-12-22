import { Component, OnDestroy, OnInit } from '@angular/core';
import { IGX_CARD_DIRECTIVES } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { RegionalGastronomyCardsType } from '../../models/italian-cuisine/regional-gastronomy-cards-type';
import { RegionalPartiesType } from '../../models/dmk/regional-parties-type';
import { DMKService } from '../../services/dmk.service';
import { ItalianCuisineService } from '../../services/italian-cuisine.service';

@Component({
  selector: 'app-semanalmente',
  imports: [IGX_CARD_DIRECTIVES],
  templateUrl: './semanalmente.component.html',
  styleUrls: ['./semanalmente.component.scss']
})
export class SemanalmenteComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public dMKRegionalParties: RegionalPartiesType[] = [];
  public italianCuisineRegionalGastronomyCards: RegionalGastronomyCardsType[] = [];

  constructor(
    public dMKService: DMKService,
    public italianCuisineService: ItalianCuisineService,
  ) {}


  ngOnInit() {
    this.dMKService.getRegionalParties().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.dMKRegionalParties = data
    );
    this.italianCuisineService.getRegionalGastronomyCards().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.italianCuisineRegionalGastronomyCards = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
