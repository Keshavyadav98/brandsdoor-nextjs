export const site = {
  name: "The Brands Door",
  legalName: "The Brands Door Digital Services Pvt. Ltd.",
  url: "https://www.brandsdoor.in",
  phones: ["+91-9818752056", "+91-9718358080"],
  whatsapp: "919718358080",
  email: "info@thebrandsdoor.com",
  web: "www.thebrandsdoor.com",
  address: ["C-337A & 337B, 3rd Floor, Golden I", "Techzone 4, Greater Noida West", "Gautam Buddha Nagar, Uttar Pradesh-201306"],
  social: [
    { label: "Facebook", href: "#", icon: "facebook" },
    { label: "Instagram", href: "#", icon: "instagram" },
    { label: "Twitter", href: "#", icon: "twitter" },
    { label: "LinkedIn", href: "#", icon: "linkedin" },
    { label: "YouTube", href: "#", icon: "youtube" },
  ] as const,
};

export const telHref = (p: string) => `tel:${p.replace(/[^+\d]/g, "")}`;

export const whatsappHref = (text?: string) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export type NavLink = { label: string; href: string };
export type NavGroup = { label: string; children: (NavLink | { label: string; children: NavLink[] })[] };
export type NavItem = NavLink | NavGroup;

export const nav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "Who We Are", href: "/about" },
      { label: "Our Certificates", href: "/certificates" },
    ],
  },
  {
    label: "Our Solutions",
    children: [
      {
        label: "Design & Development",
        children: [
          { label: "Website Design", href: "/website-designing" },
          { label: "Website Development", href: "/website-development" },
          { label: "Dynamic Website Design", href: "/dynamic-web-design" },
          { label: "E-Commerce Portal", href: "/ecommerce-portal" },
          { label: "Customised Portal Design", href: "/customised-portal" },
          { label: "CRM Design", href: "/crm-design" },
          { label: "Application Design", href: "/application-design" },
          { label: "Mobile Application", href: "/mobile-application" },
          { label: "Software Design", href: "/software-design" },
        ],
      },
      {
        label: "Search Engine Optimization",
        children: [
          { label: "SEO Services", href: "/seo" },
          { label: "Off Page Optimization", href: "/off-page-optimization" },
          { label: "On Page Optimization", href: "/on-page-optimization" },
          { label: "Content Optimization", href: "/content-optimization" },
        ],
      },
      { label: "Social Media Marketing", href: "/social-media-marketing" },
      { label: "Google Ads", href: "/google-ads" },
      { label: "Social Media Ads", href: "/social-media-ads" },
      { label: "Graphic Design", href: "/graphic-design" },
      { label: "Video Editing", href: "/video-editing" },
      { label: "Content Writing", href: "/content-writing" },
      { label: "IVR Services", href: "/ivr-services" },
    ],
  },
  { label: "The News", children: [{ label: "Article / Blog", href: "/blog" }] },
  {
    label: "Bulk SMS",
    children: [
      { label: "Bulk SMS", href: "/bulk-sms" },
      { label: "Promotional SMS", href: "/promotional-sms" },
      { label: "Transactional SMS", href: "/transactional-sms" },
      { label: "Email Marketing", href: "/email-marketing" },
      { label: "WhatsApp Marketing", href: "/whatsapp-marketing" },
    ],
  },
  { label: "Portfolio", href: "/#portfolio" },
  { label: "Contact Us", href: "/contact" },
];

export const isGroup = (i: NavItem | NavGroup["children"][number]): i is NavGroup =>
  "children" in i;
