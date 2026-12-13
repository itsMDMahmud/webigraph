export const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export const CONTACT_EMAIL = "hello@webigraph.com";

export type ContactInfoItem = {
  label: string;
  value: string;
  icon: "mail" | "pin" | "clock";
  href?: string;
};

export const CONTACT_INFO: ContactInfoItem[] = [
  { label: "Email", value: CONTACT_EMAIL, icon: "mail", href: `mailto:${CONTACT_EMAIL}` },
  { label: "Location", value: "San Francisco, CA / Remote Worldwide", icon: "pin" },
  { label: "Response Time", value: "Within 24 hours", icon: "clock" },
];

/** Social profiles. Update the URLs here and they change everywhere. */
export const SOCIALS = [
  { label: "Twitter", href: "https://twitter.com/webigraph" },
  { label: "LinkedIn", href: "https://linkedin.com/company/webigraph" },
  { label: "Dribbble", href: "https://dribbble.com/webigraph" },
  { label: "GitHub", href: "https://github.com/webigraph" },
];

export const FOOTER_COLUMNS = [
  {
    title: "Services",
    links: [
      { label: "Web Development", href: "/services" },
      { label: "UI/UX Design", href: "/services" },
      { label: "SaaS Development", href: "/services" },
      { label: "Automation", href: "/services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Blog", href: "/blog" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms-of-use" },
    ],
  },
];

