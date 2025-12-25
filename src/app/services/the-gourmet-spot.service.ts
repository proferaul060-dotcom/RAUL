import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LocalRestaurantsType } from '../models/the-gourmet-spot/local-restaurants-type';
import { TheGourmetSpot } from '../static-data/the-gourmet-spot';

@Injectable({
  providedIn: 'root'
})
export class TheGourmetSpotService {
  public getLocalRestaurants(): Observable<LocalRestaurantsType[]> {
    return of(TheGourmetSpot['LocalRestaurantsType']);
  }
}
