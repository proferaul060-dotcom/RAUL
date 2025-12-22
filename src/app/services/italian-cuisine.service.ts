import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RegionalGastronomyCardsType } from '../models/italian-cuisine/regional-gastronomy-cards-type';
import { ItalianCuisine } from '../static-data/italian-cuisine';

@Injectable({
  providedIn: 'root'
})
export class ItalianCuisineService {
  public getRegionalGastronomyCards(): Observable<RegionalGastronomyCardsType[]> {
    return of(ItalianCuisine['RegionalGastronomyCardsType']);
  }
}
