import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IGX_CARD_DIRECTIVES, IGX_INPUT_GROUP_DIRECTIVES, IgxButtonDirective, IgxIconComponent } from 'igniteui-angular';
import { Subject, takeUntil } from 'rxjs';
import { PartyCardsType } from '../../models/beach-bash/party-cards-type';
import { BeachBashService } from '../../services/beach-bash.service';

@Component({
  selector: 'app-fiestas',
  imports: [IGX_INPUT_GROUP_DIRECTIVES, IGX_CARD_DIRECTIVES, IgxButtonDirective, IgxIconComponent, FormsModule],
  templateUrl: './fiestas.component.html',
  styleUrls: ['./fiestas.component.scss']
})
export class FiestasComponent implements OnInit, OnDestroy {
  private destroy$: Subject<void> = new Subject<void>();
  public value?: string;
  public beachBashPartyCards: PartyCardsType[] = [];

  constructor(
    public beachBashService: BeachBashService,
  ) {}


  ngOnInit() {
    this.beachBashService.getPartyCards().pipe(takeUntil(this.destroy$)).subscribe(
      data => this.beachBashPartyCards = data
    );
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
