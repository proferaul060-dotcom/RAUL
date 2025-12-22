import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { EventCardsType } from '../models/wine-tasting-night/event-cards-type';
import { WineTastingNight } from '../static-data/wine-tasting-night';

@Injectable({
  providedIn: 'root'
})
export class WineTastingNightService {
  public getEventCards(): Observable<EventCardsType[]> {
    return of(WineTastingNight['EventCardsType']);
  }
}
