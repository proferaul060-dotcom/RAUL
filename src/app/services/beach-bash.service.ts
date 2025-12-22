import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { PartyCardsType } from '../models/beach-bash/party-cards-type';
import { BeachBash } from '../static-data/beach-bash';

@Injectable({
  providedIn: 'root'
})
export class BeachBashService {
  public getPartyCards(): Observable<PartyCardsType[]> {
    return of(BeachBash['PartyCardsType']);
  }
}
