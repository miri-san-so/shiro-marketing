import { Component, computed, effect, inject, input, type Signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { Seo } from '../shared/seo';
import { SiteNav } from '../shared/site-nav';
import {
  BLOG_INDEX_HEADER,
  BLOG_INDEX_METADATA,
  BLOG_ROUTE_PREFIX,
  POST_BACK_LABEL,
  POST_FOOTER_NOTE,
  findBlogPost,
  findLeadFigureImage,
  findNextBlogPost,
  type BlogPostContent,
} from './blog.constants';

/**
 * A single guide served at `/blog/:slug`. The slug arrives as a routed
 * component input (see `withComponentInputBinding` in `app.config.ts`), so
 * following the "next guide" link re-resolves the article without a reload.
 * Unknown slugs render a short not-found panel instead of a blank page.
 */
@Component({
  selector: 'app-blog-post',
  imports: [RouterLink, SiteNav],
  templateUrl: './blog-post.html',
})
export class BlogPost {
  /** URL slug bound from the `/blog/:slug` route parameter. */
  public readonly slug = input<string>('');

  /** The guide matching the current slug, or `null` when it does not exist. */
  protected readonly post: Signal<BlogPostContent | null> = computed(
    (): BlogPostContent | null => findBlogPost(this.slug()),
  );

  /** The guide suggested at the foot of this one. */
  protected readonly nextPost: Signal<BlogPostContent | null> = computed(
    (): BlogPostContent | null => findNextBlogPost(this.slug()),
  );

  /** First screenshot in the guide — the LCP image, loaded eagerly. */
  protected readonly leadImage: Signal<string | null> = computed(
    (): string | null => findLeadFigureImage(this.post()),
  );

  /** Route prefix used by the back and "next guide" links. */
  protected readonly blogRoutePrefix: string = BLOG_ROUTE_PREFIX;

  /** Label of the link back to the guides index. */
  protected readonly backLabel: string = POST_BACK_LABEL;

  /** Muted line closing every guide. */
  protected readonly footerNote: string = POST_FOOTER_NOTE;

  /** Copy reused for the not-found panel's heading. */
  protected readonly indexTitle: string = BLOG_INDEX_HEADER.title;

  /** Head-tag service used to title and describe the page. */
  private readonly seo: Seo = inject(Seo);

  constructor() {
    try {
      // Re-applies the head tags whenever the routed slug changes.
      effect((): void => this.applyMetadata(this.post()));
    } catch (error) {
      console.error('Shiro: unable to watch the guide for metadata changes.', error);
    }
  }

  /**
   * Pushes the current guide's title and description into the document head.
   * An unknown slug falls back to the guides index metadata so the tab never
   * keeps the previous page's title.
   * @param post The resolved guide, or `null` for an unknown slug.
   * @returns void
   */
  private applyMetadata(post: BlogPostContent | null): void {
    try {
      if (!post) {
        this.seo.apply(BLOG_INDEX_METADATA);
        return;
      }
      this.seo.apply({
        title: post.metaTitle,
        description: post.metaDescription,
        path: `${this.blogRoutePrefix}/${post.slug}`,
      });
    } catch (error) {
      console.error('Shiro: unable to apply the guide metadata.', error);
    }
  }
}
