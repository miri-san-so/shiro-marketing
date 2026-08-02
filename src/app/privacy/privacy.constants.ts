/**
 * Static content for the Shiro privacy policy page. Centralised here so the
 * legal copy lives in exactly one place and the component/template stay purely
 * presentational. Wording mirrors the app's on-device, no-network design.
 */

import { BRAND_NAME } from '../landing/landing.constants';

/** Public contact address for privacy questions. */
export const PRIVACY_CONTACT_EMAIL: string = 'mihirsodawalla01@gmail.com';

/** Android application id the policy applies to. */
export const PRIVACY_PACKAGE_NAME: string = 'dev.shiro';

/** Human-readable date the policy was last revised. */
export const PRIVACY_LAST_UPDATED: string = '4 July 2026';

/** Page heading and the leading summary paragraph. */
export const PRIVACY_HEADER = {
  title: `Privacy Policy — ${BRAND_NAME}`,
  lead:
    `${BRAND_NAME} is an on-device SMS organizer. This policy explains what the ` +
    `app accesses and why. The short version: everything happens on your phone. ` +
    `${BRAND_NAME} has no internet permission, sends nothing to any server, and ` +
    `shares nothing with anyone.`,
} as const;

/** Title and description used for the privacy page in the browser and search. */
export const PRIVACY_METADATA = {
  title: `Privacy Policy — ${BRAND_NAME}`,
  description:
    `${BRAND_NAME} is an on-device SMS organizer with no internet permission: ` +
    `nothing is collected, transmitted or shared. Read the full policy.`,
  path: '/privacy',
} as const;

/** A list item with an optional bold lead-in term. */
export interface PolicyPoint {
  readonly lead?: string;
  readonly text: string;
}

/** A content block within a section: a paragraph, or an intro plus bullet list. */
export interface PolicyBlock {
  readonly paragraph?: string;
  readonly points?: readonly PolicyPoint[];
}

/** A titled section of the policy. */
export interface PolicySection {
  readonly heading: string;
  readonly blocks: readonly PolicyBlock[];
}

/** Ordered sections rendered on the privacy page. */
export const PRIVACY_SECTIONS: readonly PolicySection[] = [
  {
    heading: 'Summary',
    blocks: [
      {
        points: [
          {
            lead: 'No network access.',
            text:
              ` ${BRAND_NAME} does not request the INTERNET permission. It cannot ` +
              `and does not transmit any data off your device.`,
          },
          {
            lead: 'No accounts, no sign-in, no tracking.',
            text:
              ' There is no analytics, no advertising, and no third-party SDK ' +
              'that collects data.',
          },
          {
            lead: 'All processing is local.',
            text:
              ' Message sorting (OTP, transactions, promotions, spam, etc.) is ' +
              'performed entirely on-device using deterministic rules. No ' +
              'artificial-intelligence model, cloud service, or remote endpoint ' +
              'is involved.',
          },
        ],
      },
    ],
  },
  {
    heading: 'Information Shiro accesses (and why)',
    blocks: [
      {
        paragraph:
          `${BRAND_NAME} is designed to function as your default SMS app, which ` +
          `requires access to the following. This information is used only on ` +
          `your device, only to provide the app's features, and is never ` +
          `collected, stored off-device, or shared.`,
      },
      {
        points: [
          {
            lead: 'SMS messages (read, receive, send).',
            text:
              ' To display your conversations, categorize messages, search them, ' +
              'and let you send replies — the core function of an SMS app. Sent ' +
              "and received messages live in Android's system SMS store, the same " +
              `store used by any SMS app; ${BRAND_NAME} does not copy them anywhere else.`,
          },
          {
            lead: 'Contacts.',
            text:
              ' Read locally to show a contact\'s name instead of a bare phone ' +
              `number. Contact data is not stored by ${BRAND_NAME} and never leaves ` +
              'the device.',
          },
          {
            lead: 'Display over other apps (optional).',
            text:
              ` If you enable the OTP overlay, ${BRAND_NAME} briefly shows a ` +
              'one-time passcode in a floating bubble so you can copy it without ' +
              'switching apps. This is optional and off unless you turn it on.',
          },
          {
            lead: 'Notifications.',
            text: ' To alert you to new messages.',
          },
        ],
      },
    ],
  },
  {
    heading: 'On-device storage',
    blocks: [
      {
        paragraph:
          `To sort your inbox quickly, ${BRAND_NAME} keeps a local categorization ` +
          `cache (e.g. "this message is an OTP") in app-private storage on your ` +
          `device. This data never leaves the phone and is permanently deleted ` +
          `when you uninstall the app.`,
      },
    ],
  },
  {
    heading: 'Message forwarding (optional)',
    blocks: [
      {
        paragraph:
          `${BRAND_NAME} includes an optional auto-forwarding feature. If — and ` +
          `only if — you create a forwarding rule, ${BRAND_NAME} will send ` +
          `(forward) matching messages as SMS to the phone number(s) you specify. ` +
          `Nothing is forwarded unless you configure a rule, and forwarding ` +
          `happens via your device's normal SMS, not through any ${BRAND_NAME} server.`,
      },
    ],
  },
  {
    heading: 'Data sharing',
    blocks: [
      {
        paragraph:
          `${BRAND_NAME} does not sell, share, or transmit your data to us or to ` +
          `any third party. Because the app has no network access, there is no ` +
          `mechanism for it to do so.`,
      },
    ],
  },
  {
    heading: 'Children',
    blocks: [
      {
        paragraph:
          `${BRAND_NAME} is not directed to children and does not knowingly ` +
          `collect information from children.`,
      },
    ],
  },
  {
    heading: 'Changes to this policy',
    blocks: [
      {
        paragraph:
          'If this policy changes, the updated version will be posted at this ' +
          'same location with a revised "Last updated" date.',
      },
    ],
  },
];
