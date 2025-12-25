import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { UpcomingConcertsType } from '../models/upcoming-concerts-parties/upcoming-concerts-type';
import { UpcomingConcertsParties } from '../static-data/upcoming-concerts-parties';

@Injectable({
  providedIn: 'root'
})
export class UpcomingConcertsPartiesService {
  public getUpcomingConcerts(): Observable<UpcomingConcertsType[]> {
    return of(UpcomingConcertsParties['UpcomingConcertsType']);
  }
}
