import type { Metadata } from "next";

import { LegalShell } from "../components/legal-shell";

export const metadata: Metadata = {
  title: "Privacy Policy Draft",
  description: "Draft privacy notice for the PocketTrip mobile app.",
  robots: { index: false, follow: false },
};

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy, in plain language." summary="A draft notice about information used by the current PocketTrip mobile app. It describes the app’s present local-only design and must be completed and reviewed before it is treated as an effective policy.">
      <p className="legal-meta">Draft effective date: <strong>[YYYY-MM-DD]</strong> · Operator: <strong>[LEGAL NAME OR INDIVIDUAL OPERATOR]</strong></p>

      <section>
        <h2>1. Who this draft is for</h2>
        <p>This draft concerns the PocketTrip iOS and Android application (the “App”) operated by <strong>[LEGAL NAME OR INDIVIDUAL OPERATOR]</strong> (“PocketTrip,” “we,” “us,” or “our”). The operator’s mailing address is <strong>[BUSINESS OR CONTACT ADDRESS, IF REQUIRED]</strong> and the privacy contact is <strong>[PRIVACY CONTACT EMAIL]</strong>.</p>
        <p>This draft covers the mobile app only. The landing page does not currently ask visitors for trip details or contact information. Before adding forms, analytics, advertising, or other website data collection, describe the website’s actual hosting and data practices in the final notice.</p>
        <p>These details are placeholders. Confirm the actual operator, contact information, app distribution setup, and where the App will be offered before publishing a final notice. This draft describes the current version and may need revision as the App changes.</p>
      </section>

      <section>
        <h2>2. Information you enter</h2>
        <p>The current App lets you create trips and activities. A trip can contain a destination, start date, and end date. An activity can contain a title, date, optional time, and completion status. The App also stores record identifiers so it can find and update those entries.</p>
        <p>On a fresh install, the App may create sample trips on the device to demonstrate the interface. You can change or delete trips and activities using the App.</p>
      </section>

      <section>
        <h2>3. Where the information is stored</h2>
        <p>The current App saves trip and activity records in local app storage on your device using AsyncStorage. The current version has no PocketTrip account system, server, or cloud synchronization. We do not receive a copy of the trip and activity records through the App’s current functionality.</p>
        <p>Because records are stored on the device, they are not available to PocketTrip for remote support or recovery and do not automatically follow you to another device. You can delete trips or activities inside the App. Clearing the App’s storage or removing the App may remove locally stored records; exact behavior can depend on the operating system and device backup settings.</p>
      </section>

      <section>
        <h2>4. How the App uses information</h2>
        <p>The App uses the information you enter to display your trips, sort trips by date, show activity details, and save changes on your device. In the current implementation, the App does not include custom analytics, advertising, an account service, or an AI itinerary service.</p>
        <p>OpenAI Codex is used as an AI coding agent during development. That development tool is not part of the App’s runtime, and the current App does not send user-entered trip information to Codex or another AI service.</p>
      </section>

      <section>
        <h2>5. Sharing and third parties</h2>
        <p>The current PocketTrip app functionality does not upload your trip records to a PocketTrip server or share them with an advertising or analytics provider. The device operating system, app store, Expo Go during preview, or other services you independently use may process technical information under their own terms and privacy notices. <strong>[Before release, confirm and describe any SDKs, diagnostics, crash reporting, hosting, store services, and other third-party processing actually enabled.]</strong></p>
      </section>

      <section>
        <h2>6. Retention and your choices</h2>
        <p>Your trip records remain in local app storage until you delete them or clear the App’s data. You can remove an activity or delete a trip from within the App. PocketTrip cannot currently access or remotely erase a record stored only on your device.</p>
        <p>Rights and requirements vary by location. Add instructions for any rights that apply to the final service and for how a person can contact the operator: <strong>[ADD JURISDICTION-SPECIFIC RIGHTS, RESPONSE PROCESS, AND CONTACT DETAILS AFTER REVIEW.]</strong></p>
      </section>

      <section>
        <h2>7. Security</h2>
        <p>The App stores these records locally. Device access controls and backups may affect who can access them. Do not assume that local app storage is encrypted or protected against every form of device access. Keep your device secured and avoid entering information you do not want stored on it.</p>
      </section>

      <section>
        <h2>8. Children</h2>
        <p>The intended minimum age and any child-specific rules have not yet been established for publication. Before release, specify the intended age group and the operator’s process for handling information relating to children: <strong>[INSERT REVIEWED AGE AND CHILDREN’S PRIVACY TERMS.]</strong></p>
      </section>

      <section>
        <h2>9. International use and changes</h2>
        <p>The operator’s location and the locations where the App will be made available are <strong>[INSERT OPERATOR LOCATION AND TARGET MARKETS]</strong>. Confirm whether local disclosures or additional rights apply before launch.</p>
        <p>We may update this notice when the App or its data practices change. The final notice should identify its effective date and explain how material changes will be communicated: <strong>[INSERT CHANGE-NOTICE PROCESS.]</strong></p>
      </section>

      <section>
        <h2>10. Contact</h2>
        <p>Questions about this draft or the final privacy notice: <strong>[PRIVACY CONTACT EMAIL]</strong>. Add any legally required postal contact details here: <strong>[CONTACT ADDRESS, IF REQUIRED]</strong>.</p>
      </section>

      <p className="legal-note">This is a working product draft based on the current implementation. It is not legal advice and does not represent that PocketTrip complies with any particular privacy law.</p>
    </LegalShell>
  );
}
