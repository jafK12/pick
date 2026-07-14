import type { Metadata } from "next";
import { appConfig } from "@/lib/app-config";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = getPageMetadata({
  title: "Terms & Conditions",
  description: `Terms and Conditions for using ${appConfig.name} mobile application and services.`,
  path: "/terms/",
});

export default function TermsPage() {
  const lastUpdated = "July 14, 2026";

  return (
    <>
      <PageHero
        title="Terms & Conditions"
        description={`Last updated: ${lastUpdated}`}
      />

      <article className="container-custom px-4 pb-20 sm:px-6 lg:px-8">
        <div className="prose-custom mx-auto max-w-3xl">
          <LegalSection title="Agreement to Terms">
            <p>
              By downloading, installing, or using the {appConfig.name} mobile application, you
              agree to be bound by these Terms and Conditions. If you do not agree to these terms,
              please do not use our services.
            </p>
          </LegalSection>

          <LegalSection title="Description of Service">
            <p>
              {appConfig.name} is a multi-service marketplace platform that connects users with
              verified service providers. We facilitate bookings and payments but are not directly
              responsible for the quality of services provided by third-party providers.
            </p>
          </LegalSection>

          <LegalSection title="User Accounts">
            <p>
              You must create an account to use certain features of {appConfig.name}. You are
              responsible for maintaining the confidentiality of your account credentials and for
              all activities that occur under your account. You must provide accurate and complete
              information when creating your account.
            </p>
          </LegalSection>

          <LegalSection title="Bookings and Payments">
            <ul>
              <li>All bookings are subject to provider availability and acceptance.</li>
              <li>Prices displayed are set by service providers and may vary.</li>
              <li>Payments are processed securely through our integrated payment system.</li>
              <li>Cancellation and refund policies vary by service provider and booking type.</li>
            </ul>
          </LegalSection>

          <LegalSection title="User Conduct">
            <p>You agree not to:</p>
            <ul>
              <li>Use the app for any unlawful purpose</li>
              <li>Harass, abuse, or harm other users or service providers</li>
              <li>Submit false reviews or ratings</li>
              <li>Attempt to circumvent our payment system</li>
              <li>Reverse engineer or modify the application</li>
              <li>Use automated systems to access the platform without authorization</li>
            </ul>
          </LegalSection>

          <LegalSection title="Service Provider Relationship">
            <p>
              Service providers on {appConfig.name} are independent contractors, not employees or
              agents of {appConfig.name}. We verify providers but do not guarantee the quality,
              safety, or legality of services offered. Users should exercise their own judgment
              when booking services.
            </p>
          </LegalSection>

          <LegalSection title="Limitation of Liability">
            <p>
              To the maximum extent permitted by law, {appConfig.name} shall not be liable for any
              indirect, incidental, special, consequential, or punitive damages arising from your
              use of the platform or services booked through it.
            </p>
          </LegalSection>

          <LegalSection title="Changes to Terms">
            <p>
              We reserve the right to modify these Terms at any time. We will notify users of
              significant changes through the app or via email. Continued use of {appConfig.name}
              after changes constitutes acceptance of the updated Terms.
            </p>
          </LegalSection>

          <LegalSection title="Contact">
            <p>
              For questions about these Terms, contact us at{" "}
              <a href={`mailto:${appConfig.contact.email}`}>{appConfig.contact.email}</a>.
            </p>
          </LegalSection>
        </div>
      </article>
    </>
  );
}

function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-4 text-xl font-semibold text-white">{title}</h2>
      <div className="space-y-4 text-sm leading-relaxed text-pick-gray-400 [&_a]:text-pick-green-400 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-pick-green-300 [&_ul]:ml-4 [&_ul]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
