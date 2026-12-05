import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  ChartLine,
  Clapperboard,
  Compass,
  Download,
  Eye,
  FileSearch,
  Globe,
  GraduationCap,
  Handshake,
  HeartPulse,
  Hotel,
  Layers,
  Lightbulb,
  MapPin,
  Megaphone,
  MessageCircle,
  MonitorSmartphone,
  Palette,
  PenLine,
  Phone,
  Quote,
  RefreshCw,
  Rocket,
  Search,
  ShoppingBag,
  Sparkles,
  Target,
  Users,
  Wrench,
} from "lucide-react";
import { site, telHref, whatsappHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portfolio — Company Profile",
  description:
    "The Brands Door is a 360° digital marketing & brand development company in Greater Noida West. Explore our services, specializations, process and the industries we serve.",
};

const profilePdf = encodeURI("/Brandsdoor_Company_Profile (2).pdf");
const img = (name: string) => `/image/profile/${name}.jpg`;

const services = [
  { img: img("digital-advertising"), title: "Digital Advertising", text: "We plan, launch and optimize promotional campaigns across digital channels to help businesses reach relevant audiences and strengthen brand visibility. Channels may include Meta, Google, YouTube and LinkedIn." },
  { img: img("seo-sem"), title: "Search Engine Marketing (SEM)", text: "We help businesses connect with people actively searching for their products or services through paid search strategies, keyword targeting and campaign optimization." },
  { img: img("content-marketing"), title: "Content Marketing", text: "We plan and create useful, engaging content for websites, blogs, social media, video scripts and other digital platforms to inform audiences and support brand trust." },
  { img: img("social-media"), title: "Social Media Marketing & Community Management", text: "We help brands build a consistent presence on social platforms, manage audience interactions, encourage conversations and strengthen customer relationships." },
  { img: img("email-marketing"), title: "Email Marketing", text: "We help businesses stay connected with prospects and existing customers through targeted email campaigns, newsletters, product updates and re-engagement communication." },
  { img: img("website-development"), title: "Website Design & Development", text: "We create professional, responsive website experiences designed around your brand, audience and business objectives." },
];

const specializations = [
  { Icon: Search, title: "SEO & Search Visibility", text: "Keyword research, on-page optimization and technical SEO support." },
  { Icon: Megaphone, title: "Google & Meta Advertising", text: "Campaign planning, audience targeting, creative testing and optimization." },
  { Icon: Palette, title: "Graphic Design", text: "Creative posters, banners, brochures and visual brand assets." },
  { Icon: Clapperboard, title: "Video Editing", text: "Promotional videos, reels and campaign edits with titles, graphics and sound." },
  { Icon: PenLine, title: "Content Writing", text: "Website content, blogs, articles, social posts and video scripts." },
  { Icon: MonitorSmartphone, title: "Website Design & Development", text: "Responsive digital experiences aligned with your brand." },
];

const reasons = [
  { Icon: Users, title: "Client-focused planning", text: "We begin by understanding your business model, goals, audience and priorities." },
  { Icon: Lightbulb, title: "Creative thinking", text: "We develop engaging visuals and communication that help your brand stand apart." },
  { Icon: Target, title: "Strategic execution", text: "We select relevant channels and align campaigns with your business objectives." },
  { Icon: ChartLine, title: "Performance awareness", text: "We review available campaign insights and use them to guide optimization." },
  { Icon: Layers, title: "Integrated services", text: "Access multiple digital marketing capabilities through one coordinated team." },
  { Icon: Handshake, title: "Clear communication", text: "We value transparency, professional coordination and long-term client relationships." },
];

const steps = [
  { Icon: Compass, title: "Understand", text: "We learn about your business, products, services, audience and goals." },
  { Icon: FileSearch, title: "Research", text: "We review the market, competitors and relevant digital opportunities." },
  { Icon: Target, title: "Plan", text: "We recommend a tailored strategy, channels, content direction and campaign approach." },
  { Icon: Wrench, title: "Create", text: "We prepare creative assets, copy and digital content for execution." },
  { Icon: Rocket, title: "Launch", text: "We activate agreed campaigns and manage the planned digital activities." },
  { Icon: RefreshCw, title: "Review & Optimize", text: "We assess available performance data and refine the approach to support better relevance, engagement and business outcomes." },
];

const industries = [
  { Icon: Building2, title: "Real Estate & Builders", text: "Brand visibility, project promotion, digital enquiries and campaign support." },
  { Icon: ShoppingBag, title: "E-Commerce & Retail", text: "Product discovery, promotional campaigns and customer engagement." },
  { Icon: Briefcase, title: "Corporate & B2B", text: "Professional brand positioning, business communication and lead generation support." },
  { Icon: Hotel, title: "Hospitality & Lifestyle", text: "Digital presence, visual storytelling and audience engagement." },
  { Icon: GraduationCap, title: "Education & Institutes", text: "Institutional awareness, course promotion and enquiry campaigns." },
  { Icon: HeartPulse, title: "Healthcare & Wellness", text: "Clear service communication, online visibility and responsible audience outreach." },
];

function Heading({ no, eyebrow, title, sub, dark = false }: { no: string; eyebrow: string; title: string; sub?: string; dark?: boolean }) {
  return (
    <div className="reveal mx-auto max-w-3xl text-center">
      <p className={`eyebrow ${dark ? "!text-accent-400" : ""}`}>
        <span className="opacity-60">{no} /</span> {eyebrow}
      </p>
      <h2 className={`mt-3 text-3xl font-bold leading-tight sm:text-4xl ${dark ? "!text-white" : ""}`}>{title}</h2>
      <span className="mx-auto mt-5 block h-1 w-16 rounded-full bg-gradient-to-r from-brand-600 to-accent-400" />
      {sub && <p className={`mt-5 ${dark ? "text-slate-300" : "text-ink-500"}`}>{sub}</p>}
    </div>
  );
}

function PullQuote({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <blockquote className="reveal relative mx-auto mt-14 max-w-3xl text-center">
      <Quote className={`mx-auto h-8 w-8 ${dark ? "text-accent-400" : "text-brand-600"}`} />
      <p className={`mt-4 font-display text-xl font-semibold italic leading-snug sm:text-2xl ${dark ? "text-white" : "text-ink-900"}`}>
        {children}
      </p>
    </blockquote>
  );
}

export default function PortfolioPage() {
  return (
    <>
      {/* hero / cover */}
      <section className="relative overflow-hidden bg-black text-white">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-2 bg-brand-600" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-2 bg-accent-400" />
        <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-600/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-accent-400/15 blur-3xl" />

        <div className="container-x relative grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2">
          <div className="reveal">
            <Image
              src="/image/BrandsDoor Digital Friend Logo.png"
              alt="BrandsDoor — Your Digital Friend"
              width={2172}
              height={724}
              priority
              className="h-16 w-auto sm:h-20"
            />
            <p className="mt-8 text-xs font-bold uppercase tracking-[.25em] text-accent-400">Your digital growth partner</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl">
              Unlock Your Brand&apos;s Potential.
              <br />
              <span className="text-accent-400">Build</span> Your Digital Identity.
              <br />
              <span className="text-brand-500">Accelerate</span> Your Growth.
            </h1>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-slate-200">
              <Sparkles className="h-4 w-4 text-accent-400" />
              A 360° digital marketing &amp; brand development company
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profilePdf} download className="btn-accent">
                <Download className="h-4 w-4" /> Download company profile
              </a>
              <Link href="/contact" className="btn border-2 border-white/30 text-white hover:border-white hover:bg-white hover:text-ink-900">
                Let&apos;s talk <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="mt-8 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 text-brand-500" /> M/s Brandsdoor Digital Services Pvt. Ltd. · Greater Noida West, Uttar Pradesh
            </p>
          </div>

          <div className="reveal relative">
            <div className="absolute -inset-3 rotate-2 rounded-[2rem] bg-gradient-to-br from-brand-600 to-accent-400 opacity-80" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <Image
                src={img("brand-strategy")}
                alt="Brand strategist reviewing a real estate digital campaign on a laptop"
                width={410}
                height={410}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-square h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 01 about */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal relative order-2 lg:order-1">
            <div className="overflow-hidden rounded-3xl shadow-xl">
              <Image
                src={img("digital-advertising")}
                alt="Digital advertising dashboard showing reach, leads and conversions"
                width={410}
                height={410}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] h-auto w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 right-4 max-w-xs rounded-2xl bg-ink-900 p-5 text-white shadow-2xl sm:right-8">
              <p className="font-display text-lg font-semibold leading-snug">
                We don&apos;t just promote businesses — <span className="text-accent-400">we help build brands.</span>
              </p>
            </div>
          </div>
          <div className="reveal order-1 lg:order-2">
            <p className="eyebrow"><span className="opacity-60">01 /</span> Company overview</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">About {site.name}</h2>
            <p className="mt-4 text-lg font-medium text-ink-700">
              Your business has a story. We help the right people discover it, connect with it and remember it.
            </p>
            <div className="mt-5 space-y-4 leading-relaxed text-ink-500">
              <p className="font-semibold text-ink-900">Welcome to {site.name} – Your Digital Friend!</p>
              <p>
                {site.name} is a digital marketing and brand development company based in Greater Noida, Uttar Pradesh.
                We help businesses establish a strong online presence, communicate their value and create meaningful
                connections with customers.
              </p>
              <p>
                We bring together creative thinking, digital strategy, advertising and content to support businesses at
                every stage of their growth journey. From building brand awareness to attracting relevant enquiries and
                improving campaign performance, our focus is on practical, business-oriented digital solutions.
              </p>
            </div>
          </div>
        </div>

        <div className="container-x mt-20 grid gap-6 md:grid-cols-2">
          {[
            { Icon: Eye, label: "Our Vision", text: "To be a trusted digital growth partner, helping businesses build recognizable brands and meaningful digital experiences." },
            { Icon: Rocket, label: "Our Mission", text: "To deliver thoughtful, creative and performance-focused digital solutions that help clients reach the right audience and grow with confidence." },
          ].map(({ Icon, label, text }, i) => (
            <div key={label} style={{ transitionDelay: `${i * 100}ms` }} className="reveal group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
              <span className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600 to-accent-400" />
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon className="h-7 w-7" />
              </span>
              <h3 className="mt-5 text-xl font-bold uppercase tracking-wide text-brand-600">{label}</h3>
              <p className="mt-3 leading-relaxed text-ink-500">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 + 03 services */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <Heading
            no="02"
            eyebrow="What we do"
            title="Our Digital Marketing Services"
            sub="Complete digital solutions designed to improve visibility, engage audiences and create business opportunities."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <article key={s.title} style={{ transitionDelay: `${(i % 3) * 80}ms` }} className="reveal group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative overflow-hidden">
                  <Image src={s.img} alt={s.title} width={410} height={410} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="aspect-[4/3] h-auto w-full object-cover transition duration-700 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full bg-black/70 px-3 py-1 text-xs font-bold text-accent-400 backdrop-blur">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-ink-500">{s.text}</p>
                </div>
              </article>
            ))}
          </div>
          <PullQuote>
            Our goal is to make every digital touchpoint work together – from the first impression to the next customer
            conversation.
          </PullQuote>
        </div>
      </section>

      {/* 04 specializations */}
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <Heading no="04" eyebrow="Our capabilities" title="Our Specializations" sub="Creative execution and digital expertise, brought together to support your brand." />
          <div className="mt-12 grid items-center gap-10 lg:grid-cols-5">
            <div className="reveal grid grid-cols-2 gap-4 lg:col-span-2">
              <Image src={img("graphic-design")} alt="Graphic designer working on brand visuals" width={410} height={410} sizes="(max-width: 1024px) 50vw, 20vw" className="aspect-[3/4] h-auto w-full rounded-3xl object-cover shadow-lg" />
              <Image src={img("video-editing")} alt="Video editor cutting a promotional reel" width={402} height={410} sizes="(max-width: 1024px) 50vw, 20vw" className="mt-10 aspect-[3/4] h-auto w-full rounded-3xl object-cover shadow-lg" />
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-3">
              {specializations.map(({ Icon, title, text }, i) => (
                <div key={title} style={{ transitionDelay: `${i * 60}ms` }} className="reveal group flex gap-4 rounded-2xl border border-slate-100 p-5 transition hover:border-brand-100 hover:bg-brand-50/50">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-400/20 text-ink-900 transition group-hover:bg-accent-400">
                    <Icon className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-bold">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-ink-500">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 05 why choose us */}
      <section className="relative overflow-hidden bg-ink-900 py-16 sm:py-24">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-brand-600/20 blur-3xl" />
        <div className="container-x relative">
          <Heading
            dark
            no="05"
            eyebrow="Why partner with us"
            title={`Why Choose ${site.name}?`}
            sub="Your business deserves more than ordinary marketing. It deserves a thoughtful strategy and a committed digital partner."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map(({ Icon, title, text }, i) => (
              <div key={title} style={{ transitionDelay: `${(i % 3) * 80}ms` }} className="reveal group rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur transition hover:-translate-y-1 hover:border-accent-400/50 hover:bg-white/10">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-600 text-white shadow-lg shadow-brand-600/30">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-bold !text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{text}</p>
              </div>
            ))}
          </div>
          <PullQuote dark>
            We believe strong partnerships are built through trust, consistency and a shared focus on progress.
          </PullQuote>
        </div>
      </section>

      {/* 06 process */}
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <Heading no="06" eyebrow="How we work" title="Our Working Approach" sub="A structured process that keeps strategy, creativity and execution aligned." />
          <ol className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {steps.map(({ Icon, title, text }, i) => (
              <li key={title} style={{ transitionDelay: `${(i % 3) * 80}ms` }} className="reveal group relative overflow-hidden rounded-3xl bg-mist p-7 transition hover:bg-white hover:shadow-xl">
                <span className="pointer-events-none absolute -right-2 -top-6 font-display text-8xl font-extrabold text-brand-600/10 transition group-hover:text-brand-600/20">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="relative grid h-12 w-12 place-items-center rounded-full bg-white text-brand-600 shadow-sm ring-4 ring-brand-50">
                  <Icon className="h-5 w-5" />
                </span>
                <p className="relative mt-5 text-xs font-bold uppercase tracking-widest text-brand-600">Step {String(i + 1).padStart(2, "0")}</p>
                <h3 className="relative mt-1 text-xl font-bold">{title}</h3>
                <p className="relative mt-2 text-sm leading-relaxed text-ink-500">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 07 industries */}
      <section className="bg-gradient-to-br from-brand-50 via-white to-accent-300/20 py-16 sm:py-24">
        <div className="container-x">
          <Heading no="07" eyebrow="Who we support" title="Industries We Serve" sub="Digital marketing solutions can be adapted to the needs of businesses across a wide range of sectors." />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map(({ Icon, title, text }, i) => (
              <div key={title} style={{ transitionDelay: `${(i % 3) * 80}ms` }} className="reveal group flex items-start gap-4 rounded-3xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-600 to-brand-500 text-white shadow-lg shadow-brand-600/25 transition group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-brand-600">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-500">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 08 commitment */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow"><span className="opacity-60">08 /</span> Our commitment</p>
            <h2 className="mt-3 text-3xl font-bold sm:text-4xl">Built Around Your Brand&apos;s Growth</h2>
            <div className="mt-6 space-y-4 leading-relaxed text-ink-500">
              <p>
                Successful marketing is about more than impressions, likes or followers. It is about building trust,
                reaching relevant customers and creating meaningful opportunities.
              </p>
              <p>
                At {site.name}, we combine creativity, research, technology and strategic thinking to help businesses
                communicate with confidence in a changing digital environment. We believe every brand has its own
                identity and deserves a marketing approach that reflects it.
              </p>
              <p>
                We are committed to understanding your requirements, delivering professional service and working
                collaboratively towards clear business objectives.
              </p>
            </div>
          </div>
          <div className="reveal relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-700 p-10 text-white shadow-2xl shadow-brand-600/30 sm:p-14">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-accent-400/30 blur-2xl" />
            <Quote className="relative h-10 w-10 text-accent-400" />
            <p className="relative mt-6 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Your Growth Is Our Goal.
              <br />
              <span className="text-accent-300">Your Success Is Our Achievement.</span>
            </p>
          </div>
        </div>
      </section>

      {/* CTA + contact */}
      <section className="pb-16 sm:pb-24">
        <div className="container-x">
          <div className="reveal relative overflow-hidden rounded-[2rem] bg-black p-8 text-white sm:p-14">
            <div className="pointer-events-none absolute inset-y-0 left-0 w-1.5 bg-brand-600" />
            <div className="pointer-events-none absolute inset-y-0 right-0 w-1.5 bg-accent-400" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-brand-600/30 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-3xl font-extrabold uppercase leading-tight !text-white sm:text-4xl">
                  Let&apos;s build your brand <span className="text-accent-400">together</span>
                </h2>
                <p className="mt-4 text-slate-300">
                  Ready to strengthen your digital presence, reach the right audience and create more business
                  opportunities? Let&apos;s start a conversation.
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <a href={telHref(site.phones[0])} className="btn-primary"><Phone className="h-4 w-4" /> Call now</a>
                  <a href={whatsappHref("Hi, I'd like to know more about your digital marketing services.")} target="_blank" rel="noopener noreferrer" className="btn-accent">
                    <MessageCircle className="h-4 w-4" /> WhatsApp us
                  </a>
                  <a href={profilePdf} download className="btn border-2 border-white/30 text-white hover:border-white hover:bg-white hover:text-ink-900">
                    <Download className="h-4 w-4" /> Profile PDF
                  </a>
                </div>
              </div>
              <dl className="divide-y divide-white/10 overflow-hidden rounded-2xl border border-white/10 bg-white/5 text-sm">
                {[
                  { Icon: Building2, k: "Company", v: "M/s Brandsdoor Digital Services Pvt. Ltd." },
                  { Icon: MapPin, k: "Address", v: "C-337A and 337B, Golden I, Techzone 4, Greater Noida West, Uttar Pradesh – 201306" },
                  { Icon: Phone, k: "Call / WhatsApp", v: site.phones[0], href: telHref(site.phones[0]) },
                  { Icon: Globe, k: "Website", v: "www.brandsdoor.co.in", href: "https://www.brandsdoor.co.in" },
                ].map(({ Icon, k, v, href }) => (
                  <div key={k} className="flex gap-4 p-4">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-accent-400" />
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">{k}</dt>
                      <dd className="mt-1 text-slate-100">
                        {href ? <a href={href} className="transition hover:text-accent-400">{v}</a> : v}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <p className="mt-8 text-center text-sm font-bold uppercase tracking-[.2em] text-accent-500">
            {site.name} | Your Digital Friend
          </p>
        </div>
      </section>
    </>
  );
}
