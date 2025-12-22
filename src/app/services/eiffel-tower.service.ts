import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { TouristDestinationCardsType } from '../models/eiffel-tower/tourist-destination-cards-type';
import { EiffelTower } from '../static-data/eiffel-tower';

@Injectable({
  providedIn: 'root'
})
export class EiffelTowerService {
  public getTouristDestinationCards(): Observable<TouristDestinationCardsType[]> {
    return of(EiffelTower['TouristDestinationCardsType']);
  }
}
