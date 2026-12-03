import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChartLine,
  CircleCheck,
  FileSignature,
  ListChecks,
  Phone,
  ShoppingCart,
} from "lucide-react";
import HeroCarousel from "@/components/HeroCarousel";
import Slider from "@/components/Slider";
import WebsiteCheckForm from "@/components/WebsiteCheckForm";
import Counter from "@/components/Counter";
import { site, telHref, whatsappHref } from "@/lib/site";
import SocialIcon from "@/components/SocialIcon";

const services = [
  { title: "SEO", img: "/image/service1.png", href: "/seo", text: "Rank higher on Google and win organic traffic." },
  { title: "SMO / SMM", img: "/image/service2.png", href: "/social-media-marketing", text: "Grow and engage your social audience." },
  { title: "Content Marketing", img: "/image/service3.png", href: "/content-writing", text: "Content that attracts and converts." },
  { title: "Website Design", img: "/image/service4.png", href: "/website-designing", text: "Fast, modern, conversion-ready websites." },
  { title: "Logo & Graphic Design", img: "/image/service5.png", href: "/graphic-design", text: "A brand identity people remember." },
];

const differentiators = [
  {
    Icon: ChartLine,
    title: "Transparent Reporting",
    text: 'We give it to you straight — no murky reports, no creative number crunching, and no hiding behind jargon. We love sharing the "What" and "Why" behind every strategy.',
  },
  {
    Icon: FileSignature,
    title: "No Long Term Contract",
    text: 'We want to earn your business, not trap it! Our flexible, month-to-month options reflect our belief in our ability to deliver results. It\'s our job to make an ongoing partnership an easy "Yes."',
  },
  {
    Icon: ListChecks,
    title: "Customized Strategy",
    text: "One-size-fits-all marketing? Not on our watch. Your digital strategy will be shaped by your industry, made for your audience, and prioritized according to your unique needs.",
  },
  {
    Icon: ShoppingCart,
    title: "E-commerce Experience",
    text: "12 years of ecommerce experience is baked into everything we do. We approach every strategy with a keen eye for conversions and sales, and have hundreds of happy merchants to show for it.",
  },
];

const benefits = [
  { img: "/image/business1.png", title: "Increase Customer Engagement", text: "Digital marketing services improve customer engagement rates by giving defined and unique solutions to make online business more productive. Improve engagement by delivering the right message to the right audience." },
  { img: "/image/business2.png", title: "Promote Online Business", text: "Internet marketing helps in promoting an online business by reaching out to the right customers with a powerful strategy." },
  { img: "/image/business3.png", title: "Brand Awareness", text: "We are here to help with brand awareness by promoting your brand, product, or services — helping you stand out from the crowded competition." },
  { img: "/image/business4.png", title: "Rank Higher", text: "We increase ranking in search engine result pages with search engine optimization techniques and advanced analytics tactics." },
  { img: "/image/business5.png", title: "Save Money", text: "We provide cost-effective digital solutions. Because we know how to implement strategy and technique, we save you money." },
];

const growList = [
  "Search Engine Optimization", "Social Media Marketing", "PPC Management", "Email Marketing",
  "Website Designing", "Web Development", "WhatsApp Marketing", "IVR",
];

const whyUs = [
  { img: "/image/why-0.png", title: "Extensive Experience", text: "Thousands of projects completed for clients globally." },
  { img: "/image/why-1.png", title: "Cost Effectiveness", text: "We offer services at very reasonable price points." },
  { img: "/image/why-2.png", title: "Global Clientèle", text: "Our services attract clients across 32+ countries of the world." },
  { img: "/image/why-3.png", title: "51+ Developers", text: "A large, skilled and experienced team for your projects." },
];

const clients = ["04", "06", "07", "08", "09", "12", "16", "17", "20", "21", "26"];

const portfolio = [
  { img: "/image/101.jpg", w: 692, h: 431, title: "An eCommerce Website for Apparels and Accessories", text: "The Brands Door now has a position of created provision and is perfectly prepared to adjust to the new improvements that are being offered each day." },
  { img: "/image/102.jpg", w: 692, h: 431, title: "An eCommerce Website for Apparels and Accessories", text: "The Brands Door now has a position of created provision and is perfectly prepared to adjust to the new improvements that are being offered each day." },
  { img: "/image/103.jpg", w: 492, h: 470, title: "App Suite for Order & Delivery", text: "We crafted an innovative B2B and B2C Android app suite for an order & delivery network business. It has an item order app for customers, an order management app for store owners, a delivery app for bikers and a web-based admin panel for monitoring all three apps." },
  { img: "/image/105.jpg", w: 496, h: 472, title: "Ready-to-Use Food Ordering App", text: "Our off-the-shelf food ordering app is the right solution for restaurant and food outlet owners. Built with Ionic, it runs on both Android and iOS, with OTP sign-up, push notifications, delivery areas, search & filter, order tracking and online payment." },
  { img: "/image/104.jpg", w: 692, h: 431, title: "Learning Management System", text: "An eLearning solution for online education: trainers upload course materials, set up class schedules, run assessments and generate reports, while students enrol, pay and join live-streamed classes." },
];

function SectionHeading({ eyebrow, title, sub, center = true }: { eyebrow: string; title: React.ReactNode; sub?: string; center?: boolean }) {
  return (
    <div className={`reveal ${center ? "mx-auto text-center" : ""} max-w-3xl`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">{title}</h2>
      {sub && <p className="mt-4 text-ink-500">{sub}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HeroCarousel />

      {/* intro + website check */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-50 via-white to-accent-300/20 py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow">Digital marketing agency · Delhi NCR</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] sm:text-5xl lg:text-6xl">
              We grow your <span className="relative whitespace-nowrap text-brand-600">business<svg aria-hidden="true" viewBox="0 0 200 12" className="absolute -bottom-2 left-0 h-3 w-full text-accent-400"><path d="M2 9c50-8 146-8 196 0" stroke="currentColor" strokeWidth="5" fill="none" strokeLinecap="round" /></svg></span> online
            </h1>
            <p className="mt-6 text-lg font-medium text-ink-700">
              On average we have helped businesses increase revenue by 90% YoY. See what we can do for you.
            </p>
            <p className="mt-3 text-ink-500">
              After applying for a free website check-up, our team will analyse your website and suggest digital
              marketing methods to improve user interaction and leads for your sales pipeline.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary">Get a free consultation <ArrowRight className="h-4 w-4" /></Link>
              <a href={telHref(site.phones[0])} className="btn btn-outline"><Phone className="h-4 w-4" /> {site.phones[0]}</a>
            </div>
          </div>
          <div className="reveal lg:pl-8">
            <WebsiteCheckForm />
          </div>
        </div>
      </section>

      {/* services */}
      <section className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="What we do" title={<>Our <span className="text-brand-600">Services</span></>} sub="Our digital marketing services" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {services.map((s, i) => (
              <Link
                key={s.title}
                href={s.href}
                style={{ transitionDelay: `${i * 70}ms` }}
                className="reveal group relative flex flex-col items-center rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-sm transition duration-300 hover:-translate-y-2 hover:border-brand-100 hover:shadow-xl hover:shadow-brand-600/10"
              >
                <span className="grid h-20 w-20 place-items-center rounded-2xl bg-mist transition duration-300 group-hover:scale-110 group-hover:bg-brand-50">
                  <Image src={s.img} alt="" width={56} height={56} />
                </span>
                <h3 className="mt-5 font-semibold text-ink-900 transition group-hover:text-brand-600">{s.title}</h3>
                <p className="mt-2 text-sm text-ink-500">{s.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 opacity-0 transition group-hover:opacity-100">
                  Learn more <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* differentiators */}
      <section className="bg-ink-900 py-16 sm:py-24">
        <div className="container-x">
          <div className="reveal mx-auto max-w-3xl text-center">
            <p className="eyebrow !text-accent-400">Leading digital marketing agency in Delhi, India</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight text-white sm:text-4xl">We do things differently and out of the box.</h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {differentiators.map(({ Icon, title, text }, i) => (
              <div
                key={title}
                style={{ transitionDelay: `${i * 80}ms` }}
                className="reveal group rounded-3xl border border-white/10 bg-white/[.03] p-7 transition duration-300 hover:-translate-y-1 hover:border-brand-500/50 hover:bg-white/[.06]"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-600 text-white shadow-lg shadow-brand-600/30 transition group-hover:rotate-6 group-hover:scale-110">
                  <Icon className="h-7 w-7" />
                </span>
                <h3 className="mt-6 text-lg font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* why digital marketing */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="reveal lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <p className="eyebrow">Why digital marketing</p>
            <h2 className="mt-3 text-3xl font-bold leading-tight sm:text-4xl">
              Why choose digital marketing services for <span className="text-brand-600">online business?</span>
            </h2>
            <p className="mt-5 text-ink-500">
              The Brands Door is a full-service digital marketing agency based in Noida, established in 2012. Since
              2014 The Brands Door Digital has strongly supported the Digital India mission and provides cost-effective
              branding solutions for start-ups in India.
            </p>
            <h3 className="mt-8 text-xl font-semibold">Why The Brands Door</h3>
            <p className="mt-3 text-ink-500">
              The Brands Door Pvt. Ltd. is one of the frontrunners in the IT industry, based in Noida, India, and
              accredited with CMMI Level-3 certification. We are the perfect runway for those who want to fortify their
              brand presence in today&apos;s competitive age across digital commerce, web design &amp; development and
              digital marketing.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {benefits.map((b, i) => (
              <div
                key={b.title}
                style={{ transitionDelay: `${i * 60}ms` }}
                className={`reveal group flex gap-5 rounded-3xl bg-mist p-6 transition duration-300 hover:bg-white hover:shadow-xl hover:shadow-ink-900/5 ${i === benefits.length - 1 ? "sm:col-span-2" : ""}`}
              >
                <Image src={b.img} alt="" width={56} height={56} className="h-14 w-14 shrink-0 transition duration-300 group-hover:scale-110" />
                <div>
                  <h3 className="font-semibold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-500">{b.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* let us grow */}
      <section className="bg-gradient-to-r from-brand-600 to-brand-700 py-16 text-white sm:py-20">
        <div className="container-x grid items-center gap-10 lg:grid-cols-2">
          <div className="reveal">
            <p className="text-xs font-bold uppercase tracking-[.2em] text-accent-300">Best digital services in Delhi-NCR</p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">Let us grow your business</h2>
            <Link href="/contact" className="btn-accent mt-8">Start your project <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <ul className="reveal grid gap-3 sm:grid-cols-2">
            {growList.map((g) => (
              <li key={g} className="flex items-center gap-3 rounded-2xl bg-white/10 px-4 py-3 font-medium backdrop-blur transition hover:bg-white/20">
                <CircleCheck className="h-5 w-5 shrink-0 text-accent-300" /> {g}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* top website design company */}
      <section className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12">
          <div className="reveal lg:col-span-4">
            <div className="animate-float rounded-3xl bg-mist p-8 sm:p-10">
              <Image src="/image1/BrandsDoor_logo_transparent.png" alt="The Brands Door logo" width={1322} height={356} className="h-auto w-full" />
              <div className="mt-8 grid grid-cols-3 gap-3 text-center">
                <div><p className="font-display text-3xl font-bold text-brand-600"><Counter to={2012} from={1990} /></p><p className="text-xs text-ink-500">Established</p></div>
                <div><p className="font-display text-3xl font-bold text-brand-600"><Counter to={32} />+</p><p className="text-xs text-ink-500">Countries</p></div>
                <div><p className="font-display text-3xl font-bold text-brand-600"><Counter to={51} />+</p><p className="text-xs text-ink-500">Developers</p></div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-8">
            <SectionHeading
              center={false}
              eyebrow="Why clients choose us"
              title="Top website design company in India"
              sub="As a top-rated website design company in India, we strategize the digital footprint of cross-business verticals. Our speciality is crafting conversion-worthy digital touchpoints with a seamless blend of strategic vision, advanced technology and industry exposure."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {whyUs.map((w, i) => (
                <div key={w.title} style={{ transitionDelay: `${i * 70}ms` }} className="reveal flex gap-4 rounded-2xl border border-slate-100 p-5 transition hover:border-brand-100 hover:shadow-lg">
                  <Image src={w.img} alt="" width={48} height={53} className="h-12 w-auto shrink-0" />
                  <div>
                    <h3 className="font-semibold">{w.title}</h3>
                    <p className="mt-1 text-sm text-ink-500">{w.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* clients */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Trusted by" title={<>Our <span className="text-brand-600">Awesome Clients</span></>} sub="Hover a project to scroll through the full website." />
          <div className="mt-12">
            <Slider label="Client websites" itemClass="basis-[85%] sm:basis-1/2 lg:basis-1/3">
              {clients.map((c) => (
                <div key={c} className="group relative h-96 overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-slate-200/60 transition hover:shadow-2xl">
                  <Image
                    src={`/image/${c}.jpg`}
                    alt={`Client website ${c}`}
                    width={600}
                    height={750}
                    sizes="(max-width: 640px) 85vw, (max-width: 1024px) 50vw, 33vw"
                    className="absolute inset-x-0 top-0 h-auto w-full transition-transform duration-[3000ms] ease-in-out group-hover:-translate-y-[calc(100%-24rem)]"
                  />
                </div>
              ))}
            </Slider>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-ink-900 py-16">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-brand-600/30 blur-3xl" />
        <div className="container-x relative flex flex-col items-center justify-between gap-8 text-center lg:flex-row lg:text-left">
          <div className="reveal">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Let&apos;s connect</h2>
            <p className="mt-2 font-medium text-slate-400">Talk to our digital marketing strategist now</p>
          </div>
          <div className="reveal flex flex-wrap justify-center gap-3">
            {site.phones.map((p) => (
              <a key={p} href={telHref(p)} className="btn-accent"><Phone className="h-4 w-4" /> Call {p}</a>
            ))}
            <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-white hover:brightness-110">
              <SocialIcon name="whatsapp" /> WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* portfolio */}
      <section id="portfolio" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading eyebrow="Showcasing our expertise" title="Mobile app & website development company" />
          <div className="mt-12">
            <Slider label="Portfolio" itemClass="basis-full" autoplay={6000}>
              {portfolio.map((p, i) => (
                <article key={i} className="grid items-center gap-8 rounded-3xl bg-mist p-6 sm:p-10 lg:grid-cols-2">
                  <div className="overflow-hidden rounded-2xl bg-white shadow-lg">
                    <Image src={p.img} alt={p.title} width={p.w} height={p.h} className="h-auto w-full transition duration-700 hover:scale-105" />
                  </div>
                  <div>
                    <span className="eyebrow">Case study {String(i + 1).padStart(2, "0")}</span>
                    <h3 className="mt-3 text-2xl font-bold sm:text-3xl">{p.title}</h3>
                    <p className="mt-4 leading-relaxed text-ink-500">{p.text}</p>
                    <div className="mt-8 flex flex-wrap gap-3">
                      <Link href="/contact" className="btn-primary">Start a similar project</Link>
                      <Link href="/contact" className="btn-outline">Contact Us</Link>
                    </div>
                  </div>
                </article>
              ))}
            </Slider>
          </div>
        </div>
      </section>
    </>
  );
}
