import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Shield } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "Privacy Policy - TCS Tracking - TCS Express App",
  description:
    "Privacy policy for the TCS Tracking - TCS Express mobile application (com.nuc.tcs) developed by Youth Empowerment Centre.",
}

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Button variant="ghost" asChild>
              <Link href="/" className="flex items-center space-x-2">
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
            </Button>
            <div className="flex items-center space-x-2">
              <Shield className="w-6 h-6 text-blue-600" />
              <span className="text-lg font-semibold">Privacy Policy</span>
            </div>
          </div>
        </div>
      </header>

      {/* Content */}
      <main className="container mx-auto px-4 py-12">
        <Card className="max-w-4xl mx-auto">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl font-bold text-gray-900 dark:text-white">Privacy Policy</CardTitle>
            <p className="text-gray-600 dark:text-gray-300 mt-2">TCS Tracking - TCS Express App (com.nuc.tcs)</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">Effective Date: December 17, 2026</p>
          </CardHeader>
          <CardContent className="prose prose-gray dark:prose-invert max-w-none">
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              This privacy policy applies to the TCS Tracking - TCS Express app (the &quot;Application&quot;) for mobile
              devices, created by Youth Empowerment Centre (the &quot;Service Provider&quot;) as a free, ad-supported
              service. The Application is an independent, third-party application. It is not affiliated with, endorsed
              by, sponsored by, or authorised by TCS or any other courier or tracking company, and no official
              relationship exists between the Service Provider and TCS. All company names and trademarks belong to
              their respective owners.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              Your Tracking (CN) Number
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Your tracking numbers remain yours. The Service Provider never sees anyone&apos;s tracking number: we do
              not collect, receive, store on our servers, sell, or share your tracking numbers, and the Application
              contains no analytics or tracking hooks of our own for that purpose. When you tap &quot;Track&quot;, the
              Application sends only the CN (tracking) number you entered, directly from your device over an encrypted
              (HTTPS) connection to TCS&apos;s official, publicly available tracking source, and shows the response in
              the Application&apos;s own screens. That transmission is solely to fetch your parcel status (app
              functionality). Details are fetched fresh each time and are not kept after you leave the details screen.
              Saved parcels, tracking history, settings and your consent record are stored only on your device, in
              private app storage, and are not backed up to the cloud by the Application.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              Advertising (Google AdMob)
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              The Application is free to use and is supported by advertising through Google AdMob. To serve, measure
              and improve advertisements and to prevent fraud, Google and its advertising partners may collect and use
              your device&apos;s advertising ID and related device information (such as device model, operating
              system, IP address and ad interaction data), as described in Google&apos;s Privacy Policy
              (https://policies.google.com/privacy) and in how Google uses information from apps that use its services
              (https://policies.google.com/technologies/partner-sites). This data is shared with Google and its ad
              partners for advertising and fraud-prevention purposes. Where the law requires it, for example in
              Europe, Google presents its own advertising-consent (UMP) form before personalised advertisements are
              shown, and your choices there are respected; you can revisit those choices from the ad privacy options
              in the Application where required. You can also limit ad personalisation or reset your advertising ID at
              any time in your phone&apos;s settings (on Android: Settings → Privacy → Ads). The Service Provider does
              not receive your personal information from Google.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              Optional Subscriptions (Google Play Billing)
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Optional &quot;Remove Ads&quot; subscriptions (monthly or yearly) are offered through Google Play Billing.
              The exact price, in your local currency including any applicable taxes, is shown by Google Play before
              you confirm a purchase, and that Google Play price is the price that applies. Subscriptions renew
              automatically unless cancelled, may be cancelled at any time through your Google Play subscriptions, and
              access normally continues until the end of the paid period. Purchases, payment details and purchase
              history are handled by Google Play; the Application only checks your subscription state through Google
              Play and caches the entitlement on your device. The Service Provider never receives or stores your card
              or payment details. The Application remains fully usable without any purchase, and tracking is always
              free — we never ask for a card, payment credentials, passwords or personal details to display tracking
              details. If an advertisement ever asks for those, it is a scam: close it, report it using the
              advertisement&apos;s information icon, and email us so we can investigate and block it.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              Accounts, Permissions and Other Data
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              The Application has no accounts, no sign-up and no login, so there is no account data and no
              account-deletion process. It does not collect your name, email address, contacts, photos, precise
              location, microphone or files, and it does not request location, contacts, camera, storage or SMS
              permissions. It uses an internet connection to fetch tracking details and to load advertisements, and
              the advertising ID permission described above. If you choose to call or message a courier from within
              the Application, that action is handed to your phone&apos;s own dialler or messaging app.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">
              Data Retention and Deletion
            </h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              Because the Service Provider does not collect or store your data on any server, there is nothing for us
              to retain or delete on our side. Data stored on your device (saved parcels, tracking history, settings
              and consent record) stays until you delete it: you can delete saved parcels and history inside the
              Application, withdraw your consent from the &quot;More&quot; section, clear the Application&apos;s
              storage in your phone&apos;s settings, or uninstall the Application, which removes its on-device data.
              Advertising data collected by Google is retained and deleted under Google&apos;s own policies; you can
              manage it through your Google account and your phone&apos;s ad settings. Subscription records are held
              by Google Play under Google&apos;s policies.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Children</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              The Application is a general-purpose parcel-tracking utility and is not directed at children. The Service
              Provider does not knowingly collect personal information from children — the Application does not collect
              personal information from anyone. If you believe a child has provided personal information through a
              third-party service used by the Application, please contact us at nayem121@programmer.net.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Security</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              All network communication by the Application uses encrypted HTTPS connections. On-device data is kept in
              the Application&apos;s private storage and is excluded from cloud backup. Please do not send card
              details, passwords or other sensitive personal information to us by email.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Changes</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              This Privacy Policy may be updated from time to time. Any change will be published on this page with a
              new effective date, and material changes will also be reflected in the Application&apos;s in-app Terms,
              Privacy &amp; Consent. You are advised to consult this page regularly.
            </p>

            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mt-8 mb-4">Contact Us</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-6">
              If you have any questions regarding privacy while using the Application, or to report a suspicious
              advertisement, please contact Youth Empowerment Centre via email at{" "}
              <a href="mailto:nayem121@programmer.net" className="text-blue-600 hover:underline">
                nayem121@programmer.net
              </a>
              . For delivery or shipment matters, please contact TCS directly through its official channels.
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  )
}
