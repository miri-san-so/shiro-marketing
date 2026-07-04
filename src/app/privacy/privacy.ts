import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  PRIVACY_CONTACT_EMAIL,
  PRIVACY_HEADER,
  PRIVACY_LAST_UPDATED,
  PRIVACY_PACKAGE_NAME,
  PRIVACY_SECTIONS,
  type PolicySection,
} from './privacy.constants';

/**
 * Shiro privacy policy page. A static, on-device-only privacy statement served
 * at `/privacy` and linked from the landing page's closing call-to-action. All
 * copy is sourced from `privacy.constants.ts`; this component only exposes it to
 * the template.
 */
@Component({
  selector: 'app-privacy',
  imports: [RouterLink],
  templateUrl: './privacy.html',
})
export class Privacy {
  /** Page title and leading summary paragraph. */
  protected readonly header = PRIVACY_HEADER;

  /** Ordered policy sections. */
  protected readonly sections: readonly PolicySection[] = PRIVACY_SECTIONS;

  /** Date the policy was last revised. */
  protected readonly lastUpdated: string = PRIVACY_LAST_UPDATED;

  /** Android application id the policy applies to. */
  protected readonly packageName: string = PRIVACY_PACKAGE_NAME;

  /** Contact address for privacy questions. */
  protected readonly contactEmail: string = PRIVACY_CONTACT_EMAIL;

  /** `mailto:` href for the contact address. */
  protected readonly contactHref: string = `mailto:${PRIVACY_CONTACT_EMAIL}`;
}
