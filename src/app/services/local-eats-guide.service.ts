import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RestaurantsType } from '../models/local-eats-guide/restaurants-type';
import { LocalEatsGuide } from '../static-data/local-eats-guide';

@Injectable({
  providedIn: 'root'
})
export class LocalEatsGuideService {
  public getRestaurants(): Observable<RestaurantsType[]> {
    return of(LocalEatsGuide['RestaurantsType']);
  }
}
