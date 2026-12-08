// Enquiry forms send leads to the Brandsdoor CRM (through app/api/enquiry/route.ts).
// The service names match the CRM's list, so a lead arrives already tagged with what the visitor wants.

export const services = [
  "Website Design",
  "Website Development",
  "E-Commerce Portal",
  "Customised Portal",
  "CRM Development",
  "Mobile Application",
  "Software Development",
  "SEO",
  "Social Media Marketing",
  "Google Ads",
  "Social Media Ads",
  "Graphic Design",
  "Video Editing",
  "Content Writing",
  "IVR Services",
  "Email Marketing",
  "WhatsApp Marketing",
  "Website Audit",
  "Other",
] as const;

export type Service = (typeof services)[number];

// service page slug -> CRM service
const bySlug: Record<string, Service> = {
  "website-designing": "Website Design",
  "dynamic-web-design": "Website Design",
  "website-development": "Website Development",
  "ecommerce-portal": "E-Commerce Portal",
  "customised-portal": "Customised Portal",
  "crm-design": "CRM Development",
  "application-design": "Mobile Application",
  "mobile-application": "Mobile Application",
  "software-design": "Software Development",
  seo: "SEO",
  "off-page-optimization": "SEO",
  "on-page-optimization": "SEO",
  "content-optimization": "SEO",
  "social-media-marketing": "Social Media Marketing",
  "google-ads": "Google Ads",
  "social-media-ads": "Social Media Ads",
  "graphic-design": "Graphic Design",
  "video-editing": "Video Editing",
  "content-writing": "Content Writing",
  "ivr-services": "IVR Services",
  "email-marketing": "Email Marketing",
  "whatsapp-marketing": "WhatsApp Marketing",
};

export const serviceForSlug = (slug: string): Service | undefined => bySlug[slug];

export type Enquiry = {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  website?: string;
  message?: string;
  page?: string;
  /** honeypot, hidden from people */
  company_url?: string;
};

/** Sends an enquiry to the CRM. Resolves to true when it was saved. */
export async function sendEnquiry(data: Enquiry): Promise<boolean> {
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...data, page: data.page ?? window.location.pathname }),
    });
    return res.ok;
  } catch {
    return false;
  }
}
