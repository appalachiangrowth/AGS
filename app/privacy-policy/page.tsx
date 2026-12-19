import type { Metadata } from "next";
import { B, Bullets, ContactBox, LegalShell, Mail, Meta, Sec, Site } from "@/components/legal/Legal";

export const metadata: Metadata = {
  title: "Privacy Policy — Appalachian Growth Solutions Dealer Portal & Mobile App",
  description: "Privacy Policy for Appalachian Growth Solutions Dealer Portal & Mobile App operated by Appalachian Growth Solutions.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell
      badge="Legal & Privacy Policy"
      title="Privacy Policy — Appalachian Growth Solutions Dealer Portal & Mobile App"
      meta={
        <>
          <Meta label="Effective Date / Last Updated">November 21, 2026</Meta>
          <Meta label="Developer / Operator">
            Appalachian Growth Solutions (<Mail />)
          </Meta>
          <Meta label="Platform Website">
            <Site />
          </Meta>
        </>
      }
    >
      <Sec n={1} title="Overview">
        <p>
          Appalachian Growth Solutions (&ldquo;we,&rdquo; &ldquo;our,&rdquo; or &ldquo;us&rdquo;) develops and operates the Appalachian Growth Solutions Dealer Portal (<Site />) and the Appalachian Growth Solutions Dealer Mobile App (collectively, the &ldquo;Service&rdquo;). This Privacy Policy explains how we collect, use, store, and protect information when authorized automotive dealerships, dealership owners, and dealership staff members (&ldquo;you&rdquo; or &ldquo;Dealers&rdquo;) access or use our Service.
        </p>
      </Sec>

      <Sec n={2} title="Information We Collect">
        <p>We collect only the information necessary to provide, secure, and operate our dealership software platform:</p>
        <Bullets
          items={[
            <>
              <B>Account &amp; Dealership Profile Information:</B> User display name, login username, email address, phone number, role, dealership business profile details (dealership name, physical address, business hours, contact numbers), and salted bcrypt cryptographic password hashes. We never store plain-text passwords.
            </>,
            <>
              <B>Vehicle Inventory &amp; Media:</B> Vehicle specifications (VIN, year, make, model, trim, mileage, price, features, description, stock number) and vehicle photographs or documents uploaded via camera, gallery, or batch CSV/XML inventory feeds.
            </>,
            <>
              <B>Customer &amp; Dealership Lead Data:</B> Inquiries submitted by prospective car buyers through your dealership storefront website (buyer name, phone number, email address, message, and vehicle of interest) or entered into your deal jacket and CRM forms.
            </>,
            <>
              <B>Technical &amp; Audit Logs:</B> Client IP addresses, session tokens, audit timestamps, and operational event logs strictly used for security auditing, fraud prevention, and system diagnostics.
            </>,
          ]}
        />
      </Sec>

      <Sec n={3} title="How We Use Your Information">
        <p>We process information solely to provide authorized services to your dealership:</p>
        <Bullets
          items={[
            "Authenticating authorized dealership staff and enforcing multi-tenant role-based permissions;",
            "Powering your dealership website inventory, deal structuring, and lead management;",
            "Generating and transmitting inventory syndication feeds (such as CarGurus SFTP feeds, CSV, and XML feeds) when configured by your dealership;",
            "Delivering lead notifications and security audit logs to authorized dealership personnel.",
          ]}
        />
      </Sec>

      <Sec n={4} title="Data Sharing & Third-Party Services">
        <p>
          <B>We do not sell, rent, or monetize your personal or dealership data.</B> We do not run third-party advertising tracking networks. Information is disclosed solely in the following operational scenarios:
        </p>
        <Bullets
          items={[
            <>
              <B>Secure Cloud Infrastructure:</B> Dedicated hosting and database servers running PostgreSQL and file storage services operated under strict access controls.
            </>,
            <>
              <B>Authorized Inventory Syndication Partners:</B> Third-party vehicle marketplaces (such as CarGurus via secure SFTP or export feeds) only when explicitly configured and enabled by the dealership.
            </>,
          ]}
        />
      </Sec>

      <Sec n={5} title="Data Security & Multi-Tenant Separation">
        <p>
          Our architecture enforces strict multi-tenant database isolation. Every database query is scoped to the authenticated dealership&apos;s unique identifier, preventing cross-tenant access. All communications are encrypted in transit over HTTPS/TLS, and credentials use cryptographic salted hashes.
        </p>
      </Sec>

      <Sec n={6} title="Data Retention & Immediate Account Deletion">
        <p>Dealership users have full control over their account lifecycle. You may deactivate and delete your user account immediately at any time:</p>
        <Bullets
          items={[
            <>
              <B>In-App Immediate Deactivation:</B> Authenticated users can navigate to <B>Settings → Delete Account</B>. When confirmed, your user account is immediately disabled, session caches are purged, active login tokens are invalidated, and an audit record is logged.
            </>,
            <>
              <B>Email Deletion Request:</B> If you cannot access the app, you may email <Mail subject="Account Deletion Request" /> with the subject &ldquo;Account Deletion Request&rdquo; to have our administrative team process the deactivation.
            </>,
            <>
              <B>Dealership Data Scope:</B> Deleting an individual staff account disables that user&apos;s access immediately. Shared dealership inventory, deals, and customer lead records remain under the control of the dealership&apos;s surviving administrators.
            </>,
          ]}
        />
      </Sec>

      <Sec n={7} title="Children's Privacy">
        <p>
          Our Service is a business-to-business platform exclusively intended for commercial automotive dealerships and authorized professionals aged 18 and older. We do not knowingly collect or solicit personal information from children under 18.
        </p>
      </Sec>

      <Sec n={8} title="Changes to This Privacy Policy">
        <p>We may update this Privacy Policy from time to time to reflect operational or legal updates. Any modifications will be posted directly to this page with an updated Effective Date.</p>
      </Sec>

      <Sec n={9} title="Contact Us" border>
        <p>If you have any questions or inquiries regarding this Privacy Policy or account data practices, please contact us:</p>
        <ContactBox />
      </Sec>
    </LegalShell>
  );
}
