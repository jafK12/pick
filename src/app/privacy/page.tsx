import type { Metadata } from "next";
import { appConfig } from "@/lib/app-config";
import { getPageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";

export const metadata: Metadata = getPageMetadata({
  title: "Privacy Policy",
  description: `Privacy Policy for ${appConfig.name} — how we collect, use, and protect your data.`,
  path: "/privacy/",
});

export default function PrivacyPage() {
  const lastUpdated = "July 14, 2026";

  return (
    <>
      <PageHero
        title="Privacy Policy"
        description={`Last updated: ${lastUpdated}`}
      />

      <article className="container-custom px-4 pb-20 sm:px-6 lg:px-8">
        <div className="prose-custom mx-auto max-w-3xl">
          <LegalSection title="Introduction">
            <p>
              Welcome to {appConfig.name}. We respect your privacy and are committed to protecting
              your personal data. This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our mobile application and website.
            </p>
          </LegalSection>

          <LegalSection title="Information We Collect">
            <p>We may collect the following types of information:</p>
            <ul>
              <li>
                <strong>Personal Information:</strong> Name, email address, phone number, and
                profile photo when you create an account.
              </li>
              <li>
                <strong>Location Data:</strong> With your permission, we collect location data to
                match you with nearby service providers.
              </li>
              <li>
                <strong>Payment Information:</strong> Payment details are processed securely through
                our payment partners. We do not store full card numbers.
              </li>
              <li>
                <strong>Usage Data:</strong> Information about how you interact with the app,
                including pages viewed, features used, and booking history.
              </li>
              <li>
                <strong>Device Information:</strong> Device type, operating system, unique device
                identifiers, and app version.
              </li>
            </ul>
          </LegalSection>

          <LegalSection title="How We Use Your Information">
            <p>We use collected information to:</p>
            <ul>
              <li>Provide, maintain, and improve our services</li>
              <li>Process bookings and payments</li>
              <li>Match you with relevant service providers</li>
              <li>Send notifications about your bookings and account</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Detect, prevent, and address fraud and security issues</li>
              <li>Comply with legal obligations</li>
            </ul>
          </LegalSection>

          <LegalSection title="Information Sharing">
            <p>
              We do not sell your personal information. We may share your data with service
              providers you book through the app, payment processors, and trusted third-party
              service providers who assist us in operating our platform, subject to confidentiality
              agreements.
            </p>
          </LegalSection>

          <LegalSection title="Data Security">
            <p>
              We implement industry-standard security measures including encryption, secure
              servers, and regular security audits to protect your personal information. However, no
              method of transmission over the Internet is 100% secure.
            </p>
          </LegalSection>

          <LegalSection title="Your Rights">
            <p>You have the right to:</p>
            <ul>
              <li>Access and receive a copy of your personal data</li>
              <li>Correct inaccurate personal data</li>
              <li>Request deletion of your personal data</li>
              <li>Object to or restrict processing of your data</li>
              <li>Withdraw consent at any time</li>
            </ul>
          </LegalSection>

          <LegalSection title="Contact Us">
            <p>
              If you have questions about this Privacy Policy, please contact us at{" "}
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
      <div className="space-y-4 text-sm leading-relaxed text-pick-gray-400 [&_a]:text-pick-green-400 [&_a]:underline [&_a]:underline-offset-2 hover:[&_a]:text-pick-green-300 [&_strong]:text-pick-gray-300 [&_ul]:ml-4 [&_ul]:list-disc [&_ul]:space-y-2">
        {children}
      </div>
    </section>
  );
}
