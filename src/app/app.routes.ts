import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { AuthViewComponent } from './auth-view/auth-view.component';
import { RegistrationViewComponent } from './registration-view/registration-view.component';

export const routes: Routes = [
  { path: '', redirectTo: 'auth-view', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'auth-view', component: AuthViewComponent, data: { text: 'Auth-View' } },
  { path: 'registration-view', component: RegistrationViewComponent, data: { text: 'Registration-View' } },
  { path: 'main-view', loadChildren: () => import('./main-view/main-view.routes').then(m => m.routes), data: { text: 'Main-View' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
