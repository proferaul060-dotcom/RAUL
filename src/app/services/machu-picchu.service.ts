import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { LatinAmericaTouristAttractionsType } from '../models/machu-picchu/latin-america-tourist-attractions-type';
import { MachuPicchu } from '../static-data/machu-picchu';

@Injectable({
  providedIn: 'root'
})
export class MachuPicchuService {
  public getLatinAmericaTouristAttractions(): Observable<LatinAmericaTouristAttractionsType[]> {
    return of(MachuPicchu['LatinAmericaTouristAttractionsType']);
  }
}
