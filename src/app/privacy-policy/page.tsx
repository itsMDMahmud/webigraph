import type { Metadata } from "next";
import { LegalDocument, type LegalSection } from "../../components/LegalDocument";
import { CONTACT_EMAIL } from "../../data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Webigraph collects, uses, protects, and handles personal information when you visit webigraph.com or contact our team.",
  openGraph: {
    title: "Privacy Policy | Webigraph",
    description:
      "How Webigraph collects, uses, protects, and handles personal information when you visit webigraph.com.",
  },
};

const SECTIONS: LegalSection[] = [
  {
    id: "overview",
    num: "01",
    title: "Overview & Scope",
    content: (
      <>
        <p>
          This Privacy Policy explains how <strong>Webigraph</strong> (
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Legal Entity Name, e.g., Webigraph LLC]
          </code>
          , &ldquo;Webigraph,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;)
          collects, uses, discloses, and safeguards information when you visit{" "}
          <strong>https://webigraph.com</strong> (the &ldquo;Website&rdquo;) or communicate with us
          regarding our digital agency services.
        </p>
        <p>
          Webigraph operates from San Francisco, CA and works with clients remotely worldwide. By
          accessing or using the Website, you acknowledge the practices described in this Privacy
          Policy. If you do not agree with these practices, please discontinue use of the Website.
        </p>
      </>
    ),
  },
  {
    id: "information-we-collect",
    num: "02",
    title: "Information We Collect",
    content: (
      <>
        <p>
          Our Website is designed as an informational portfolio and agency platform and does not
          require user account registration or process payments directly on the Website. We may
          receive information in the following limited ways:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Information You Voluntarily Provide:</strong> When you contact us via email at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-ocean underline">
              {CONTACT_EMAIL}
            </a>{" "}
            or through our contact form, you may provide your full name, email address, company
            name, estimated project budget, and project details.
          </li>
          <li>
            <strong>Automatically Collected Technical Data:</strong> Like most websites, our
            hosting infrastructure and content delivery providers may automatically record standard
            server log data when you visit the Website, such as your IP address, browser type,
            device type, operating system, referring URL, pages viewed, and access timestamps.
          </li>
          <li>
            <strong>Business Correspondence:</strong> If you engage Webigraph for services, we may
            collect additional business contact and billing information governed by a separate
            written client services agreement.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "how-we-use-information",
    num: "03",
    title: "How We Use Information",
    content: (
      <>
        <p>We use the information we collect strictly for legitimate business purposes, including:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Responding to project inquiries, consultation requests, and general correspondence.</li>
          <li>Preparing project scopes, proposals, and service estimates at your request.</li>
          <li>Operating, maintaining, securing, and improving the performance of our Website.</li>
          <li>Detecting, preventing, and addressing technical issues, abuse, or security threats.</li>
          <li>Complying with applicable legal obligations and enforcing our Terms of Use.</li>
        </ul>
        <p>
          We do not sell, rent, or trade your personal information to third parties for monetary
          consideration or cross-context behavioral advertising.
        </p>
      </>
    ),
  },
  {
    id: "cookies-and-tracking",
    num: "04",
    title: "Cookies & Similar Technologies",
    content: (
      <>
        <p>
          This Website does not intentionally deploy third-party advertising trackers or invasive
          profiling cookies. Essential browser storage or strictly necessary technical cookies may
          be used by our hosting provider or your browser to deliver pages reliably and maintain
          security.
        </p>
        <p>
          If Webigraph introduces optional analytics or performance measurement tools in the future{" "}
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Specify Analytics Provider, if any, or confirm none]
          </code>
          , this Privacy Policy will be updated accordingly, and any required consent mechanisms
          will be provided in accordance with applicable law.
        </p>
        <p>
          You can configure your browser settings to block or delete cookies at any time. Disabling
          certain essential technologies may affect basic site functionality.
        </p>
      </>
    ),
  },
  {
    id: "third-party-services",
    num: "05",
    title: "Third-Party Services & External Links",
    content: (
      <>
        <p>
          To deliver the Website and respond to your inquiries, we may rely on trusted third-party
          infrastructure and service providers, which may include:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>Website Hosting &amp; CDN Providers:</strong>{" "}
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
              [Hosting Provider Name, e.g., Vercel / Netlify / AWS]
            </code>{" "}
            to serve static assets and maintain availability.
          </li>
          <li>
            <strong>Email &amp; Form Processing:</strong> Your email provider (when using our{" "}
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">mailto:</code>{" "}
            contact workflow) or a designated third-party form processor{" "}
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
              [Form Processor Name, if configured]
            </code>{" "}
            to route project inquiries to our inbox.
          </li>
          <li>
            <strong>External Media &amp; Social Platforms:</strong> Our Website includes links to
            external platforms (such as Twitter, LinkedIn, Dribbble, and GitHub) and loads web
            assets from external hosts. Those third parties operate under their own privacy policies,
            and we are not responsible for their data practices.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "data-retention-and-security",
    num: "06",
    title: "Data Protection & Retention",
    content: (
      <>
        <p>
          We implement reasonable administrative, technical, and organizational safeguards designed
          to protect the information you share with us against unauthorized access, alteration,
          disclosure, or destruction. However, no method of electronic transmission or storage is
          completely secure, and we cannot guarantee absolute security.
        </p>
        <p>
          We retain inquiry and correspondence records only for as long as reasonably necessary to
          respond to your request, maintain business communications, or fulfill legal, accounting,
          or reporting requirements{" "}
          <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
            [Specify Standard Retention Period, e.g., 24 months after last contact]
          </code>
          .
        </p>
      </>
    ),
  },
  {
    id: "privacy-rights",
    num: "07",
    title: "Your Privacy Rights",
    content: (
      <>
        <p>
          Depending on your jurisdiction — including under the California Consumer Privacy Act
          (CCPA/CPRA), the EU/UK General Data Protection Regulation (GDPR), or similar regional
          privacy laws — you may have the right to:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Request access to the personal information we hold about you.</li>
          <li>Request correction of inaccurate or incomplete personal information.</li>
          <li>Request deletion of your personal information, subject to legal exceptions.</li>
          <li>Object to or request restriction of certain processing activities.</li>
          <li>Withdraw consent where processing is based on your consent.</li>
          <li>Lodge a complaint with a relevant data protection supervisory authority.</li>
        </ul>
        <p>
          To exercise any of these rights, please email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-brand-ocean underline">
            {CONTACT_EMAIL}
          </a>{" "}
          with sufficient information to verify your identity and describe your request. We will
          respond within the timeframe required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "international-and-children",
    num: "08",
    title: "International Transfers & Children's Privacy",
    content: (
      <>
        <p>
          Because Webigraph operates from the United States and collaborates with clients globally,
          information you send us may be processed in the United States or other jurisdictions where
          our service providers operate. Where required, we take appropriate steps to ensure
          international transfers comply with applicable data protection laws.
        </p>
        <p>
          Our Website and services are intended for business professionals and are not directed to
          individuals under the age of 16 (or the applicable age of digital consent in your
          jurisdiction). We do not knowingly collect personal information from children.
        </p>
      </>
    ),
  },
  {
    id: "changes-and-contact",
    num: "09",
    title: "Updates & Contact Information",
    content: (
      <>
        <p>
          We may update this Privacy Policy periodically to reflect changes in our practices,
          technologies, or legal requirements. Any updates will be posted on this page with a
          revised &ldquo;Last Updated&rdquo; date.
        </p>
        <p>If you have questions or privacy requests, please contact us at:</p>
        <div className="border border-neutral-border bg-neutral-off p-5 text-sm leading-relaxed">
          <p className="font-display font-semibold text-brand-midnight">Webigraph</p>
          <p>
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
              [Legal Entity Name]
            </code>
          </p>
          <p>
            Attn:{" "}
            <code className="bg-neutral-light px-1.5 py-0.5 text-xs text-brand-ocean">
              [Privacy Contact / Officer Name]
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

export default function PrivacyPolicyPage() {
  return (
    <LegalDocument
      title="Privacy Policy"
      summary="Webigraph respects your privacy. This policy outlines what limited information may be collected when you browse webigraph.com or contact our studio, how it is handled, and your rights."
      lastUpdated="December 13, 2026"
      sections={SECTIONS}
      siblingLink={{ label: "Read Terms of Use", href: "/terms-of-use" }}
    />
  );
}

