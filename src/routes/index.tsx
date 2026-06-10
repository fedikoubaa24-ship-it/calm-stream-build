import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate, AnimatePresence } from "framer-motion";
import {
  Phone, MessageCircle, ChevronDown, Wrench, Droplets, Flame, Bath, Search,
  ShieldCheck, Clock, BadgeCheck, Tag, Star, MapPin, Mail, ArrowRight, Check,
} from "lucide-react";
import heroImg from "@/assets/hero.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "FlowPro Plumbing — We Fix It Fast, We Fix It Right" },
      { name: "description", content: "24/7 licensed plumbers offering same-day repairs, installations, drain cleaning, water heaters and leak detection. Upfront pricing." },
    ],
  }),
  component: HomePage,
});

const PHONE = "(877) 232-7465";
const PHONE_HREF = "tel:+18772327465";

/* ----------------------------- helpers ----------------------------- */

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="inline-block size-1.5 rounded-full bg-brand" />
      {children}
    </span>
  );
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function PillButton({
  href, onClick, children, variant = "primary", type = "button",
}: { href?: string; onClick?: () => void; children: React.ReactNode; variant?: "primary" | "ghost"; type?: "button" | "submit" }) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold transition-all duration-300 will-change-transform";
  const styles = variant === "primary"
    ? "bg-brand text-white shadow-[0_10px_24px_-10px_rgba(91,156,246,0.7)] hover:scale-[1.03] hover:shadow-[0_18px_30px_-12px_rgba(91,156,246,0.8)]"
    : "bg-white/70 backdrop-blur border border-white/80 text-navy hover:bg-white";
  if (href) return <a href={href} className={`${base} ${styles}`}>{children}</a>;
  return <button type={type} onClick={onClick} className={`${base} ${styles}`}>{children}</button>;
}

/* ----------------------------- navbar ----------------------------- */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-5 transition-all duration-500 ${
          scrolled ? "rounded-full glass mx-4 px-4 md:mx-auto md:px-6" : ""
        }`}
      >
        <a href="#top" className="flex items-center gap-2 text-navy">
          <span className="grid size-8 place-items-center rounded-xl bg-brand text-white shadow-[0_8px_20px_-8px_rgba(91,156,246,0.7)]">
            <Droplets className="size-4" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight">FlowPro</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-navy/80 md:flex">
          <a href="#services" className="hover:text-navy">Services</a>
          <a href="#how" className="hover:text-navy">How it works</a>
          <a href="#pricing" className="hover:text-navy">Pricing</a>
          <a href="#faq" className="hover:text-navy">FAQ</a>
        </nav>
        <div className="flex items-center gap-3">
          <a href={PHONE_HREF} className="hidden items-center gap-2 text-sm font-semibold text-navy md:flex">
            <Phone className="size-4 text-brand" /> {PHONE}
          </a>
          <a
            href="#contact"
            className="rounded-full bg-navy px-4 py-2 text-xs font-semibold text-white hover:bg-navy/90"
          >
            Book a Repair
          </a>
        </div>
      </div>
    </header>
  );
}

/* ------------------------------- hero ------------------------------- */

function Hero() {
  const words = ["Plumbing", "—", "Done", "Right,", "The", "First", "Time."];
  const cycle = ["Fast", "Reliable", "Affordable"];
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % cycle.length), 2200);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="top" className="relative min-h-[100svh] w-full overflow-hidden">
      <img
        src={heroImg}
        alt="Modern plumbing system with snow-covered mountains in the distance"
        width={1920}
        height={1080}
        className="absolute inset-0 size-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/30 to-white/70" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-24 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <Eyebrow>FlowPro · Plumbing Pros</Eyebrow>
        </motion.div>

        <h1 className="max-w-5xl font-display text-[clamp(2.6rem,7vw,5.6rem)] font-bold leading-[1.02] text-navy">
          {words.map((w, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.15 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="mr-3 inline-block"
            >
              {w === "Plumbing" ? (
                <span className="bg-gradient-to-r from-brand to-[#7ab4ff] bg-clip-text text-transparent">{w}</span>
              ) : (
                w
              )}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-6 max-w-xl text-base text-navy/70 md:text-lg"
        >
          Same-day service. Certified technicians.{" "}
          <span className="inline-flex min-w-[7ch] font-semibold text-brand">
            <AnimatePresence mode="wait">
              <motion.span
                key={cycle[idx]}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                {cycle[idx]}
              </motion.span>
            </AnimatePresence>
          </span>{" "}
          plumbing 24/7.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.6 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          <PillButton href="#contact">Book a Repair <ArrowRight className="size-4" /></PillButton>
          <PillButton href="#pricing" variant="ghost">Get Estimate</PillButton>
        </motion.div>
      </div>
    </section>
  );
}

/* ----------------------------- services ----------------------------- */

const SERVICES = [
  { icon: Wrench, title: "Emergency Repair", desc: "24/7 rapid response for burst pipes, overflows and total water shutoffs. We're on-site in under 60 minutes." },
  { icon: Droplets, title: "Pipe Installation", desc: "New construction or whole-home repipes using PEX, copper or PVC — pressure-tested and code-compliant." },
  { icon: Search, title: "Drain Cleaning", desc: "Hydro-jetting, augering and camera inspection to clear stubborn clogs without damaging your lines." },
  { icon: Flame, title: "Water Heater", desc: "Tank and tankless service, replacement and installation from every major manufacturer." },
  { icon: Bath, title: "Bathroom Remodel", desc: "Full plumbing rough-in and finish for your remodel — fixtures, drains, supply lines, the works." },
  { icon: Droplets, title: "Leak Detection", desc: "Acoustic and thermal imaging to find hidden leaks fast — no unnecessary demolition." },
];

function Services() {
  const [open, setOpen] = useState(0);
  return (
    <section id="services" className="relative bg-background py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-16 px-6 lg:grid-cols-[1fr_1fr]">
        <div className="lg:sticky lg:top-32">
          <Reveal><Eyebrow>Our Services</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 max-w-md font-display text-5xl font-bold text-navy md:text-6xl">
              Everything <span className="text-brand">water-related</span>, covered.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-md text-navy/65">
              From a midnight emergency to a planned remodel, our licensed plumbers handle it all
              with upfront pricing and a workmanship guarantee.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="relative mt-12 hidden h-[360px] [perspective:1200px] lg:block">
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute inset-0 grid place-items-center"
            >
              <div className="size-72 drop-shadow-[0_30px_30px_rgba(91,156,246,0.35)]">
                <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-full">
                  {/* Glow defs */}
                  <defs>
                    <radialGradient id="glow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#5b9cf6" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#5b9cf6" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="pipeBody" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#cce3ff" />
                      <stop offset="30%" stopColor="#f0f7ff" />
                      <stop offset="55%" stopColor="#ddeeff" />
                      <stop offset="100%" stopColor="#9ec9ff" />
                    </linearGradient>
                    <linearGradient id="pipeBodyV" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#cce3ff" />
                      <stop offset="30%" stopColor="#f0f7ff" />
                      <stop offset="65%" stopColor="#ddeeff" />
                      <stop offset="100%" stopColor="#9ec9ff" />
                    </linearGradient>
                    <linearGradient id="elbow" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#ddeeff" />
                      <stop offset="100%" stopColor="#9ec9ff" />
                    </linearGradient>
                    <linearGradient id="cap" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#b8d8ff" />
                      <stop offset="50%" stopColor="#e8f4ff" />
                      <stop offset="100%" stopColor="#b8d8ff" />
                    </linearGradient>
                    <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#5b9cf6" stopOpacity="0.7" />
                      <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.9" />
                    </linearGradient>
                    <filter id="innerShadow" x="-20%" y="-20%" width="140%" height="140%">
                      <feGaussianBlur in="SourceAlpha" stdDeviation="2" result="blur" />
                      <feOffset dx="1" dy="2" />
                      <feComposite in2="SourceGraphic" operator="arithmetic" k2="-1" k3="1" result="shadowDiff" />
                    </filter>
                  </defs>

                  {/* Background glow */}
                  <circle cx="100" cy="100" r="90" fill="url(#glow)" />

                  {/* ── Horizontal pipe (left-to-elbow) ── */}
                  {/* Pipe barrel */}
                  <rect x="20" y="82" width="100" height="36" rx="4" fill="url(#pipeBody)" />
                  {/* Top highlight streak */}
                  <rect x="24" y="85" width="92" height="5" rx="2.5" fill="white" fillOpacity="0.55" />
                  {/* Inner shadow bottom */}
                  <rect x="24" y="110" width="92" height="4" rx="2" fill="#7ab4ff" fillOpacity="0.4" />
                  {/* Water inside */}
                  <rect x="24" y="95" width="90" height="16" rx="1" fill="url(#water)" fillOpacity="0.35" />

                  {/* Left end cap */}
                  <rect x="14" y="79" width="12" height="42" rx="3" fill="url(#cap)" />
                  <rect x="16" y="81" width="8" height="5" rx="2" fill="white" fillOpacity="0.5" />

                  {/* Collar rings on horizontal pipe */}
                  <rect x="52" y="81" width="7" height="38" rx="2" fill="#b8d8ff" />
                  <rect x="53" y="83" width="5" height="4" rx="1.5" fill="white" fillOpacity="0.4" />
                  <rect x="88" y="81" width="7" height="38" rx="2" fill="#b8d8ff" />
                  <rect x="89" y="83" width="5" height="4" rx="1.5" fill="white" fillOpacity="0.4" />

                  {/* ── Elbow joint ── */}
                  <rect x="110" y="82" width="36" height="36" rx="18" fill="url(#elbow)" />
                  <circle cx="128" cy="100" r="18" fill="url(#elbow)" />
                  {/* Elbow highlight */}
                  <circle cx="122" cy="94" r="7" fill="white" fillOpacity="0.3" />
                  {/* Elbow inner cutout to show it's hollow */}
                  <circle cx="128" cy="100" r="10" fill="#d0e8ff" />
                  <circle cx="124" cy="96" r="4" fill="white" fillOpacity="0.35" />

                  {/* ── Vertical pipe (elbow-to-bottom) ── */}
                  <rect x="110" y="100" width="36" height="70" rx="4" fill="url(#pipeBodyV)" />
                  {/* Left highlight streak */}
                  <rect x="113" y="104" width="5" height="62" rx="2.5" fill="white" fillOpacity="0.55" />
                  {/* Right shadow */}
                  <rect x="137" y="104" width="4" height="62" rx="2" fill="#7ab4ff" fillOpacity="0.4" />
                  {/* Water inside vertical */}
                  <rect x="122" y="104" width="12" height="60" rx="1" fill="url(#water)" fillOpacity="0.35" />

                  {/* Collar ring on vertical */}
                  <rect x="109" y="135" width="38" height="7" rx="2" fill="#b8d8ff" />
                  <rect x="111" y="136" width="5" height="4" rx="1.5" fill="white" fillOpacity="0.4" />

                  {/* Bottom end cap */}
                  <rect x="107" y="163" width="42" height="12" rx="3" fill="url(#cap)" />
                  <rect x="109" y="165" width="12" height="5" rx="2" fill="white" fillOpacity="0.5" />

                  {/* ── Decorative bolt dots ── */}
                  {[86, 102, 118].map((y, i) => (
                    <circle key={i} cx="105" cy={y} r="2.5" fill="#93c5fd" stroke="white" strokeWidth="0.8" />
                  ))}
                  {[88, 106, 124].map((x, i) => (
                    <circle key={i} cx={x} cy="120" r="2.5" fill="#93c5fd" stroke="white" strokeWidth="0.8" />
                  ))}

                  {/* ── Drip at bottom ── */}
                  <ellipse cx="128" cy="177" rx="4" ry="5.5" fill="#5b9cf6" fillOpacity="0.75" />
                  <ellipse cx="126.5" cy="175" rx="1.5" ry="2" fill="white" fillOpacity="0.5" />
                </svg>
              </div>
              <div className="absolute -z-10 size-80 rounded-full bg-brand/15 blur-3xl" />
            </motion.div>
          </Reveal>
        </div>

        <div className="divide-y divide-border rounded-3xl border bg-card/60 p-2 backdrop-blur">
          {SERVICES.map((s, i) => {
            const isOpen = open === i;
            const Icon = s.icon;
            return (
              <button
                key={s.title}
                onClick={() => setOpen(isOpen ? -1 : i)}
                className={`group w-full rounded-2xl px-5 py-6 text-left transition-colors ${
                  isOpen ? "bg-surface" : "hover:bg-surface/60"
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <span className={`grid size-11 place-items-center rounded-xl transition-colors ${
                      isOpen ? "bg-brand text-white" : "bg-brand/10 text-brand"
                    }`}>
                      <Icon className="size-5" />
                    </span>
                    <span className="font-display text-xl font-semibold text-navy md:text-2xl">{s.title}</span>
                  </div>
                  <ChevronDown className={`size-5 text-navy/50 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pl-15 pt-4 text-navy/65 md:max-w-md">{s.desc}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- how it works --------------------------- */

const STEPS = [
  { n: "01", title: "Contact Us", desc: "Call or book online — we answer 24/7." },
  { n: "02", title: "Pick a Time", desc: "Choose a same-day or scheduled slot." },
  { n: "03", title: "Get a Service", desc: "Certified tech arrives on time, ready." },
  { n: "04", title: "Pay Safely", desc: "Transparent invoice, card or transfer." },
  { n: "05", title: "Done", desc: "Backed by our 1-year workmanship warranty." },
];

function HowItWorks() {
  const [active, setActive] = useState(0);
  return (
    <section id="how" className="bg-surface py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center"><Eyebrow>How It Works</Eyebrow></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-5 max-w-3xl text-center font-display text-5xl font-bold text-navy md:text-6xl">
            Five steps. Zero surprises.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 gap-4 md:grid-cols-5">
          {STEPS.map((s, i) => {
            const isActive = active === i;
            const dim = active !== i;
            return (
              <motion.div
                key={s.n}
                onMouseEnter={() => setActive(i)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6 }}
                className={`relative cursor-pointer rounded-3xl border p-6 transition-all duration-500 ${
                  isActive
                    ? "border-brand bg-brand text-white shadow-[0_20px_50px_-20px_rgba(91,156,246,0.6)] md:scale-[1.04]"
                    : `border-border bg-white text-navy ${dim ? "opacity-70" : ""}`
                }`}
              >
                <div className={`text-xs font-semibold tracking-widest ${isActive ? "text-white/70" : "text-brand"}`}>STEP {s.n}</div>
                <h3 className={`mt-4 font-display text-xl font-bold ${isActive ? "text-white" : "text-navy"}`}>{s.title}</h3>
                <p className={`mt-3 text-sm ${isActive ? "text-white/85" : "text-navy/60"}`}>{s.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- why us ----------------------------- */

const WHY = [
  { icon: Clock, title: "24/7 Availability", desc: "Real humans answer, around the clock." },
  { icon: ShieldCheck, title: "Licensed & Insured", desc: "Fully bonded, background-checked techs." },
  { icon: BadgeCheck, title: "Same-Day Response", desc: "On-site within 60 minutes, citywide." },
  { icon: Tag, title: "Upfront Pricing", desc: "Flat-rate quotes before we lift a wrench." },
];

function WhyChoose() {
  return (
    <section className="bg-background py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex items-end justify-between gap-8">
          <div>
            <Reveal><Eyebrow>Why FlowPro</Eyebrow></Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 max-w-2xl font-display text-5xl font-bold text-navy md:text-6xl">
                Built on trust. Backed by results.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {WHY.map((w, i) => {
            const Icon = w.icon;
            return (
              <Reveal key={w.title} delay={i * 0.06}>
                <div className="glass group h-full rounded-3xl p-7 transition-transform duration-500 hover:-translate-y-1.5">
                  <span className="grid size-12 place-items-center rounded-2xl bg-brand/10 text-brand">
                    <Icon className="size-5" strokeWidth={1.75} />
                  </span>
                  <h3 className="mt-6 font-display text-xl font-bold text-navy">{w.title}</h3>
                  <p className="mt-2 text-sm text-navy/65">{w.desc}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------ stats ------------------------------ */

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const mv = useMotionValue(0);
  const rounded = useTransform(mv, (v) => Math.round(v).toLocaleString());
  useEffect(() => {
    if (inView) animate(mv, to, { duration: 2, ease: [0.22, 1, 0.36, 1] });
  }, [inView, to, mv]);
  return (
    <span ref={ref} className="tabular-nums">
      <motion.span>{rounded}</motion.span>
      {suffix}
    </span>
  );
}

function Stats() {
  const items = [
    { v: 18, s: "+", l: "Years of Experience" },
    { v: 12400, s: "+", l: "Jobs Completed" },
    { v: 9800, s: "+", l: "Happy Clients" },
    { v: 45, s: " min", l: "Avg Response Time" },
  ];
  return (
    <section className="bg-background pb-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid divide-y divide-border rounded-3xl border bg-card p-2 md:grid-cols-4 md:divide-x md:divide-y-0">
          {items.map((it, i) => (
            <Reveal key={i} delay={i * 0.06} className="p-8 text-center md:p-10">
              <div className="font-display text-5xl font-bold text-navy md:text-6xl">
                <Counter to={it.v} suffix={it.s} />
              </div>
              <div className="mt-3 text-sm font-medium uppercase tracking-wider text-navy/60">{it.l}</div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------- testimonials --------------------------- */

const REVIEWS = [
  { name: "Sarah K.", quote: "Burst pipe at 2am — they were here in 40 minutes and saved my kitchen. Unreal service.", initial: "S" },
  { name: "Marcus T.", quote: "Quoted half what a big chain wanted, finished in a day. Professional from start to finish.", initial: "M" },
  { name: "Priya R.", quote: "Tankless heater install was clean, on time, and the price didn't move an inch from the estimate.", initial: "P" },
  { name: "Daniel O.", quote: "Friendly, transparent, and didn't try to upsell. The whole experience felt premium.", initial: "D" },
  { name: "Emma L.", quote: "Found a slow leak two other plumbers missed. Honest people. I won't call anyone else.", initial: "E" },
];

function Testimonials() {
  return (
    <section className="bg-surface py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal><Eyebrow>Testimonials</Eyebrow></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 max-w-3xl font-display text-5xl font-bold text-navy md:text-6xl">
            Loved by 9,800+ homeowners.
          </h2>
        </Reveal>
      </div>
      <div className="mt-14 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="mx-auto flex w-max gap-5 px-6">
          {REVIEWS.map((r, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.6 }}
              className="w-[340px] shrink-0 rounded-3xl border bg-card p-7 shadow-[0_8px_30px_-20px_rgba(13,27,42,0.2)]"
            >
              <div className="flex gap-1 text-brand">
                {Array.from({ length: 5 }).map((_, k) => <Star key={k} className="size-4 fill-current" />)}
              </div>
              <p className="mt-5 text-navy/80">"{r.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-full bg-brand/15 font-semibold text-brand">{r.initial}</span>
                <div>
                  <div className="text-sm font-semibold text-navy">{r.name}</div>
                  <div className="text-xs text-navy/55">Verified customer</div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- pricing ----------------------------- */

const PLANS = [
  { name: "Service Call", price: "$89", desc: "Diagnostic visit with a licensed plumber.", features: ["On-site within 2 hours", "Written estimate", "Credit applied if you book"] },
  { name: "Standard Repair", price: "$249", popular: true, desc: "Most common repairs, parts included.", features: ["Same-day completion", "1-year workmanship warranty", "Cleanup included", "Upfront pricing"] },
  { name: "Emergency", price: "$399", desc: "After-hours rapid dispatch.", features: ["60-minute response", "24/7/365 availability", "Senior technician", "Priority routing"] },
];

function Pricing() {
  return (
    <section id="pricing" className="bg-background py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="text-center"><Eyebrow>Pricing</Eyebrow></Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-5 max-w-3xl text-center font-display text-5xl font-bold text-navy md:text-6xl">
            Honest, flat-rate pricing.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {PLANS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="group relative h-full overflow-hidden rounded-3xl border bg-card p-8 transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(13,27,42,0.25)]">
                <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />
                {p.popular && (
                  <span className="absolute right-6 top-6 rounded-full bg-brand px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white">Most Popular</span>
                )}
                <h3 className="font-display text-2xl font-bold text-navy">{p.name}</h3>
                <p className="mt-2 text-sm text-navy/60">{p.desc}</p>
                <div className="mt-8 flex items-baseline gap-1">
                  <span className="font-display text-5xl font-bold text-navy">{p.price}</span>
                  <span className="text-sm text-navy/55">starting</span>
                </div>
                <ul className="mt-8 space-y-3 text-sm text-navy/75">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <Check className="mt-0.5 size-4 shrink-0 text-brand" /> {f}
                    </li>
                  ))}
                </ul>
                <div className="mt-10">
                  <PillButton href="#contact" variant={p.popular ? "primary" : "ghost"}>Book now</PillButton>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- faq ------------------------------- */

const FAQS = [
  { q: "Do you offer 24/7 emergency service?", a: "Yes. Our dispatch line is staffed every hour of every day, including holidays. We aim for on-site within 60 minutes." },
  { q: "Are your technicians licensed and insured?", a: "Every FlowPro plumber is state-licensed, fully insured and background-checked. Insurance documentation is available on request." },
  { q: "How do you price your work?", a: "We use upfront flat-rate pricing. You'll see the full cost before any work begins — no hidden fees, no surprise add-ons." },
  { q: "What warranty do you offer?", a: "All repairs include a 1-year workmanship warranty. Many manufacturer parts include extended warranties on top." },
  { q: "Do you handle bathroom remodels?", a: "Yes — full plumbing rough-in and finish work for new builds, gut renovations and accessibility upgrades." },
];

function FAQ() {
  const [open, setOpen] = useState<number>(0);
  return (
    <section id="faq" className="bg-surface py-28">
      <div className="mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-[1fr_1.4fr]">
        <div>
          <Reveal><Eyebrow>FAQ</Eyebrow></Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-5xl font-bold text-navy md:text-6xl">
              Questions, answered.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-navy/65">Still wondering? <a href={PHONE_HREF} className="font-semibold text-brand">Call us</a> — we're happy to talk it through.</p>
          </Reveal>
        </div>
        <div className="divide-y divide-border border-y">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <button key={i} onClick={() => setOpen(isOpen ? -1 : i)} className="block w-full py-6 text-left">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-display text-lg font-semibold text-navy md:text-xl">{f.q}</span>
                  <ChevronDown className={`size-5 shrink-0 text-navy/50 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`} />
                </div>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="pt-4 text-navy/65">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ----------------------------- contact ----------------------------- */

function Field({
  label, type = "text", as = "input", required,
}: { label: string; type?: string; as?: "input" | "textarea"; required?: boolean }) {
  const [v, setV] = useState("");
  const filled = v.length > 0;
  const common = "peer w-full border-0 border-b border-border bg-transparent pb-2 pt-6 text-navy outline-none transition-colors focus:border-brand";
  return (
    <label className="relative block">
      {as === "textarea" ? (
        <textarea
          required={required}
          value={v}
          onChange={(e) => setV(e.target.value)}
          rows={3}
          className={common}
        />
      ) : (
        <input
          required={required}
          type={type}
          value={v}
          onChange={(e) => setV(e.target.value)}
          className={common}
        />
      )}
      <span className={`pointer-events-none absolute left-0 text-sm text-navy/55 transition-all duration-300 ${
        filled ? "top-0 text-xs text-brand" : "top-6 peer-focus:top-0 peer-focus:text-xs peer-focus:text-brand"
      }`}>
        {label}{required && " *"}
      </span>
    </label>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="bg-background py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
        <Reveal>
          <div className="rounded-3xl border bg-card p-8 md:p-10">
            <Eyebrow>Book a visit</Eyebrow>
            <h2 className="mt-4 font-display text-4xl font-bold text-navy md:text-5xl">Tell us what broke.</h2>
            <p className="mt-3 text-navy/65">We'll get back within 15 minutes — usually faster.</p>
            <form
              onSubmit={(e) => { e.preventDefault(); setSent(true); }}
              className="mt-10 grid gap-7"
            >
              <div className="grid gap-7 md:grid-cols-2">
                <Field label="Your name" required />
                <Field label="Phone" type="tel" required />
              </div>
              <Field label="Email" type="email" required />
              <Field label="Describe the issue" as="textarea" required />
              <div className="flex items-center justify-between gap-4">
                <PillButton type="submit">{sent ? "Sent ✓" : "Request a callback"}</PillButton>
                <span className="text-xs text-navy/50">By submitting you agree to our terms.</span>
              </div>
            </form>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-6">
            <div className="relative overflow-hidden rounded-3xl border bg-gradient-to-br from-brand/15 via-surface to-white p-10">
              <Eyebrow>Emergency line</Eyebrow>
              <a href={PHONE_HREF} className="mt-5 block font-display text-5xl font-bold leading-none text-navy md:text-6xl">
                {PHONE}
              </a>
              <p className="mt-4 max-w-sm text-navy/65">Burst pipe? Flooding? Don't wait — we dispatch in under 60 minutes, 24/7.</p>
              <span className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white">
                <span className="size-2 animate-pulse rounded-full bg-white" /> Available 24/7
              </span>
            </div>
            <div className="relative flex-1 overflow-hidden rounded-3xl border bg-surface">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(91,156,246,0.18),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(91,156,246,0.12),transparent_60%)]" />
              <div className="absolute inset-0 bg-[linear-gradient(rgba(13,27,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(13,27,42,0.06)_1px,transparent_1px)] bg-[size:40px_40px]" />
              <div className="relative flex h-full min-h-[260px] items-center justify-center">
                <div className="rounded-2xl bg-white/80 px-5 py-4 text-center shadow-[0_10px_30px_-15px_rgba(13,27,42,0.25)] backdrop-blur">
                  <MapPin className="mx-auto size-5 text-brand" />
                  <div className="mt-2 font-semibold text-navy">Serving the metro area</div>
                  <div className="text-sm text-navy/60">Mon–Sun · 24 hours</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------ footer ------------------------------ */

function Footer() {
  return (
    <footer className="bg-surface pb-10 pt-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-navy">
              <span className="grid size-9 place-items-center rounded-xl bg-brand text-white"><Droplets className="size-4" /></span>
              <span className="font-display text-xl font-bold">FlowPro Plumbing</span>
            </div>
            <p className="mt-4 max-w-sm text-sm text-navy/65">We Fix It Fast, We Fix It Right. Licensed, insured, and answering the phone right now.</p>
            <span className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2 text-xs font-semibold text-white">
              <span className="size-2 animate-pulse rounded-full bg-white" /> Available 24/7
            </span>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-navy/55">Services</div>
            <ul className="mt-4 space-y-2 text-sm text-navy/75">
              {SERVICES.slice(0,5).map((s) => <li key={s.title}><a href="#services" className="hover:text-brand">{s.title}</a></li>)}
            </ul>
          </div>
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-navy/55">Contact</div>
            <ul className="mt-4 space-y-2 text-sm text-navy/75">
              <li className="flex items-center gap-2"><Phone className="size-4 text-brand" /> <a href={PHONE_HREF}>{PHONE}</a></li>
              <li className="flex items-center gap-2"><Mail className="size-4 text-brand" /> hello@flowpro.com</li>
              <li className="flex items-center gap-2"><MapPin className="size-4 text-brand" /> Metro area · 24/7</li>
            </ul>
          </div>
        </div>
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-navy/50 md:flex-row">
          <span>© {new Date().getFullYear()} FlowPro Plumbing. All rights reserved.</span>
          <span>Licensed · Bonded · Insured</span>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------- whatsapp fab --------------------------- */

function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/18772327465"
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3.5 text-sm font-semibold text-white shadow-[0_20px_40px_-15px_rgba(91,156,246,0.8)] transition-transform hover:scale-105"
    >
      <MessageCircle className="size-4" /> Chat with us
    </a>
  );
}

/* ------------------------------- page ------------------------------- */

function HomePage() {
  return (
    <div className="min-h-screen bg-background text-navy">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <HowItWorks />
        <WhyChoose />
        <Stats />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}
