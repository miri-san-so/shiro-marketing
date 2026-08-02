import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  ASSET_PATHS,
  BRAND_NAME,
  CTA_SECTION_ID,
  DOWNLOAD_LABEL,
  DOWNLOAD_TOOLTIP,
  DOWNLOAD_TOOLTIP_IDS,
} from '../landing/landing.constants';

/**
 * Site navigation shared by the inner pages (guides index and guide articles):
 * the brand pill on the left, the Download button with its launch tooltip on
 * the right. Both link back to the landing page — Download deep-links to the
 * closing call-to-action via the `#download` fragment, which `Landing` scrolls
 * to on arrival. The landing page keeps its own hero nav, whose button scrolls
 * in place instead of navigating.
 */
@Component({
  selector: 'app-site-nav',
  imports: [RouterLink],
  templateUrl: './site-nav.html',
})
export class SiteNav {
  /** Brand / product name. */
  protected readonly brandName: string = BRAND_NAME;

  /** Frog mascot used as the brand mark. */
  protected readonly brandMark: string = ASSET_PATHS.frog;

  /** Shared label for the download button. */
  protected readonly downloadLabel: string = DOWNLOAD_LABEL;

  /** Tooltip copy revealed on hover or keyboard focus. */
  protected readonly downloadTooltip: string = DOWNLOAD_TOOLTIP;

  /** DOM id linking the download button to its tooltip. */
  protected readonly tooltipId: string = DOWNLOAD_TOOLTIP_IDS.nav;

  /** Fragment that lands the visitor on the landing page's download section. */
  protected readonly downloadFragment: string = CTA_SECTION_ID;
}
