import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { EventCardsType } from '../../models/wine-tasting-night/event-cards-type';
import { WineTastingNightService } from '../../services/wine-tasting-night.service';

@Component({
  selector: 'app-eventos',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './eventos.component.html',
  styleUrls: ['./eventos.component.scss']
})
export class EventosComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public wineTastingNightEventCards: EventCardsType[] = [];

  constructor(
    public wineTastingNightService: WineTastingNightService,
  ) {}


  ngOnInit() {
    this.wineTastingNightService.getEventCards().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.wineTastingNightEventCards = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
