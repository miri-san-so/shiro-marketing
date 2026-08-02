import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** Social preview image shipped in `public/`, shared by every page. */
const DEFAULT_SOCIAL_IMAGE: string = 'shiro-meta.png';

/** `rel` value of the canonical link element kept in sync by this service. */
const CANONICAL_REL: string = 'canonical';

/** Per-page metadata applied on navigation. */
export interface PageMetadata {
  /** Browser/tab title and social preview title. */
  readonly title: string;
  /** Meta description and social preview description. */
  readonly description: string;
  /** Absolute in-app path of the page, e.g. `/blog/some-slug`. */
  readonly path: string;
  /** Optional social preview image path, relative to the web root. */
  readonly image?: string;
}

/**
 * Keeps the document title, description, Open Graph / Twitter tags and the
 * canonical link in step with the routed page. The static tags in `index.html`
 * cover the first paint; this service updates them on client-side navigation so
 * a shared blog URL never carries the landing page's title.
 */
@Injectable({ providedIn: 'root' })
export class Seo {
  /** Angular's document title service. */
  private readonly titleService: Title = inject(Title);

  /** Angular's meta tag service. */
  private readonly metaService: Meta = inject(Meta);

  /** Document reference used for the canonical `<link>` element. */
  private readonly documentRef: Document = inject(DOCUMENT);

  /**
   * Applies a page's metadata to the document head.
   * @param metadata Title, description, path and optional preview image.
   * @returns void
   */
  public apply(metadata: PageMetadata): void {
    try {
      if (!metadata?.title) {
        return;
      }

      const absoluteUrl: string = this.toAbsoluteUrl(metadata.path);
      const imagePath: string = metadata.image ?? DEFAULT_SOCIAL_IMAGE;

      this.titleService.setTitle(metadata.title);
      this.metaService.updateTag({ name: 'description', content: metadata.description });
      this.metaService.updateTag({ property: 'og:title', content: metadata.title });
      this.metaService.updateTag({
        property: 'og:description',
        content: metadata.description,
      });
      this.metaService.updateTag({ property: 'og:url', content: absoluteUrl });
      this.metaService.updateTag({ property: 'og:image', content: imagePath });
      this.metaService.updateTag({ name: 'twitter:title', content: metadata.title });
      this.metaService.updateTag({
        name: 'twitter:description',
        content: metadata.description,
      });
      this.metaService.updateTag({ name: 'twitter:image', content: imagePath });
      this.setCanonicalUrl(absoluteUrl);
    } catch (error) {
      console.error('Shiro: unable to apply page metadata.', error);
    }
  }

  /**
   * Builds an absolute URL for a path using the current origin when available.
   * @param path In-app path such as `/blog`.
   * @returns The absolute URL, or the path itself when there is no origin.
   */
  private toAbsoluteUrl(path: string): string {
    try {
      const origin: string = this.documentRef?.defaultView?.location?.origin ?? '';
      const safePath: string = path?.startsWith('/') ? path : `/${path ?? ''}`;
      return origin ? `${origin}${safePath}` : safePath;
    } catch (error) {
      console.error('Shiro: unable to build the canonical URL.', error);
      return path ?? '/';
    }
  }

  /**
   * Creates or updates the canonical `<link>` element in the document head.
   * @param absoluteUrl Canonical URL for the current page.
   * @returns void
   */
  private setCanonicalUrl(absoluteUrl: string): void {
    try {
      const head: HTMLHeadElement | null = this.documentRef?.head ?? null;
      if (!head) {
        return;
      }

      const existingLink: HTMLLinkElement | null = head.querySelector(
        `link[rel="${CANONICAL_REL}"]`,
      );
      const canonicalLink: HTMLLinkElement =
        existingLink ?? this.documentRef.createElement('link');
      canonicalLink.setAttribute('rel', CANONICAL_REL);
      canonicalLink.setAttribute('href', absoluteUrl);

      if (!existingLink) {
        head.appendChild(canonicalLink);
      }
    } catch (error) {
      console.error('Shiro: unable to update the canonical link.', error);
    }
  }
}
