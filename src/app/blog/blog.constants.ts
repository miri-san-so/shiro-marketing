/**
 * Static content for the Shiro guides (blog). Every post is declared here so the
 * blog components stay purely presentational, exactly like the privacy page.
 * Adding a post is a matter of appending one entry to `BLOG_POSTS` — the index
 * page, the routes and the "next guide" links all derive from this list.
 */

import { BRAND_NAME } from '../landing/landing.constants';

/** Route segment the blog lives under (`/blog`, `/blog/:slug`). */
export const BLOG_ROUTE_PATH: string = 'blog';

/** Absolute route prefix used by `routerLink` bindings. */
export const BLOG_ROUTE_PREFIX: string = `/${BLOG_ROUTE_PATH}`;

/** Label of the link that returns from a post to the guides index. */
export const POST_BACK_LABEL: string = '← All guides';

/** Muted line closing every guide. */
export const POST_FOOTER_NOTE: string =
  `${BRAND_NAME} is an on-device SMS app — your messages are read, sorted and ` +
  `forwarded on your phone, never on a server.`;

/** Public asset paths for the screenshots used by the guides. */
export const BLOG_ASSET_PATHS = {
  forwardingTab: 'blog-forwarding-tab.png',
  forwardingNewRule: 'blog-forwarding-new-rule.png',
  settings: 'blog-settings.png',
  androidDefaultApps: 'blog-android-default-apps.png',
} as const;

/** Heading and intro copy of the guides index. */
export const BLOG_INDEX_HEADER = {
  title: `${BRAND_NAME} Guides`,
  lead:
    `Short, screenshot-by-screenshot walkthroughs of everything ${BRAND_NAME} ` +
    `can do — written for the two questions people ask most.`,
  footer: `More guides land here as ${BRAND_NAME} grows.`,
} as const;

/** Title and description used for the guides index in the browser and search. */
export const BLOG_INDEX_METADATA = {
  title: `${BRAND_NAME} Guides — SMS Forwarding, OTPs & Android Setup`,
  description:
    `Step-by-step ${BRAND_NAME} guides: set up automatic SMS and OTP ` +
    `forwarding on Android, and change your default SMS app back at any time.`,
  path: BLOG_ROUTE_PREFIX,
} as const;

/** A screenshot with its caption. */
export interface BlogFigure {
  readonly image: string;
  readonly alt: string;
  readonly caption: string;
}

/** A numbered step in a walkthrough, optionally illustrated. */
export interface BlogStep {
  readonly title: string;
  readonly text: string;
  readonly figure?: BlogFigure;
}

/** A bullet point with an optional bold lead-in term. */
export interface BlogPoint {
  readonly lead?: string;
  readonly text: string;
}

/** A content block: a paragraph, bullets, numbered steps, a figure or an aside. */
export interface BlogBlock {
  readonly paragraph?: string;
  readonly points?: readonly BlogPoint[];
  readonly steps?: readonly BlogStep[];
  readonly figure?: BlogFigure;
  readonly note?: string;
}

/** A titled section of a guide. */
export interface BlogSection {
  readonly heading: string;
  readonly blocks: readonly BlogBlock[];
}

/** A complete guide: its URL, its search metadata and its body. */
export interface BlogPostContent {
  readonly slug: string;
  readonly title: string;
  readonly metaTitle: string;
  readonly metaDescription: string;
  readonly excerpt: string;
  readonly lead: string;
  readonly published: string;
  readonly readingTime: string;
  readonly sections: readonly BlogSection[];
}

/** Every published guide, newest first. */
export const BLOG_POSTS: readonly BlogPostContent[] = [
  {
    slug: 'auto-forward-sms-otp-android',
    title: 'How to Auto-Forward SMS and OTPs to Another Number on Android',
    metaTitle: `How to Auto-Forward SMS and OTPs on Android — ${BRAND_NAME}`,
    metaDescription:
      'Set up automatic SMS forwarding on Android in under a minute. Forward ' +
      'OTPs, delivery updates or any keyword you choose to a contact, over SMS ' +
      `or WhatsApp, with ${BRAND_NAME}.`,
    excerpt:
      'Forward one-time passcodes, delivery updates or any keyword you pick to ' +
      'another person — set the rule once and it keeps running in the background.',
    published: '2 August 2026',
    readingTime: '3 min read',
    lead:
      `${BRAND_NAME} can pass an incoming message on to someone else the moment ` +
      `it arrives — a one-time passcode to the phone you actually carry, courier ` +
      `updates to whoever is home, or anything containing a word you choose. You ` +
      `set the rule once; ${BRAND_NAME} does the rest quietly in the background.`,
    sections: [
      {
        heading: 'Before you start',
        blocks: [
          {
            paragraph:
              `Forwarding only runs while ${BRAND_NAME} is your default SMS app — ` +
              `Android hands full access to incoming messages to the default app ` +
              `and to nothing else. If you have not switched yet, ${BRAND_NAME} ` +
              `asks you on first launch, and you can always change it later from ` +
              `the Settings tab.`,
          },
        ],
      },
      {
        heading: 'Set up your first forwarding rule',
        blocks: [
          {
            steps: [
              {
                title: 'Open the Forwarding tab',
                text:
                  'Tap the third icon in the bottom navigation bar — the ' +
                  'double-arrow. It opens the Forwarding screen, which lists ' +
                  'every rule you have and shows how many are active at the top.',
                figure: {
                  image: BLOG_ASSET_PATHS.forwardingTab,
                  alt:
                    `The ${BRAND_NAME} Forwarding screen with the third ` +
                    'bottom-navigation icon selected and one active OTP rule',
                  caption:
                    'The Forwarding tab — the third icon in the bottom bar.',
                },
              },
              {
                title: 'Tap the + button',
                text:
                  'The black + in the top-right corner opens the "a new path ' +
                  'forward" sheet. A whole rule is three choices and a save.',
                figure: {
                  image: BLOG_ASSET_PATHS.forwardingNewRule,
                  alt:
                    'The new forwarding rule sheet showing the OTP, Deliveries ' +
                    'and Custom message types, a contact picker and an SMS or ' +
                    'WhatsApp channel choice',
                  caption:
                    'Message type, recipient and channel — the entire rule fits ' +
                    'in one sheet.',
                },
              },
              {
                title: 'Choose the message type',
                text:
                  'Pick what should trigger the rule: OTP, Deliveries, or ' +
                  'Custom. Choose Custom and you type your own keyword — from ' +
                  'then on, any message whose text contains that word is ' +
                  'forwarded.',
              },
              {
                title: 'Pick who receives it',
                text:
                  'Tap "Choose contact" under "Send to" and select the person ' +
                  'from your contacts. Then pick the channel the copy goes out ' +
                  'on — SMS or WhatsApp.',
              },
              {
                title: 'Save the rule',
                text:
                  'Tap Save. The rule appears on the Forwarding screen with a ' +
                  'green toggle beside it, and from that moment every matching ' +
                  'message is sent on automatically. You never have to open ' +
                  `${BRAND_NAME} again for it to work.`,
              },
            ],
          },
        ],
      },
      {
        heading: 'Which message type should you pick?',
        blocks: [
          {
            points: [
              {
                lead: 'OTP.',
                text:
                  ' Forwards one-time passcodes and verification codes. This is ' +
                  'the one to use when a SIM lives in a phone you do not carry ' +
                  'around, or when someone else needs the code to finish a ' +
                  'payment or a login.',
              },
              {
                lead: 'Deliveries.',
                text:
                  ' Forwards courier and order updates, so whoever is actually ' +
                  'at the door knows the package is arriving.',
              },
              {
                lead: 'Custom.',
                text:
                  ' You supply the keyword. If an incoming message contains it, ' +
                  'the message is forwarded — useful for words like "debited", ' +
                  'a school name, or a landlord\'s name.',
              },
            ],
          },
          {
            note:
              'Keyword matching reads the body of the message, so choose a word ' +
              'that appears only in the messages you actually want passed on. A ' +
              'very common word will forward far more than you expect.',
          },
        ],
      },
      {
        heading: 'Managing the rules you already have',
        blocks: [
          {
            points: [
              {
                lead: 'Pause without deleting.',
                text:
                  ' The green toggle beside a rule turns it off and leaves it in ' +
                  'the list, ready to switch back on.',
              },
              {
                lead: 'Delete.',
                text: ' The red bin icon removes the rule for good.',
              },
              {
                lead: 'Add more.',
                text:
                  ' Tap + again for another rule — a different keyword, a ' +
                  'different contact, or both. The counter at the top of the ' +
                  'screen tracks how many you have.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Good to know',
        blocks: [
          {
            points: [
              {
                lead: 'It is your phone doing the sending.',
                text:
                  ` Forwarded messages go out from your device over your normal ` +
                  `SMS or WhatsApp — nothing is routed through a ${BRAND_NAME} ` +
                  `server, and your usual carrier rates apply.`,
              },
              {
                lead: 'It keeps running on its own.',
                text:
                  ` Rules work in the background. You do not need to keep ` +
                  `${BRAND_NAME} open, or open at all.`,
              },
              {
                lead: 'Nothing moves unless you asked for it.',
                text:
                  ' With no rule saved, nothing is ever forwarded. Every ' +
                  'forward is something you configured.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    slug: 'change-default-sms-app-android',
    title: 'How to Change Your Default SMS App on Android',
    metaTitle: `How to Change Your Default SMS App on Android — ${BRAND_NAME}`,
    metaDescription:
      `Switch your default SMS app back to Messages — or any other app — in four ` +
      `taps from ${BRAND_NAME}'s settings, without losing a single conversation.`,
    excerpt:
      `Going back to Messages, or moving to another app? Change the default ` +
      `straight from ${BRAND_NAME}'s Settings tab — no conversation is lost.`,
    published: '2 August 2026',
    readingTime: '2 min read',
    lead:
      `Trying ${BRAND_NAME} and want your old messaging app back — or simply ` +
      `moving from one SMS app to another? The switch takes four taps, starts ` +
      `inside ${BRAND_NAME}, and leaves every conversation exactly where it is.`,
    sections: [
      {
        heading: `Switch away from ${BRAND_NAME} in four taps`,
        blocks: [
          {
            steps: [
              {
                title: 'Open the Settings tab',
                text:
                  'Tap the fourth icon in the bottom navigation bar — the gear. ' +
                  '"Default SMS App" is the very first row on that screen.',
                figure: {
                  image: BLOG_ASSET_PATHS.settings,
                  alt:
                    `The ${BRAND_NAME} Settings screen with Default SMS App, OTP ` +
                    'Overlay and Re-run Sorting rows',
                  caption:
                    'Settings — the fourth icon. The row you want is right at ' +
                    'the top.',
                },
              },
              {
                title: 'Tap Change',
                text:
                  `The row reads "${BRAND_NAME} is the default SMS app". Tap ` +
                  'Change on the right-hand side and Android takes over from here.',
              },
              {
                title: 'Tap SMS app',
                text:
                  'Android opens its own Default apps screen, listing your ' +
                  `browser, phone, home screen and SMS app. The SMS app row will ` +
                  `be showing ${BRAND_NAME} — tap it.`,
                figure: {
                  image: BLOG_ASSET_PATHS.androidDefaultApps,
                  alt:
                    "Android's Default apps screen with the SMS app row set to " +
                    BRAND_NAME,
                  caption:
                    "Android's own Default apps screen — the SMS app row is " +
                    'what you are after.',
                },
              },
              {
                title: 'Pick your app',
                text:
                  'Choose Messages, or whichever app you prefer, and confirm the ' +
                  'prompt. The change takes effect immediately — the next message ' +
                  'that arrives lands in the app you just picked.',
              },
            ],
          },
        ],
      },
      {
        heading: 'Prefer to start from Android Settings?',
        blocks: [
          {
            paragraph:
              'The same screen is reachable without opening any messaging app: ' +
              'Settings → Apps → Default apps → SMS app. The exact wording ' +
              'shifts a little between manufacturers — on some phones it is ' +
              'listed under "Choose default apps" — but the SMS app row is ' +
              'always there.',
          },
        ],
      },
      {
        heading: 'What happens to your messages',
        blocks: [
          {
            paragraph:
              'Nothing is lost. SMS live in Android\'s system message store, ' +
              'which every SMS app reads from — so the conversations you had in ' +
              `${BRAND_NAME} are the same conversations your new default app ` +
              'opens with. Changing the default only changes which app receives, ' +
              'sends and displays them.',
          },
        ],
      },
      {
        heading: `What pauses while ${BRAND_NAME} is not the default`,
        blocks: [
          {
            paragraph:
              'Android reserves full message access for the default SMS app, so ' +
              `a few ${BRAND_NAME} features go quiet until you switch back:`,
          },
          {
            points: [
              {
                lead: 'Auto-forwarding rules.',
                text:
                  ' They stop firing, but they are not deleted — they are still ' +
                  'listed on the Forwarding tab.',
              },
              {
                lead: 'The OTP overlay.',
                text:
                  ' The floating bubble that lets you copy a passcode without ' +
                  'switching apps needs incoming messages to reach ' +
                  `${BRAND_NAME}.`,
              },
              {
                lead: 'Notifications and sorting.',
                text:
                  ' New messages are announced and categorised by whichever app ' +
                  'is now the default.',
              },
            ],
          },
        ],
      },
      {
        heading: `Coming back to ${BRAND_NAME}`,
        blocks: [
          {
            paragraph:
              'Exactly the same path in reverse: Settings → Apps → Default apps ' +
              `→ SMS app → ${BRAND_NAME}. Your forwarding rules and settings are ` +
              'stored on the device, so they are still there — and start working ' +
              'again the moment the default flips back.',
          },
        ],
      },
    ],
  },
];

/**
 * Finds a guide by its URL slug.
 * @param slug Slug taken from the `/blog/:slug` route.
 * @returns The matching guide, or `null` when the slug is unknown.
 */
export function findBlogPost(slug: string | null | undefined): BlogPostContent | null {
  try {
    if (!slug) {
      return null;
    }
    return BLOG_POSTS.find((post: BlogPostContent): boolean => post?.slug === slug) ?? null;
  } catch (error) {
    console.error('Shiro: unable to resolve the requested guide.', error);
    return null;
  }
}

/**
 * Finds the first screenshot a guide renders. It is the page's Largest
 * Contentful Paint element, so the template loads that one eagerly.
 * @param post The guide being rendered.
 * @returns The image path, or `null` when the guide has no screenshot.
 */
export function findLeadFigureImage(post: BlogPostContent | null): string | null {
  try {
    for (const section of post?.sections ?? []) {
      for (const block of section?.blocks ?? []) {
        const stepImage: string | undefined = block.steps?.find(
          (step: BlogStep): boolean => !!step?.figure?.image,
        )?.figure?.image;
        const blockImage: string | undefined = block.figure?.image;
        if (stepImage ?? blockImage) {
          return stepImage ?? blockImage ?? null;
        }
      }
    }
    return null;
  } catch (error) {
    console.error('Shiro: unable to resolve the guide lead image.', error);
    return null;
  }
}

/**
 * Finds the guide to suggest after the current one, wrapping around the list.
 * @param slug Slug of the guide currently being read.
 * @returns The next guide, or `null` when there is no other guide to show.
 */
export function findNextBlogPost(slug: string | null | undefined): BlogPostContent | null {
  try {
    if (!slug || BLOG_POSTS.length < 2) {
      return null;
    }
    const currentIndex: number = BLOG_POSTS.findIndex(
      (post: BlogPostContent): boolean => post?.slug === slug,
    );
    if (currentIndex < 0) {
      return null;
    }
    return BLOG_POSTS[(currentIndex + 1) % BLOG_POSTS.length] ?? null;
  } catch (error) {
    console.error('Shiro: unable to resolve the next guide.', error);
    return null;
  }
}
