import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { RegionalPartiesType } from '../models/dmk/regional-parties-type';
import { DMK } from '../static-data/dmk';

@Injectable({
  providedIn: 'root'
})
export class DMKService {
  public getRegionalParties(): Observable<RegionalPartiesType[]> {
    return of(DMK['RegionalPartiesType']);
  }
}
