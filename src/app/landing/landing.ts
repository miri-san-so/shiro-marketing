import {
  Component,
  ElementRef,
  OnDestroy,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { BLOG_ROUTE_PREFIX } from '../blog/blog.constants';
import { Seo } from '../shared/seo';
import {
  ASSET_PATHS,
  BRAND_NAME,
  CTA_CONTENT,
  CTA_SECTION_ID,
  DOWNLOAD_LABEL,
  DOWNLOAD_TOOLTIP,
  DOWNLOAD_TOOLTIP_IDS,
  FEATURES,
  HERO_CONTENT,
  LANDING_METADATA,
  type FeatureHighlight,
} from './landing.constants';

/** Centre line of the scroll viewport — a step activates when it crosses this. */
const CENTRE_LINE_ROOT_MARGIN = '-50% 0px -50% 0px';

/** Marker attribute carrying the step index that should become active. */
const STEP_INDEX_ATTRIBUTE = 'data-index';

/**
 * Shiro marketing landing page: a responsive single-page experience with a
 * fixed green gradient frame, a scroll-driven pinned-phone showcase whose
 * captions alternate left/right, a closing call-to-action and a sticky frog.
 */
@Component({
  selector: 'app-landing',
  imports: [RouterLink],
  templateUrl: './landing.html',
})
export class Landing implements OnDestroy {
  /** Brand name shown in the navigation. */
  protected readonly brandName: string = BRAND_NAME;

  /** Shared label for the download buttons. */
  protected readonly downloadLabel: string = DOWNLOAD_LABEL;

  /** Tooltip copy revealed when a download button is hovered or focused. */
  protected readonly downloadTooltip: string = DOWNLOAD_TOOLTIP;

  /** DOM ids linking each download button to its tooltip. */
  protected readonly downloadTooltipIds = DOWNLOAD_TOOLTIP_IDS;

  /** DOM id of the closing call-to-action (the smooth-scroll target). */
  protected readonly ctaSectionId: string = CTA_SECTION_ID;

  /** Public asset paths referenced by the template. */
  protected readonly assets = ASSET_PATHS;

  /** Hero copy. */
  protected readonly hero = HERO_CONTENT;

  /** Closing call-to-action copy. */
  protected readonly cta = CTA_CONTENT;

  /** Route prefix of the guides index, linked from the call-to-action. */
  protected readonly blogRoutePrefix: string = BLOG_ROUTE_PREFIX;

  /** Ordered feature highlights paired with phone mockups. */
  protected readonly features: readonly FeatureHighlight[] = FEATURES;

  /** Index of the currently active showcase step (drives the pinned phone). */
  protected readonly active = signal(0);

  /** The white scrolling panel — used as the IntersectionObserver root. */
  private readonly scroller = viewChild<ElementRef<HTMLElement>>('scroller');

  /** Invisible per-step markers observed to compute the active step. */
  private readonly markers = viewChildren<ElementRef<HTMLElement>>('marker');

  /** Document reference used for smooth, in-page scrolling. */
  private readonly documentRef: Document = inject(DOCUMENT);

  /** Head-tag service used to restore the landing title after a navigation. */
  private readonly seo: Seo = inject(Seo);

  /** Current route, read for the `#download` deep link used by the guides. */
  private readonly route: ActivatedRoute = inject(ActivatedRoute);

  /** Observer watching the step markers; retained so it can be disconnected. */
  private observer: IntersectionObserver | null = null;

  constructor() {
    try {
      this.seo.apply(LANDING_METADATA);
      // Runs once in the browser after the first render, when the markers and
      // scroll container exist in the DOM.
      afterNextRender((): void => {
        this.observeSteps();
        this.honourDownloadFragment();
      });
    } catch (error) {
      console.error('Shiro: unable to schedule showcase observer setup.', error);
    }
  }

  /**
   * Scrolls the white panel to the closing call-to-action section. Triggered by
   * the navigation "Download" button and by the `#download` deep link.
   * @param behavior Scroll behaviour; deep links jump instantly.
   * @returns void
   */
  protected scrollToDownload(behavior: ScrollBehavior = 'smooth'): void {
    try {
      const targetSection: HTMLElement | null =
        this.documentRef?.getElementById(this.ctaSectionId) ?? null;
      targetSection?.scrollIntoView({ behavior, block: 'center' });
    } catch (error) {
      console.error('Shiro: unable to scroll to the download section.', error);
    }
  }

  /**
   * Jumps straight to the download section when the landing page was opened
   * with the `#download` fragment — the link the guides' navigation uses.
   * @returns void
   */
  private honourDownloadFragment(): void {
    try {
      const fragment: string | null = this.route?.snapshot?.fragment ?? null;
      if (fragment === this.ctaSectionId) {
        this.scrollToDownload('auto');
      }
    } catch (error) {
      console.error('Shiro: unable to handle the download deep link.', error);
    }
  }

  /**
   * Handles the primary download action from the closing call-to-action.
   * Currently a placeholder to be wired to the real app-store / download flow.
   * @returns void
   */
  protected onDownload(): void {
    try {
      // Placeholder: connect to the actual app-store link when available.
      this.scrollToDownload();
    } catch (error) {
      console.error('Shiro: unable to start the download action.', error);
    }
  }

  /**
   * Observes the per-step markers against the scroll viewport's centre line so
   * the active step (and therefore the pinned phone + caption) updates as the
   * user scrolls.
   * @returns void
   */
  private observeSteps(): void {
    try {
      const rootElement: HTMLElement | null = this.scroller()?.nativeElement ?? null;
      const markerElements: readonly ElementRef<HTMLElement>[] = this.markers();
      if (!markerElements?.length) {
        return;
      }

      const options: IntersectionObserverInit = {
        root: rootElement,
        rootMargin: CENTRE_LINE_ROOT_MARGIN,
        threshold: 0,
      };
      this.observer = new IntersectionObserver(
        (entries: IntersectionObserverEntry[]): void => this.onStepsIntersect(entries),
        options,
      );

      for (const markerRef of markerElements) {
        const markerElement: HTMLElement | null = markerRef?.nativeElement ?? null;
        if (markerElement) {
          this.observer.observe(markerElement);
        }
      }
    } catch (error) {
      console.error('Shiro: unable to set up the showcase scroll observer.', error);
    }
  }

  /**
   * Activates whichever step marker is currently crossing the viewport centre.
   * @param entries Observer entries for the step markers.
   * @returns void
   */
  private onStepsIntersect(entries: IntersectionObserverEntry[]): void {
    try {
      for (const entry of entries) {
        if (entry?.isIntersecting) {
          const rawIndex: string | null = entry.target?.getAttribute(STEP_INDEX_ATTRIBUTE) ?? null;
          const parsedIndex: number = Number(rawIndex);
          if (!Number.isNaN(parsedIndex)) {
            this.active.set(parsedIndex);
          }
        }
      }
    } catch (error) {
      console.error('Shiro: showcase observer callback failed.', error);
    }
  }

  /**
   * Disconnects the IntersectionObserver when the component is destroyed.
   * @returns void
   */
  public ngOnDestroy(): void {
    try {
      this.observer?.disconnect();
      this.observer = null;
    } catch (error) {
      console.error('Shiro: unable to tear down the showcase observer.', error);
    }
  }
}
