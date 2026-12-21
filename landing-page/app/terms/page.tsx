import type { Metadata } from "next";

import { LegalShell } from "../components/legal-shell";

export const metadata: Metadata = {
  title: "Terms of Service Draft",
  description: "Draft terms for the PocketTrip mobile app.",
  robots: { index: false, follow: false },
};

export default function TermsPage() {
  return (
    <LegalShell title="A few terms for the trip." summary="A draft agreement for the current PocketTrip mobile app. Complete the operator, age, jurisdiction, and other bracketed details and obtain qualified legal review before presenting it as binding terms.">
      <p className="legal-meta">Draft effective date: <strong>[YYYY-MM-DD]</strong> · Operator: <strong>[LEGAL NAME OR INDIVIDUAL OPERATOR]</strong></p>

      <section>
        <h2>1. About these terms</h2>
        <p>These draft terms concern the PocketTrip iOS and Android application (the “App”) operated by <strong>[LEGAL NAME OR INDIVIDUAL OPERATOR]</strong> (“PocketTrip,” “we,” “us,” or “our”). The operator’s contact details are <strong>[CONTACT EMAIL AND ADDRESS]</strong>.</p>
        <p>These terms are a product draft, not a published agreement. Replace every placeholder, decide how and when users accept the final terms, and have qualified counsel review them for the operator and intended markets. This draft is not legal advice and does not guarantee compliance or enforceability.</p>
      </section>

      <section>
        <h2>2. What PocketTrip does</h2>
        <p>The current App lets you manually create trips with a destination and date range, view saved trips, and add, edit, complete, or delete activities with a title, date, and optional time. Activities are limited to the trip’s date range. Trips and activities are stored locally on your device.</p>
        <p>The App is a personal planning tool. It does not book or sell flights, accommodation, transport, tours, or other travel services; it does not provide live travel information, navigation, or itinerary recommendations. A saved activity is a note you entered, not a reservation or confirmation.</p>
      </section>

      <section>
        <h2>3. Eligibility and accounts</h2>
        <p>The App currently has no account or sign-in feature. The operator has not yet specified a minimum user age. Before publication, set an age requirement and any required guardian or child-specific provisions: <strong>[INSERT REVIEWED ELIGIBILITY AND AGE TERMS.]</strong></p>
      </section>

      <section>
        <h2>4. Your content and device</h2>
        <p>You choose what destination and activity details to enter. You are responsible for their accuracy and for keeping your device and its backups secure. The current version saves these records on the device and does not provide cloud synchronization or remote recovery. Deleting app data, changing devices, or device failure may make records unavailable.</p>
        <p>Do not use the App to store information that you do not want available to someone who can access your device. Add any terms needed to address ownership, licenses, or user-generated content before launch: <strong>[INSERT COUNSEL-REVIEWED CONTENT TERMS IF NEEDED.]</strong></p>
      </section>

      <section>
        <h2>5. Acceptable use</h2>
        <p>Use the App lawfully and do not attempt to interfere with its operation, bypass technical protections, or use it to infringe another person’s rights. Add any additional restrictions and a contact process for reports after review: <strong>[INSERT OPERATOR-APPROVED USE RULES AND REPORTING CONTACT.]</strong></p>
      </section>

      <section>
        <h2>6. Availability and changes</h2>
        <p>The App is an early local-first product and features may change. We may add, modify, suspend, or discontinue features, including local data formats. The current version does not include paid plans or in-app purchases. If pricing or paid services are introduced, publish applicable purchase and cancellation terms before offering them.</p>
        <p>Specify how users will be notified of material service or term changes and when revised terms take effect: <strong>[INSERT REVIEWED CHANGE AND ACCEPTANCE PROCESS.]</strong></p>
      </section>

      <section>
        <h2>7. Third-party services</h2>
        <p>The App is distributed and may be previewed through services such as mobile app stores, device operating systems, or Expo Go. Those services are provided by their respective operators and may have separate terms. The current App does not include an in-app AI itinerary service; Codex is used as a development tool and is not a service feature offered to App users.</p>
      </section>

      <section>
        <h2>8. Disclaimers and liability</h2>
        <p>Terms about warranties, travel reliance, liability limits, and mandatory consumer rights depend on the operator and markets. They have not been supplied and should not be invented. A qualified lawyer should prepare this section: <strong>[INSERT JURISDICTION-APPROPRIATE WARRANTY, LIABILITY, AND CONSUMER-RIGHTS LANGUAGE.]</strong></p>
      </section>

      <section>
        <h2>9. Suspension and termination</h2>
        <p>Because the current App has no account service, it has no account-closure flow. Add the operator’s grounds and process for restricting access, and explain the effect on locally stored data if relevant: <strong>[INSERT REVIEWED SUSPENSION, TERMINATION, AND DATA-HANDLING TERMS.]</strong></p>
      </section>

      <section>
        <h2>10. Governing law and disputes</h2>
        <p>The governing law, venue, and dispute process have not been provided. Insert only after confirming the operator and applicable consumer rules: <strong>[GOVERNING LAW AND VENUE]</strong>; <strong>[REQUIRED INFORMAL, MEDIATION, ARBITRATION, OR COURT PROCESS, IF ANY]</strong>.</p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>Questions about these terms: <strong>[SUPPORT OR LEGAL CONTACT EMAIL]</strong>. Operator address: <strong>[CONTACT ADDRESS, IF REQUIRED]</strong>.</p>
      </section>

      <p className="legal-note">This is a working draft based on the current PocketTrip app scope. It is not legal advice and makes no representation that these terms are complete, compliant, or enforceable in any jurisdiction.</p>
    </LegalShell>
  );
}
