import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Seo } from '../shared/seo';
import { SiteNav } from '../shared/site-nav';
import {
  BLOG_INDEX_HEADER,
  BLOG_INDEX_METADATA,
  BLOG_POSTS,
  BLOG_ROUTE_PREFIX,
  type BlogPostContent,
} from './blog.constants';

/**
 * Guides index served at `/blog`. Lists every published guide as a card linking
 * to `/blog/:slug`. All copy comes from `blog.constants.ts`.
 */
@Component({
  selector: 'app-blog',
  imports: [RouterLink, SiteNav],
  templateUrl: './blog.html',
})
export class Blog {
  /** Page heading, intro line and footer note. */
  protected readonly header = BLOG_INDEX_HEADER;

  /** Published guides, newest first. */
  protected readonly posts: readonly BlogPostContent[] = BLOG_POSTS;

  /** Route prefix used to build each card's link. */
  protected readonly blogRoutePrefix: string = BLOG_ROUTE_PREFIX;

  /** Head-tag service used to title the page. */
  private readonly seo: Seo = inject(Seo);

  constructor() {
    try {
      this.seo.apply(BLOG_INDEX_METADATA);
    } catch (error) {
      console.error('Shiro: unable to apply the guides index metadata.', error);
    }
  }
}
