import type { Metadata } from "next";
import { B, ContactBox, LegalShell, Mail, Sec } from "@/components/legal/Legal";

export const metadata: Metadata = {
  title: "Account Deletion — Appalachian Growth Solutions Dealer Portal & Mobile App",
  description: "Instructions on how to immediately deactivate and delete your Appalachian Growth Solutions Dealer user account and personal data.",
};

function Steps({ items }: { items: React.ReactNode[] }) {
  return (
    <ol className="space-y-2.5">
      {items.map((it, i) => (
        <li key={i} className="flex items-start gap-3 font-medium text-[#1f2747]">
          <span className="mt-[1px] grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#e8efff] text-[12px] font-bold text-[#2f5bff]">{i + 1}</span>
          <span>{it}</span>
        </li>
      ))}
    </ol>
  );
}

export default function DeleteAccountPage() {
  return (
    <LegalShell
      badge="User Data & Account Lifecycle"
      title="Account Deletion — Appalachian Growth Solutions Dealer Portal & Mobile App"
      intro="In accordance with Google Play Store data safety policies and user data rights, Appalachian Growth Solutions provides authorized dealership staff and administrators with immediate self-service account deletion and administrative deletion request options."
    >
      <Sec n={1} title="Option 1: In-App Immediate Deletion (Recommended)">
        <div className="space-y-4 rounded-[18px] border border-[#e6ebf3] bg-[#f7f9ff] p-5">
          <p>If you currently have the mobile app installed and have active login credentials:</p>
          <Steps
            items={[
              <>
                Open the <B>Appalachian Growth Solutions Dealer Mobile App</B>.
              </>,
              "Log in to your authorized dealership user account.",
              <>
                Go to the <B>Settings</B> tab and scroll to the <B>Danger Zone</B> section.
              </>,
              <>
                Tap <strong className="font-bold text-[#e11d48]">Delete Account</strong> and confirm the permanent deletion dialog.
              </>,
            ]}
          />
          <p className="text-[14px] text-[#5b6480]">Upon confirmation, your user account is immediately disabled, authentication cache is purged, and your active session is logged out.</p>
        </div>
      </Sec>

      <Sec n={2} title="Option 2: Email Deletion Request (Without App Access)">
        <div className="space-y-4 rounded-[18px] border border-[#e6ebf3] bg-[#f7f9ff] p-5">
          <p>If you have uninstalled the mobile app, lost your device, or cannot log in:</p>
          <p className="font-medium text-[#1f2747]">
            Email <Mail subject="Account Deletion Request" /> from your registered email address with the subject <B>&ldquo;Account Deletion Request&rdquo;</B>, including your full name, username, and dealership name.
          </p>
          <p className="border-l-2 border-[#2f5bff] pl-3 text-[14px] text-[#5b6480]">
            Our operations team will verify your identity, process the account deletion within 48 business hours, and send a written confirmation once completed.
          </p>
        </div>
      </Sec>

      <Sec title="Account Deletion Scope & Data Handling" border>
        <div className="space-y-4 rounded-[18px] border border-[#fde68a] bg-[#fffbeb] p-5 text-[#78350f]">
          <div>
            <p className="mb-2 font-bold">What Happens Immediately Upon Deletion:</p>
            <ul className="space-y-1.5 text-[15px]">
              {[
                "Your user login profile is immediately disabled in the database.",
                "Authentication tokens and active sessions are revoked instantly.",
                "You will no longer be able to log in to the Dealer Portal or Mobile App.",
                "An immutable audit log of the deletion action is recorded for security and compliance.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5">
                  <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#d97706]" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <p className="border-t border-[#fde68a] pt-3 text-[14px]">
            <strong>Dealership Organization Data:</strong> Vehicle inventory records, customer leads, and deal jackets created within your dealership organization remain available to your dealership&apos;s active administrators, as these constitute organizational business assets of the dealership.
          </p>
        </div>
      </Sec>

      <Sec title="Developer / Operator Contact" border>
        <ContactBox />
      </Sec>
    </LegalShell>
  );
}
