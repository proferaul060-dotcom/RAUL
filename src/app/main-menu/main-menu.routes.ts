import { Routes } from '@angular/router';

import { MainMenuComponent } from './main-menu.component';
import { TurismoComponent } from './turismo/turismo.component';
import { EventosComponent } from './eventos/eventos.component';
import { FiestasComponent } from './fiestas/fiestas.component';
import { SemanalmenteComponent } from './semanalmente/semanalmente.component';
import { PublicacionesComponent } from './publicaciones/publicaciones.component';
import { HungryComponent } from './hungry/hungry.component';

export const routes: Routes = [
  { path: '', component: MainMenuComponent, children: [
      { path: '', redirectTo: 'turismo', pathMatch: 'full' },
      { path: 'turismo', component: TurismoComponent, data: { text: 'Turismo' } },
      { path: 'eventos', component: EventosComponent, data: { text: 'Eventos' } },
      { path: 'fiestas', component: FiestasComponent, data: { text: 'Fiestas' } },
      { path: 'semanalmente', component: SemanalmenteComponent, data: { text: 'Semanalmente' } },
      { path: 'publicaciones', component: PublicacionesComponent, data: { text: 'Publicaciones' } },
      { path: 'hungry', component: HungryComponent, data: { text: 'Hungry' } },
    ]
  },
];
