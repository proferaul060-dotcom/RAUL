import { Routes } from '@angular/router';

import { PageNotFoundComponent } from './error-routing/not-found/not-found.component';
import { UncaughtErrorComponent } from './error-routing/error/uncaught-error.component';
import { LoginViewComponent } from './login-view/login-view.component';
import { ProfileRegistrationViewComponent } from './profile-registration-view/profile-registration-view.component';

export const routes: Routes = [
  { path: '', redirectTo: 'login-view', pathMatch: 'full' },
  { path: 'error', component: UncaughtErrorComponent },
  { path: 'login-view', component: LoginViewComponent, data: { text: 'Login-View' } },
  { path: 'profile-registration-view', component: ProfileRegistrationViewComponent, data: { text: 'Profile-Registration-View' } },
  { path: 'main-menu', loadChildren: () => import('./main-menu/main-menu.routes').then(m => m.routes), data: { text: 'Main-Menu' } },
  { path: '**', component: PageNotFoundComponent } // must always be last
];
