import { Routes } from '@angular/router';

import { Blog } from './blog/blog';
import { BlogPost } from './blog/blog-post';
import { BLOG_ROUTE_PATH } from './blog/blog.constants';
import { Landing } from './landing/landing';
import { Privacy } from './privacy/privacy';

export const routes: Routes = [
  { path: '', component: Landing },
  { path: 'privacy', component: Privacy },
  { path: BLOG_ROUTE_PATH, component: Blog },
  // `slug` is bound straight onto the component input (withComponentInputBinding).
  { path: `${BLOG_ROUTE_PATH}/:slug`, component: BlogPost },
  { path: '**', redirectTo: '' },
];
