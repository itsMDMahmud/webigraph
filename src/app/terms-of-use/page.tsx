import type { Metadata } from "next";
import Link from "next/link";
import { LegalDocument, type LegalSection } from "../../components/LegalDocument";
import { CONTACT_EMAIL } from "../../data/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description:
    "Terms and conditions governing your access to and use of the Webigraph website at webigraph.com.",
  openGraph: {
    title: "Terms of Use | Webigraph",
    description:
      "Terms and conditions governing your access to and use of the Webigraph website.",
  },
};

const SECTIONS: LegalSection[] = [
  {
    id: "acceptance",
    num: "01",
    title: "Acceptance of Terms",
    content: (
      <>
        <p>
          Welcome to <strong>https://webigraph.com</strong> (the &ldquo;Website&rdquo;), operated by{" "}
          <strong>Webigraph</strong> (
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Legal Entity Name, e.g., Webigraph LLC]
          </code>
          , &ldquo;Webigraph,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). By
          accessing or using this Website, you agree to be bound by these Terms of Use and our{" "}
          <Link href="/privacy-policy" className="text-brand-ocean underline">
            Privacy Policy
          </Link>
          .
        </p>
        <p>
          If you do not agree to these Terms of Use, you must not access or use the Website. Please
          note that any professional design, engineering, SaaS, or automation services provided by
          Webigraph to clients are governed by separate written client agreements (such as a Master
          Services Agreement and Statement of Work), which supersede these Website Terms of Use with
          respect to those services.
        </p>
      </>
    ),
  },
  {
    id: "website-usage",
    num: "02",
    title: "Permitted Website Usage",
    content: (
      <>
        <p>
          This Website is provided for general informational purposes to showcase Webigraph&apos;s
          capabilities, portfolio case studies, published journal articles, and contact channels.
          Subject to your compliance with these Terms, we grant you a limited, non-exclusive,
          non-transferable, revocable license to access and view the Website for legitimate personal
          or business evaluation purposes.
        </p>
        <p>
          Nothing on this Website constitutes a binding commercial offer, service guarantee, or
          professional legal, financial, or technical advice.
        </p>
      </>
    ),
  },
  {
    id: "intellectual-property",
    num: "03",
    title: "Intellectual Property Rights",
    content: (
      <>
        <p>
          All content published on this Website — including text, typography, visual layouts, code,
          graphics, logos, icons, blog articles, and case study materials — is owned by Webigraph or
          used with permission from our clients or licensors, and is protected by applicable
          copyright, trademark, and intellectual property laws.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            You may not reproduce, distribute, modify, publicly display, scrape, or create
            derivative works from any Website content without our prior written consent.
          </li>
          <li>
            &ldquo;Webigraph&rdquo; and the Webigraph mark are trademarks or trade names of
            Webigraph. Third-party client names, trademarks, and project screenshots featured in our
            portfolio remain the property of their respective owners.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "user-responsibilities",
    num: "04",
    title: "User Responsibilities & Prohibited Conduct",
    content: (
      <>
        <p>When accessing or interacting with the Website, you agree not to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Use the Website in violation of any applicable local, state, national, or international law.</li>
          <li>
            Attempt to gain unauthorized access to any hosting infrastructure, networks, or systems
            connected to the Website.
          </li>
          <li>
            Transmit malware, spam, automated scraping requests, or any activity that disrupts or
            degrades Website availability or security.
          </li>
          <li>
            Submit false, misleading, or unauthorized information through our contact channels, or
            impersonate any person or organization.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "third-party-links",
    num: "05",
    title: "Third-Party Links & Resources",
    content: (
      <>
        <p>
          The Website may contain links to third-party websites, social media profiles, or external
          resources for convenience. Webigraph does not control, endorse, or assume responsibility
          for the content, availability, security, or privacy practices of any third-party site. You
          access external links at your own risk.
        </p>
      </>
    ),
  },
  {
    id: "disclaimers",
    num: "06",
    title: "Disclaimers",
    content: (
      <>
        <p>
          THE WEBSITE AND ALL CONTENT ARE PROVIDED ON AN &ldquo;AS IS&rdquo; AND &ldquo;AS
          AVAILABLE&rdquo; BASIS WITHOUT WARRANTIES OF ANY KIND, WHETHER EXPRESS, IMPLIED, OR
          STATUTORY, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR
          PURPOSE, TITLE, AND NON-INFRINGEMENT.
        </p>
        <p>
          While we strive to keep information accurate and current, Webigraph does not warrant that
          the Website will be uninterrupted, error-free, or free of harmful components, or that any
          portfolio metrics, articles, or service descriptions guarantee specific outcomes for
          future engagements.
        </p>
      </>
    ),
  },
  {
    id: "limitation-of-liability",
    num: "07",
    title: "Limitation of Liability & Indemnification",
    content: (
      <>
        <p>
          TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL WEBIGRAPH OR ITS
          DIRECTORS, EMPLOYEES, CONTRACTORS, OR AFFILIATES BE LIABLE FOR ANY INDIRECT, INCIDENTAL,
          SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS, DATA, OR GOODWILL,
          ARISING OUT OF OR RELATED TO YOUR ACCESS TO OR USE OF THE WEBSITE.
        </p>
        <p>
          Where liability cannot be excluded under applicable law, Webigraph&apos;s total aggregate
          liability arising out of or relating to your use of this Website shall not exceed{" "}
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Liability Cap, e.g., USD $100]
          </code>
          .
        </p>
        <p>
          You agree to indemnify and hold harmless Webigraph from any claims, liabilities, damages,
          and reasonable expenses arising from your violation of these Terms of Use or misuse of the
          Website.
        </p>
      </>
    ),
  },
  {
    id: "governing-law",
    num: "08",
    title: "Governing Law & Dispute Resolution",
    content: (
      <>
        <p>
          These Terms of Use and any dispute arising out of or relating to them shall be governed by
          and construed in accordance with the laws of{" "}
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Governing Jurisdiction, e.g., the State of California, United States]
          </code>
          , without regard to conflict-of-law principles.
        </p>
        <p>
          Any legal action or proceeding relating to your use of the Website shall be brought
          exclusively in the courts located in{" "}
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Venue, e.g., San Francisco County, California]
          </code>
          , and you consent to the personal jurisdiction of such courts, unless otherwise required
          by mandatory consumer protection law in your jurisdiction.
        </p>
      </>
    ),
  },
  {
    id: "changes-and-contact",
    num: "09",
    title: "Changes to Terms & Contact",
    content: (
      <>
        <p>
          Webigraph reserves the right to modify or update these Terms of Use at any time. Changes
          take effect upon posting to this page with an updated &ldquo;Last Updated&rdquo; date.
          Your continued use of the Website after changes are posted constitutes acceptance of the
          revised Terms.
        </p>
        <p>For questions regarding these Terms of Use, please contact:</p>
        <div className="border border-neutral-border bg-neutral-off p-5 text-sm leading-relaxed">
          <p className="font-display font-semibold text-brand-midnight">Webigraph</p>
          <p>
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
              [Legal Entity Name]
            </code>
          </p>
          <p>
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
              [Registered Street Address, San Francisco, CA, USA]
            </code>
          </p>
          <p className="mt-1">
            Email:{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-ocean underline">
              {CONTACT_EMAIL}
            </a>
          </p>
        </div>
      </>
    ),
  },
];

export default function TermsOfUsePage() {
  return (
    <LegalDocument
      title="Terms of Use"
      summary="These Terms of Use govern your access to and use of webigraph.com, including all published content, portfolio materials, and inquiry channels provided by Webigraph."
      lastUpdated="December 13, 2026"
      sections={SECTIONS}
      siblingLink={{ label: "Read Privacy Policy", href: "/privacy-policy" }}
    />
  );
}

