/**
 * Static content & asset references for the Shiro marketing landing page.
 * Centralised so repeated strings (the brand name, the shared "Download"
 * label and asset paths) are declared exactly once.
 */

/** Brand / product name. */
export const BRAND_NAME: string = 'Shiro';

/** Shared label used by the navigation and closing call-to-action buttons. */
export const DOWNLOAD_LABEL: string = 'Download';

/** Hover / focus tooltip shown on the download buttons before launch. */
export const DOWNLOAD_TOOLTIP: string = 'Launching in 3 days';

/** DOM ids of the download tooltips, referenced via `aria-describedby`. */
export const DOWNLOAD_TOOLTIP_IDS = {
  nav: 'download-tooltip-nav',
  cta: 'download-tooltip-cta',
} as const;

/** DOM id of the closing call-to-action section (the smooth-scroll target). */
export const CTA_SECTION_ID: string = 'download';

/** Public asset paths, served from the Angular `public/` folder at the web root. */
export const ASSET_PATHS = {
  frog: 'frog.png',
  frogFab: 'frog-fab.png',
  phoneInbox: 'phone-inbox.jpg',
  phoneFocus: 'phone-focus.jpg',
  phoneForwarding: 'phone-forwarding.jpg',
} as const;

/** Hero headline, supporting line and feature-check labels. */
export const HERO_CONTENT = {
  headline: 'New Age SMS Experience for Android',
  subheadline: 'Shiro Helps you find the right message quicker',
  checks: ['SMS Forwarding', 'Fast Search', 'Bulk Clean up'] as readonly string[],
} as const;

/** Closing call-to-action copy. */
export const CTA_CONTENT = {
  heading: 'Ready for the Modern SMS Experience?',
  privacyLabel: 'Privacy Policy',
  guidesLabel: 'Guides',
} as const;

/** Title and description restored on the landing page after a navigation. */
export const LANDING_METADATA = {
  title: `${BRAND_NAME} — New Age SMS Experience for Android`,
  description:
    `${BRAND_NAME} helps you find the right message quicker — a new age SMS ` +
    `experience for Android with SMS forwarding, fast search and bulk clean up.`,
  path: '/',
} as const;

/** Available feature icons (inline tabler SVGs rendered in the template). */
export type FeatureIcon = 'label' | 'eye';

/** Which side of the centred phone mockup a callout sits on (desktop layout). */
export type MediaSide = 'left' | 'right';

/** A single feature highlight paired with a phone mockup. */
export interface FeatureHighlight {
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly imageAlt: string;
  readonly icon: FeatureIcon;
  readonly mediaSide: MediaSide;
}

/** Ordered feature highlights shown between the hero and the closing CTA. */
export const FEATURES: readonly FeatureHighlight[] = [
  {
    title: 'Clean Design',
    description: 'Design award style',
    image: ASSET_PATHS.phoneInbox,
    imageAlt: 'Shiro inbox grouping SMS messages by day',
    icon: 'label',
    mediaSide: 'left',
  },
  {
    title: 'Focus View',
    description: 'One message at time',
    image: ASSET_PATHS.phoneFocus,
    imageAlt: 'Shiro focus view showing a single expanded message with a reply box',
    icon: 'eye',
    mediaSide: 'right',
  },
  {
    title: 'Auto Forwarding',
    description: 'Forward messages based on selected keyword',
    image: ASSET_PATHS.phoneForwarding,
    imageAlt: 'Shiro auto-forwarding screen with per-contact toggles',
    icon: 'label',
    mediaSide: 'left',
  },
];
