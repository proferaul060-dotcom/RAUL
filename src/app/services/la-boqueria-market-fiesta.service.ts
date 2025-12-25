import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { WeeklyRegionalFestivitiesType } from '../models/la-boqueria-market-fiesta/weekly-regional-festivities-type';
import { LaBoqueriaMarketFiesta } from '../static-data/la-boqueria-market-fiesta';

@Injectable({
  providedIn: 'root'
})
export class LaBoqueriaMarketFiestaService {
  public getWeeklyRegionalFestivities(): Observable<WeeklyRegionalFestivitiesType[]> {
    return of(LaBoqueriaMarketFiesta['WeeklyRegionalFestivitiesType']);
  }
}
