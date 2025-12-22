import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IgcFormsModule, IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { defineComponents, IgcRatingComponent } from 'igniteui-webcomponents';
import { Subject, takeUntil } from 'rxjs';
import { TouristDestinationCardsType } from '../../models/eiffel-tower/tourist-destination-cards-type';
import { EiffelTowerService } from '../../services/eiffel-tower.service';

defineComponents(IgcRatingComponent);

@Component({
  selector: 'app-turismo',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgcFormsModule, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './turismo.component.html',
  styleUrls: ['./turismo.component.scss']
})
export class TurismoComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public ngModel = 4;
  public eiffelTowerTouristDestinationCards: TouristDestinationCardsType[] = [];

  constructor(
    public eiffelTowerService: EiffelTowerService,
  ) {}


  ngOnInit() {
    this.eiffelTowerService.getTouristDestinationCards().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.eiffelTowerTouristDestinationCards = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
