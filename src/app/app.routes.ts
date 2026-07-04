import { Routes } from '@angular/router';

import { Landing } from './landing/landing';
import { Privacy } from './privacy/privacy';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'privacy', component: Privacy },
];
