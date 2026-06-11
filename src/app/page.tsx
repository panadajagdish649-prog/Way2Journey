"use client";

import { useEffect, useRef, useState } from "react";
import { AnimateOnScroll } from "@/components/animate-on-scroll";
import {
  ArrowUpRight,
  Plus,
  Minus,
  Phone,
  Mail,
  MapPin,
  Star,
  FileCheck2,
  Plane,
  Compass,
  Briefcase,
  MessageCircle,
  Globe,
  Sun,
  Users,
} from "lucide-react";

const destinations = [
  { id: "01", name: "Dubai", country: "United Arab Emirates", type: "International", nights: "5 nights", from: "₹62,000", img: "/images/dest-1.jpg", tag: "City & Desert" },
  { id: "02", name: "Singapore", country: "Singapore", type: "International", nights: "4 nights", from: "₹78,000", img: "/images/hero.jpg", tag: "Family Favourite" },
  { id: "03", name: "South Korea", country: "Seoul · Busan", type: "International", nights: "7 nights", from: "₹1,24,000", img: "/images/dest-2.jpg", tag: "Cultural" },
  { id: "04", name: "Kerala Backwaters", country: "India", type: "Domestic", nights: "5 nights", from: "₹28,500", img: "/images/dest-5.jpg", tag: "Houseboat" },
  { id: "05", name: "Manali", country: "Himachal · India", type: "Domestic", nights: "6 nights", from: "₹24,900", img: "/images/dest-3.jpg", tag: "Mountains" },
  { id: "06", name: "Hampi", country: "Karnataka · India", type: "Domestic", nights: "3 nights", from: "₹18,400", img: "/images/dest-4.jpg", tag: "Heritage" },
  { id: "07", name: "Ooty & Mysore", country: "South India", type: "Domestic", nights: "4 nights", from: "₹21,200", img: "/images/dest-6.jpg", tag: "Hill Country" },
];

const services = [
  {
    k: "01",
    icon: Compass,
    t: "Custom Made Travel",
    d: "Bespoke itineraries designed around your calendar, taste and budget. No templates — only personal curation with dedicated ground support.",
    link: "Plan a custom trip",
  },
  {
    k: "02",
    icon: Users,
    t: "FIT Travel Packages",
    d: "Fully Independent Travel for solo travelers, couples and families who want freedom with 24/7 back-up on the ground.",
    link: "Explore FIT packages",
  },
  {
    k: "03",
    icon: FileCheck2,
    t: "Visa Guidance",
    d: "Schengen, Singapore, USA, UK and PR visa consultation. Document attestation for embassy, education, marriage and birth certificates. Fresh and re-issue passport services.",
    link: "visa@way2journey.in",
  },
  {
    k: "04",
    icon: Sun,
    t: "Holiday & Group Packages",
    d: "Domestic getaways and international group tours with curated sightseeing. Kerala, Manali, Dubai, Singapore, South Korea and beyond.",
    link: "Browse holidays",
  },
  {
    k: "05",
    icon: Plane,
    t: "Flight & Ground Booking",
    d: "Air tickets, hotel reservations and chauffeured car rentals at competitive rates. Complete booking services under one roof.",
    link: "Book flights & stays",
  },
  {
    k: "06",
    icon: Globe,
    t: "Global Destination Management",
    d: "Local ground handling, sightseeing planning and logistics coordination across every destination we serve.",
    link: "Manage my destination",
  },
];

const faqs = [
  { q: "Which visas do you process?", a: "Schengen, Singapore, USA, UK and most major leisure and business visas, plus PR consultation. We also handle document attestation (embassy, education, marriage, birth certificates) and complete passport services — fresh applications and renewals." },
  { q: "Do you offer both group and independent tours?", a: "Yes. We specialise in FIT (Fully Independent Traveler) itineraries as well as small-group departures across our international and domestic portfolio." },
  { q: "Can you arrange Umrah and Hajj packages?", a: "Our Way 2 Umrah division provides end-to-end Hajj, Umrah and Ziyarat packages — including visa, flights, hotels close to the Haram, and on-ground assistance throughout." },
  { q: "Do you handle corporate travel?", a: "We manage end-to-end business travel and MICE (Meetings, Incentives, Conferences, Exhibitions) for SMEs and large firms across Bangalore. A dedicated account manager handles every booking." },
  { q: "How do I reach your team?", a: "Call +91 81977 37985, write to visa@way2journey.in, or visit our office at Commerce House, Cunningham Road, Bangalore — Mon to Sat." },
];

const marqueeWords = ["Schengen", "Singapore", "Dubai", "South Korea", "Umrah", "Hajj", "Kerala", "Manali", "Goa", "Hampi", "Ooty", "Mysore"];

function useMouse() {
  const [pos, setPos] = useState({ x: 0, y: 0, visible: false });
  useEffect(() => {
    const onMove = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY, visible: true });
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));
    window.addEventListener("mousemove", onMove);
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);
  return pos;
}

function ContactRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof Phone;
  label: string;
  value: string;
  href?: string;
}) {
  const inner = (
    <div className="group flex items-start gap-5 bg-background p-6 transition-colors duration-500 hover:bg-card lg:p-8">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-border text-gold transition-colors duration-500 group-hover:border-gold">
        <Icon className="h-4 w-4" />
      </div>
      <div className="min-w-0">
        <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
        <div className="font-display mt-1 text-lg leading-snug text-foreground">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href}>{inner}</a> : inner;
}

function DestinationCard({
  d,
  featured,
}: {
  d: (typeof destinations)[number];
  featured?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [t, setT] = useState({ x: 0, y: 0 });

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 8;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 8;
    setT({ x, y });
  };

  return (
    <div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={() => setT({ x: 0, y: 0 })}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-card ${
        featured ? "md:col-span-2 lg:col-span-2" : ""
      }`}
    >
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-[3/4]">
        <img
          src={d.img}
          alt={`${d.name}, ${d.country}`}
          width={1024}
          height={1280}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out will-change-transform group-hover:scale-[1.08]"
          style={{ transform: `scale(1.02) translate(${t.x}px, ${t.y}px)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/30 to-transparent" />

        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-border bg-ink/60 px-3 py-1.5 text-xs text-foreground/90 backdrop-blur">
          <span className="text-gold">{d.id}</span> {d.tag}
        </div>
        <div className="absolute right-5 top-5 rounded-full border border-gold/40 bg-ink/60 px-3 py-1.5 text-[10px] uppercase tracking-widest text-gold backdrop-blur">
          {d.type}
        </div>

        <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="text-xs uppercase tracking-widest text-gold/90">{d.country}</div>
            <h3 className="font-display mt-1 truncate text-3xl font-light leading-tight lg:text-4xl">{d.name}</h3>
            <div className="mt-2 text-sm text-muted-foreground">
              {d.nights} · from <span className="text-foreground">{d.from}</span>
            </div>
          </div>
          <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-gold/70 text-gold transition-all duration-500 group-hover:bg-gold group-hover:text-ink">
            <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:rotate-45" />
          </div>
        </div>
      </div>
    </div>
  );
}

function FeaturedSlideshow() {
  const slides = destinations.slice(0, 5);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const d = slides[current];

  return (
    <div className="group relative overflow-hidden rounded-xl border border-border bg-card/80 backdrop-blur-sm">
      <div className="relative aspect-[16/9] overflow-hidden md:aspect-[4/3]">
        <img
          src={d.img}
          alt={d.name}
          width={640}
          height={480}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-transparent" />

        <div className="absolute left-2 top-2 rounded-full border border-gold/40 bg-ink/70 px-2 py-0.5 text-[9px] uppercase tracking-widest text-gold backdrop-blur md:left-3 md:top-3 md:px-2.5 md:py-1 md:text-[10px]">
          {d.type}
        </div>

        <div className="absolute inset-x-3 bottom-3 md:inset-x-4 md:bottom-4">
          <div className="flex items-center gap-1.5 text-[10px] text-gold/90 md:gap-2 md:text-xs">
            <span className="truncate max-w-[120px] md:max-w-none">{d.country}</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">{d.nights}</span>
          </div>
          <h3 className="font-display mt-0.5 text-xl font-light leading-tight text-foreground md:mt-1 md:text-2xl lg:text-3xl">
            {d.name}
          </h3>
          <div className="mt-1 flex items-center justify-between md:mt-2">
            <span className="text-xs text-muted-foreground md:text-sm">
              from <span className="font-medium text-foreground">{d.from}</span>
            </span>
            <span className="rounded-full border border-border bg-ink/60 px-2 py-0.5 text-[9px] text-foreground/90 backdrop-blur md:px-2.5 md:text-[10px]">
              {d.tag}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center gap-1.5 px-3 py-2 md:px-4 md:py-3">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-1 rounded-full transition-all duration-500 md:h-1.5 ${
              i === current ? "w-4 bg-gold md:w-6" : "w-1 bg-muted-foreground/30 hover:bg-muted-foreground/50 md:w-1.5"
            }`}
          />
        ))}
        <span className="ml-auto text-[9px] uppercase tracking-widest text-muted-foreground md:text-[10px]">
          Featured
        </span>
      </div>
    </div>
  );
}

export default function HomePage() {
  const mouse = useMouse();
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground noise-overlay">
      <div
        aria-hidden
        className="pointer-events-none fixed z-[60] hidden h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border border-gold/60 transition-opacity duration-300 ease-out md:block"
        style={{
          left: mouse.x,
          top: mouse.y,
          opacity: mouse.visible ? 1 : 0,
          mixBlendMode: "difference",
        }}
      />

      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled ? "border-b border-border bg-ink/70 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex max-w-[1400px] items-center justify-between px-4 py-4 sm:px-6 sm:py-5 lg:px-10">
          <a href="#" className="font-display text-xl tracking-tight">
            Way<span className="text-gold">2</span>Journey
          </a>
          <ul className="hidden items-center gap-10 text-sm text-muted-foreground md:flex">
            {[
              { l: "Visa", h: "#services" },
              { l: "Packages", h: "#destinations" },
              { l: "Umrah", h: "#services" },
              { l: "Corporate", h: "#services" },
              { l: "Contact", h: "#contact" },
            ].map((i) => (
              <li key={i.l}>
                <a href={i.h} className="link-reveal transition-colors hover:text-foreground">
                  {i.l}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            <a
              href="tel:+918197737985"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-border px-3 text-xs text-muted-foreground transition hover:border-gold hover:text-foreground sm:inline-flex sm:h-10 sm:px-4 sm:text-sm"
            >
              <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> +91 81977 37985
            </a>
            <a
              href="https://wa.me/918197737985"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 items-center gap-1.5 rounded-full border border-green-600/60 bg-green-600/10 px-3 text-xs text-green-400 transition hover:border-green-500 hover:bg-green-600/20 hover:text-green-300 sm:h-10 sm:gap-2 sm:px-4 sm:text-sm"
              title="Chat on WhatsApp"
            >
              <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Chat
            </a>
            <a href="#contact" className="btn-magnetic h-9 rounded-full border border-gold px-3.5 text-xs text-gold sm:h-10 sm:px-5 sm:text-sm">
              <span>Enquiry</span>
            </a>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative h-[100svh] min-h-[720px] w-full overflow-hidden">
        <img
          src="/images/hero.jpg"
          alt="Luxury travel scene at golden hour"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/20 to-ink/95" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/60 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-center px-5 pb-12 md:px-6 md:pb-20 lg:px-10 lg:pb-28">
          <div className="mb-3 flex items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-gold md:mb-5 md:text-xs lg:mb-6">
            <span className="h-px w-8 bg-gold md:w-10" /> Est. 2009 · Bangalore
          </div>

          <div className="grid grid-cols-1 gap-14 md:grid-cols-[1.4fr_1fr] md:gap-10 lg:gap-16">
            <div className="order-2 mt-1 sm:mt-2 md:mt-0 md:order-1">
              <h1 className="font-display text-balance text-[clamp(2.25rem,7vw,7.5rem)] font-light leading-[0.95]">
                Visas, journeys & pilgrimages —{" "}
                <em className="italic text-gold">handled,</em> end to end.
              </h1>
              <div className="mt-4 flex flex-col items-start gap-4 sm:flex-row sm:items-end sm:justify-between md:mt-6 lg:mt-8">
                <p className="max-w-md text-balance text-sm text-muted-foreground md:text-base">
                  From Schengen visas to Kerala backwaters, Umrah to corporate MICE —
                  Way 2 Journey India has quietly arranged extraordinary travel for over
                  fifteen years.
                </p>
                <div className="flex shrink-0 items-center gap-3">
                  <a href="#contact" className="btn-magnetic h-12 rounded-full border border-gold bg-gold px-6 text-xs font-medium text-ink md:h-14 md:px-8 md:text-sm">
                    <span className="inline-flex items-center gap-2">Plan My Journey <ArrowUpRight className="h-4 w-4" /></span>
                  </a>
                  <a href="#destinations" className="link-reveal text-xs text-foreground/80 md:text-sm">
                    See packages
                  </a>
                </div>
              </div>
            </div>

            <div className="order-1 md:order-2">
              <FeaturedSlideshow />
            </div>
          </div>
        </div>

        <div className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 rounded-2xl border border-border bg-card/60 px-6 py-5 backdrop-blur-xl lg:right-10 lg:block">
          <div className="flex items-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-gold" />
            ))}
          </div>
          <div className="font-display mt-2 text-4xl text-foreground">4.5<span className="text-muted-foreground text-2xl">/5</span></div>
          <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">505+ Justdial Ratings</div>
        </div>
      </section>

      {/* Stats */}
      <AnimateOnScroll delay={200}>
      <section className="mx-auto max-w-[1400px] px-6 pb-32 lg:px-10 lg:pb-48">
        <div className="grid grid-cols-3 gap-8 border-t border-border pt-10">
          {[
            { n: "15+", l: "Years operating" },
            { n: "505+", l: "Verified reviews" },
            { n: "4.5★", l: "Justdial rating" },
          ].map((s, i) => (
            <AnimateOnScroll key={s.l} delay={i * 100}>
              <div>
                <div className="font-display text-4xl text-gold lg:text-5xl">{s.n}</div>
                <div className="mt-2 text-xs uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </section>
      </AnimateOnScroll>

      {/* Services */}
      <section id="services" className="border-t border-border bg-ink/40 py-24 lg:py-36">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
                <span className="h-px w-10 bg-gold" /> Services
              </div>
              <h2 className="font-display max-w-3xl text-balance text-5xl font-light leading-tight lg:text-7xl">
                Four specialisations.
                <span className="block italic text-muted-foreground">One dedicated team.</span>
              </h2>
            </div>
          </div>

          <AnimateOnScroll>
          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.k} className="group relative bg-background p-10 transition-colors duration-500 hover:bg-card lg:p-14">
                  <div className="flex items-center justify-between">
                    <div className="font-display text-sm text-gold">{s.k}</div>
                    <Icon className="h-6 w-6 text-muted-foreground transition-colors duration-500 group-hover:text-gold" />
                  </div>
                  <h3 className="font-display mt-8 text-3xl font-light leading-tight lg:text-4xl">{s.t}</h3>
                  <p className="mt-6 max-w-md text-muted-foreground">{s.d}</p>
                  <div className="mt-10 flex items-center gap-4 text-sm">
                    <span className="link-reveal text-gold">{s.link}</span>
                    <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    <a
                      href={`https://wa.me/918197737985?text=Hi%20Way%202%20Journey%2C%20I%27m%20interested%20in%20${encodeURIComponent(s.t)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1.5 rounded-full border border-green-600/50 bg-green-600/10 px-3 py-1.5 text-green-400 transition hover:border-green-500 hover:bg-green-600/20 hover:text-green-300"
                    >
                      <MessageCircle className="h-3.5 w-3.5" /> Chat
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
          </AnimateOnScroll>
        </div>
      </section>

      {/* Services Breakdown */}
      <section className="border-t border-border bg-ink/20">
        <div className="mx-auto max-w-[1400px] px-6 py-24 lg:px-10 lg:py-36">
          <div className="mb-12 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
            <span className="h-px w-10 bg-gold" /> Service Details
          </div>
          <AnimateOnScroll>
          <div className="flex flex-wrap justify-center gap-px overflow-hidden rounded-2xl border border-border bg-border">
            {[
              {
                label: "Services Segment",
                items: ["Sedan", "SUV"],
              },
              {
                label: "Packages Offered",
                items: ["International Packages", "Domestic Packages"],
              },
              {
                label: "Status",
                items: ["IATA Approved"],
              },
              {
                label: "Packages Theme",
                items: ["Honeymoon"],
              },
              {
                label: "Hotel Category",
                items: ["3 Star"],
              },
              {
                label: "Car Seating",
                items: ["4 Seater", "5 Seater", "7 Seater"],
              },
              {
                label: "Tempo Traveller",
                items: ["9 Seater", "12 Seater", "15 Seater", "17 Seater"],
              },
            ].map((group) => (
              <div key={group.label} className="w-[calc(50%-0.5px)] md:w-[calc(33.333%-0.667px)] bg-background p-6 transition-colors hover:bg-card lg:p-8">
                <div className="text-[10px] uppercase tracking-[0.2em] text-gold">{group.label}</div>
                <div className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <div key={item} className="font-display text-lg font-light text-foreground/90 lg:text-xl">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
          </AnimateOnScroll>
          <div className="mt-6 text-right text-[11px] text-muted-foreground/60">
            Source: Justdial.com
          </div>
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="mx-auto max-w-[1400px] px-6 py-32 lg:px-10 lg:py-44">
        <div className="mb-16 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-10 bg-gold" /> Featured Packages
            </div>
            <h2 className="font-display max-w-2xl text-balance text-5xl font-light leading-tight lg:text-7xl">
              International & domestic, hand-built.
            </h2>
          </div>
          <a href="#contact" className="link-reveal text-sm text-muted-foreground">
            Request a custom itinerary →
          </a>
        </div>

        <AnimateOnScroll>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {destinations.map((d, i) => (
            <DestinationCard key={d.id} d={d} featured={i === 0} />
          ))}
        </div>
        </AnimateOnScroll>
      </section>

      {/* Testimonial */}
      <AnimateOnScroll>
      <section className="border-y border-border bg-ink/50 py-32 lg:py-44">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <div className="flex items-center justify-center gap-1 text-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-gold" />
            ))}
          </div>
          <blockquote className="font-display mt-10 text-balance text-3xl font-light leading-tight md:text-4xl lg:text-5xl">
            &ldquo;Way 2 Journey&rsquo;s transparency on visa processing and the quality of
            their accommodation arrangements set them apart.&rdquo;
          </blockquote>
          <div className="mt-12 text-sm uppercase tracking-widest text-muted-foreground">
            4.5/5 across 505+ verified reviews · Justdial
          </div>
        </div>
      </section>
      </AnimateOnScroll>

      {/* FAQ */}
      <AnimateOnScroll>
      <section className="mx-auto max-w-[1400px] px-6 py-32 lg:px-10 lg:py-48">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_1.6fr] lg:gap-24">
          <div>
            <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
              <span className="h-px w-10 bg-gold" /> Questions
            </div>
            <h2 className="font-display text-balance text-5xl font-light leading-tight lg:text-6xl">
              Quietly answered.
            </h2>
            <p className="mt-6 text-muted-foreground">
              For anything beyond the below — write to us directly.
            </p>
            <a href="mailto:visa@way2journey.in" className="link-reveal mt-4 inline-block text-gold">
              visa@way2journey.in
            </a>
          </div>
          <div className="divide-y divide-border border-y border-border">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <button
                  key={f.q}
                  onClick={() => setOpenFaq(open ? null : i)}
                  className="group flex w-full items-start justify-between gap-8 py-8 text-left transition-colors hover:text-gold"
                >
                  <div className="flex-1">
                    <div className="font-display text-2xl font-light lg:text-3xl">{f.q}</div>
                    <div
                      className={`grid overflow-hidden text-muted-foreground transition-all duration-500 ease-out ${
                        open ? "mt-4 grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <p className="min-h-0 max-w-2xl">{f.a}</p>
                    </div>
                  </div>
                  <span className="mt-2 shrink-0 text-gold transition-transform duration-500">
                    {open ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>
      </AnimateOnScroll>

      {/* Contact / CTA */}
      <AnimateOnScroll>
      <section id="contact" className="relative overflow-hidden border-t border-border bg-charcoal">
        <div className="mx-auto max-w-[1400px] px-6 py-32 lg:px-10 lg:py-44">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-24">
            <div>
              <div className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-gold">
                <span className="h-px w-10 bg-gold" /> Visit · Call · Write
              </div>
              <h2 className="font-display text-balance text-5xl font-light leading-[0.95] lg:text-7xl">
                Begin a conversation with our <em className="italic text-gold">team</em>.
              </h2>
              <p className="mt-8 max-w-xl text-muted-foreground">
                Tell us where you are dreaming of, or which visa you need. We will
                respond within one business day — usually much sooner.
              </p>
              <a href="tel:+918197737985" className="btn-magnetic mt-12 inline-flex h-16 rounded-full border border-gold bg-gold px-10 text-sm font-medium text-ink">
                <span className="inline-flex items-center gap-2">Call +91 81977 37985 <ArrowUpRight className="h-4 w-4" /></span>
              </a>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border">
              <ContactRow icon={MapPin} label="Head Office" value="No. 107, 1st Floor, Commerce House, Above Chandrika Hotel, Cunningham Road, Vasanth Nagar, Bangalore — 560001" />
              <ContactRow icon={MapPin} label="Branch Office" value="35, Premier Presidency, 104, First Floor, 17, Langford Rd, Shanti Nagar, Bengaluru — 560027" />
              <ContactRow icon={Phone} label="Mobile" value="+91 81977 37985" href="tel:+918197737985" />
              <ContactRow icon={Phone} label="Office" value="+91 80 4122 7862" href="tel:+918041227862" />
              <ContactRow icon={Mail} label="Visa Enquiries" value="visa@way2journey.in" href="mailto:visa@way2journey.in" />
              <ContactRow icon={Mail} label="General" value="way2journey@gmail.com" href="mailto:way2journey@gmail.com" />
            </div>
          </div>
        </div>
      </section>
      </AnimateOnScroll>

      {/* Footer */}
      <footer className="border-t border-border bg-ink">
        <div className="mx-auto max-w-[1400px] px-6 py-16 lg:px-10">
          <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
            <div className="col-span-2">
              <div className="font-display text-2xl">Way<span className="text-gold">2</span>Journey</div>
              <p className="mt-4 max-w-xs text-sm text-muted-foreground">
                Way 2 Journey India Pvt Ltd — Bangalore-based travel management
                company, specialising in visas, holidays, Umrah and corporate travel
                since 2009.
              </p>
              <div className="mt-6 flex items-center gap-4 text-xs text-muted-foreground">
                <span>Directors:</span>
                <span>Abdul Musaddiq · Abdul Kashif · Naziya Unnisa</span>
              </div>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-gold">Services</div>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                {["Way 2 Visa", "Holiday Packages", "Way 2 Umrah", "Corporate & MICE"].map((x) => (
                  <li key={x}>
                    <a href="#services" className="link-reveal transition hover:text-foreground">{x}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-gold">Connect</div>
              <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
                <li><a href="https://way2journey.in/" target="_blank" rel="noreferrer" className="link-reveal hover:text-foreground">way2journey.in</a></li>
                <li><a href="https://www.facebook.com/way2journeyindia/" target="_blank" rel="noreferrer" className="link-reveal hover:text-foreground">Facebook</a></li>
                <li><a href="https://instagram.com/way2journeyindia" target="_blank" rel="noreferrer" className="link-reveal hover:text-foreground">Instagram</a></li>
                <li><a href="#" className="link-reveal hover:text-foreground">LinkedIn</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-border pt-8 text-xs text-muted-foreground md:flex-row md:items-center">
            <div>&copy; {new Date().getFullYear()} Way 2 Journey India Pvt Ltd. All rights reserved.</div>
            <div className="flex items-center gap-6">
              <a href="#" className="link-reveal">Privacy</a>
              <a href="#" className="link-reveal">Terms</a>
              <a href="#" className="link-reveal">Refund Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
