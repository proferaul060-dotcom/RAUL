import { Routes } from '@angular/router';

import { MainViewComponent } from './main-view.component';
import { ProfileViewComponent } from './profile-view/profile-view.component';
import { HomeViewComponent } from './home-view/home-view.component';
import { TourismViewComponent } from './tourism-view/tourism-view.component';
import { EventsViewComponent } from './events-view/events-view.component';
import { WeeklyHappeningsViewComponent } from './weekly-happenings-view/weekly-happenings-view.component';
import { GastronomyViewComponent } from './gastronomy-view/gastronomy-view.component';
import { ChatViewComponent } from './chat-view/chat-view.component';
import { PublicationsViewComponent } from './publications-view/publications-view.component';
import { HungryViewComponent } from './hungry-view/hungry-view.component';

export const routes: Routes = [
  { path: '', component: MainViewComponent, children: [
      { path: '', redirectTo: 'profile-view', pathMatch: 'full' },
      { path: 'profile-view', component: ProfileViewComponent, data: { text: 'Profile-View' } },
      { path: 'home-view', component: HomeViewComponent, data: { text: 'Home-View' } },
      { path: 'tourism-view', component: TourismViewComponent, data: { text: 'Tourism-View' } },
      { path: 'events-view', component: EventsViewComponent, data: { text: 'Events-View' } },
      { path: 'weekly-happenings-view', component: WeeklyHappeningsViewComponent, data: { text: 'Weekly-Happenings-View' } },
      { path: 'gastronomy-view', component: GastronomyViewComponent, data: { text: 'Gastronomy-View' } },
      { path: 'chat-view', component: ChatViewComponent, data: { text: 'Chat-View' } },
      { path: 'publications-view', component: PublicationsViewComponent, data: { text: 'Publications-View' } },
      { path: 'hungry-view', component: HungryViewComponent, data: { text: 'Hungry-View' } },
    ]
  },
];
