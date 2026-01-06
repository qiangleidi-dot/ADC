import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  Calendar,
  ChevronDown,
  Copy,
  ExternalLink,
  Flame,
  Globe2,
  HeartHandshake,
  Layers,
  Leaf,
  Link as LinkIcon,
  Mail,
  MapPin,
  Moon,
  Sparkles,
  Star,
  Sun,
} from "lucide-react";

/**
 * Aurelia Ashford | Dark Personal Work Site
 * Single-file React page (Tailwind)
 * Customize the CONFIG object to match your brand.
 */

const CONFIG = {
  // ===== Executive Introduction (Public) =====
  executiveIntro: {
    title: "Executive Profile",
    summary:
      "Aurelia Ashford is an entrepreneur, long-term investor, and board-level operator working across clean beauty, renewable energy, and youth protection. Her work focuses on building resilient systems where capital, governance, and long-horizon strategy intersect. This profile is public by design and reflects how she operates, evaluates risk, and engages with long-term partners.",
    positioning: [
      "Board-level operator with cross-sector perspective",
      "Long-term capital allocator focused on durability",
      "Background rooted in land stewardship, discipline, and global markets",
    ],
    valueAdd: [
      "Strategic risk and incentive alignment",
      "Supply-chain and system resilience",
      "Capital strategy with regulatory and policy awareness",
      "Founder and board advisory during inflection points",
    ],
    engagement:
      "Aurelia works openly and selectively with founders, investors, and institutions who value clarity, governance, and long-term responsibility. Alignment matters more than scale.",
  },

  // ===== Site identity =====
  photo: {
    // Put your image at: /public/aurelia-banner.png
    // This path works reliably on Vercel, Netlify, and all common bundlers.
    src: "/aurelia-banner.png",
    alt: "Aurelia Ashford – Summit Ridge Energy campaign portrait",
  },
  name: "Aurelia Ashford",
  headline:
    "Executive operator and long-term investor building resilient systems across beauty, energy, and capital.",
  subheadline:
    "This is an open executive profile. It reflects how I work, how I make decisions, and the standards I hold when engaging with partners, boards, and long-term capital. Shaped by global markets, I work quietly at the intersection of aesthetics, infrastructure, and long-horizon capital. I believe real power compounds slowly.",
  location: "NYC · Florida · Global",
  email: "hello@yourdomain.com",
  social: {
    linkedin: "https://www.linkedin.com/in/your-handle",
    instagram: "https://www.instagram.com/your-handle",
    x: "https://x.com/your-handle",
  },
  ctaPrimary: { label: "View work", href: "#work" },
  ctaSecondary: { label: "Contact", href: "#contact" },

  // ===== Key themes =====
  highlights: [
    {
      icon: "Leaf",
      title: "Renewable energy",
      desc: "Early board member and strategic investor in circular bioenergy, focused on land stewardship, rural economics, and long-term system resilience.",
    },
    {
      icon: "Sparkles",
      title: "Clean beauty",
      desc: "Managing partner in premium beauty, rebuilding supply chains and brand integrity through sustainable formulation and disciplined growth.",
    },
    {
      icon: "HeartHandshake",
      title: "Youth protection",
      desc: "Founder of a philanthropic foundation dedicated to safeguarding minors and strengthening long-term protection systems.",
    },
  ],
  stats: [
    { label: "Origins", value: "Land · Horses · Discipline" },
    { label: "Focus", value: "Beauty · Energy · AI" },
    { label: "Style", value: "Quiet · Precise · Long-term" },
  ],

  // ===== About =====
  sections: {
    aboutTitle:
      "A long-term operator shaped by land, discipline, and systems thinking.",
    aboutBody:
      "I grew up between Australia’s Southern Highlands and international markets, raised with horses, land responsibility, and the belief that real value is built over decades. I am not a momentum investor or a headline seeker. My work sits across premium consumer brands, renewable energy infrastructure, and emerging decision intelligence, where patience, governance, and clarity matter more than speed. I believe capital, when used correctly, should stabilize systems, protect the vulnerable, and compound quietly.",
    principles: [
      {
        title: "Fortitude",
        desc: "The ability to stay steady through cycles, pressure, and uncertainty.",
      },
      {
        title: "Fides",
        desc: "Loyalty to long-term missions, people, and responsibilities.",
      },
      {
        title: "Discipline",
        desc: "Taste, restraint, and precision in how decisions are made and executed.",
      },
    ],
  },

  // ===== Work =====
  work: [
    {
      title: "Summit Ridge Bioenergy",
      tag: "Renewable Energy",
      timeframe: "Early Board Member · Strategic Investor",
      description:
        "A renewable bioenergy platform transforming agricultural waste into long-term energy and rural economic stability.",
      impact: [
        "Board-level risk and incentive alignment",
        "Long-horizon capital and policy strategy",
        "Community and land-based project evaluation",
      ],
      links: [
        { label: "Overview", href: "#" },
        { label: "Press", href: "#" },
      ],
    },
    {
      title: "Premium Clean Beauty Platform",
      tag: "Consumer",
      timeframe: "Managing Partner",
      description:
        "A high-end clean beauty business rebuilt after a supply-chain collapse, repositioned around integrity, sustainability, and long-term brand trust.",
      impact: [
        "Supply-chain reconstruction and risk control",
        "Clean formulation and ingredient governance",
        "Luxury positioning with operational discipline",
      ],
      links: [
        { label: "Case note", href: "#" },
        { label: "Portfolio", href: "#" },
      ],
    },
    {
      title: "Ashford Youth Protection Foundation",
      tag: "Philanthropy",
      timeframe: "Founder",
      description:
        "A privately funded initiative focused on long-term protection mechanisms for minors, emphasizing prevention, dignity, and structural impact.",
      impact: [
        "Program governance and partner diligence",
        "Funding strategy and long-term sustainability",
        "Cross-sector collaboration",
      ],
      links: [
        { label: "Mission", href: "#" },
        { label: "Partner", href: "#" },
      ],
    },
  ],

  // ===== Writing =====
  writing: [
    {
      title: "Why I build for decades, not cycles",
      date: "2026",
      excerpt:
        "On land, capital, and the quiet discipline required to compound real value over time.",
      href: "#",
    },
    {
      title: "From horses to boardrooms",
      date: "2026",
      excerpt:
        "How early discipline, patience, and observation shape better leadership and investment decisions.",
      href: "#",
    },
  ],

  // ===== FAQ =====
  faqs: [
    {
      q: "What kinds of projects do you engage with?",
      a: "I focus on long-horizon systems: renewable energy, circular economies, premium consumer brands with integrity, and AI that improves real-world decision making.",
    },
    {
      q: "Do you take advisory or board roles?",
      a: "Selectively. I look for aligned incentives, mature founders, and a serious commitment to governance and execution.",
    },
    {
      q: "What is the best way to contact you?",
      a: "Email with clear context, timeline, and intent. I prioritize substance over volume.",
    },
  ],
} as const;

// Basic runtime checks (lightweight, no external test runner required)
function runSelfTests() {
  const assert = (cond: boolean, msg: string) => {
    if (!cond) throw new Error(`Self-test failed: ${msg}`);
  };

  assert(
    typeof CONFIG.name === "string" && CONFIG.name.length > 0,
    "CONFIG.name must be a non-empty string"
  );
  assert(
    typeof CONFIG.subheadline === "string" && CONFIG.subheadline.length > 0,
    "CONFIG.subheadline must be a non-empty string"
  );
  assert(
    typeof CONFIG.photo.src === "string" && CONFIG.photo.src.length > 0,
    "CONFIG.photo.src must be a non-empty string"
  );
  assert(
    Array.isArray(CONFIG.work) && CONFIG.work.length > 0,
    "CONFIG.work must be a non-empty array"
  );
  assert(
    typeof CONFIG.executiveIntro?.summary === "string" &&
      CONFIG.executiveIntro.summary.length > 0,
    "CONFIG.executiveIntro.summary must be a non-empty string"
  );
}

try {
  runSelfTests();
} catch (e) {
  // eslint-disable-next-line no-console
  console.error(e);
}

function clsx(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

const icons: Record<string, any> = {
  Leaf,
  Sparkles,
  HeartHandshake,
  Briefcase,
  Building2,
  Globe2,
  Layers,
  Flame,
  Star,
};

function useTheme() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("theme");
    return saved === "light" ? "light" : "dark";
  });

  const isDark = theme === "dark";

  const toggle = () => {
    const next: "dark" | "light" = isDark ? "light" : "dark";
    setTheme(next);
    if (typeof window !== "undefined")
      window.localStorage.setItem("theme", next);
  };

  return { theme, isDark, toggle };
}

function GradientGrid() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-24 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute top-40 left-[-120px] h-[380px] w-[380px] rounded-full bg-white/4 blur-3xl" />
      <div className="absolute bottom-[-120px] right-[-120px] h-[460px] w-[460px] rounded-full bg-white/6 blur-3xl" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:72px_72px] opacity-[0.08]" />
    </div>
  );
}

function Avatar({
  src,
  alt,
  size = 56,
}: {
  src?: string;
  alt?: string;
  size?: number;
}) {
  const hasSrc = typeof src === "string" && src.trim().length > 0;

  return (
    <div
      className="overflow-hidden rounded-2xl border border-white/12 bg-white/5"
      style={{ width: size, height: size }}
      aria-label={alt || "Profile photo"}
      title={alt || "Profile photo"}
    >
      {hasSrc ? (
        <img
          src={src}
          alt={alt || "Profile photo"}
          className="h-full w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="grid h-full w-full place-items-center">
          <Star className="h-5 w-5 text-white/80" />
        </div>
      )}
    </div>
  );
}

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
      {children}
    </span>
  );
}

function Section({
  id,
  kicker,
  title,
  children,
}: {
  id: string;
  kicker?: string;
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-8">
          {kicker ? (
            <div className="mb-3 flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-white/60">
              <span className="h-px w-10 bg-white/15" />
              <span>{kicker}</span>
            </div>
          ) : null}
          {title ? (
            <h2 className="text-2xl font-semibold text-white sm:text-3xl">
              {title}
            </h2>
          ) : null}
        </div>
        {children}
      </div>
    </section>
  );
}

function Card({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={clsx(
        "rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_10px_40px_-30px_rgba(0,0,0,0.8)] backdrop-blur",
        className
      )}
    >
      {children}
    </div>
  );
}

function Button({
  as = "a",
  href,
  onClick,
  variant = "primary",
  children,
  className,
  type,
}: {
  as?: any;
  href?: string;
  onClick?: React.MouseEventHandler;
  variant?: "primary" | "ghost" | "soft";
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit" | "reset";
}) {
  const Comp = as;
  const base =
    "inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-2 text-sm font-medium transition focus:outline-none focus:ring-2 focus:ring-white/25";
  const styles =
    variant === "primary"
      ? "bg-white text-black hover:bg-white/90"
      : variant === "ghost"
      ? "bg-transparent text-white hover:bg-white/10 border border-white/12"
      : "bg-white/10 text-white hover:bg-white/15";

  return (
    <Comp
      href={href}
      onClick={onClick}
      className={clsx(base, styles, className)}
      type={type}
    >
      {children}
    </Comp>
  );
}

function NavLink({
  href,
  children,
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="rounded-xl px-3 py-2 text-sm text-white/70 transition hover:bg-white/8 hover:text-white"
    >
      {children}
    </a>
  );
}

function Divider() {
  return (
    <div className="mx-auto max-w-6xl px-6">
      <div className="my-16 h-px w-full bg-white/10" />
    </div>
  );
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // no-op
    }
  };

  return (
    <Button
      as="button"
      onClick={onCopy}
      variant="ghost"
      className="rounded-xl px-3 py-2"
      type="button"
    >
      <Copy className="h-4 w-4" />
      <span>{copied ? "Copied" : "Copy"}</span>
    </Button>
  );
}

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <Card className="p-5">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 text-left"
        type="button"
      >
        <div className="text-sm font-medium text-white">{q}</div>
        <ChevronDown
          className={clsx("h-4 w-4 text-white/60 transition", open && "rotate-180")}
        />
      </button>
      <AnimatePresence initial={false}>
        {open ? (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden"
          >
            <p className="mt-3 text-sm leading-relaxed text-white/70">{a}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </Card>
  );
}

export default function App() {
  const { isDark, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);

  const nav = useMemo(
    () => [
      { label: "Executive", href: "#executive" },
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" },
      { label: "Writing", href: "#writing" },
      { label: "FAQ", href: "#faq" },
      { label: "Contact", href: "#contact" },
    ],
    []
  );

  return (
    <div className={clsx("min-h-screen", isDark ? "bg-black" : "bg-zinc-50")}>
      <div className={clsx("relative", isDark ? "text-white" : "text-zinc-900")}>
        <div
          className={clsx(
            "absolute inset-0",
            isDark
              ? "bg-[radial-gradient(1000px_700px_at_50%_-10%,rgba(255,255,255,0.10),transparent_55%)]"
              : "bg-[radial-gradient(1000px_700px_at_50%_-10%,rgba(0,0,0,0.08),transparent_55%)]"
          )}
        />

        {isDark ? <GradientGrid /> : null}

        {/* Top bar */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-black/60 backdrop-blur supports-[backdrop-filter]:bg-black/40">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <a href="#" className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-2xl border border-white/12 bg-white/5">
                <Star className="h-4 w-4 text-white/80" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold text-white">{CONFIG.name}</div>
                <div className="text-xs text-white/60">{CONFIG.location}</div>
              </div>
            </a>

            <nav className="hidden items-center gap-1 md:flex">
              {nav.map((n) => (
                <NavLink key={n.href} href={n.href}>
                  {n.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <Button
                as="button"
                onClick={toggle}
                variant="ghost"
                className="rounded-2xl px-3 py-2"
                aria-label="Toggle theme"
                type="button"
              >
                {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
                <span className="hidden sm:inline">Theme</span>
              </Button>
              <Button
                as="button"
                onClick={() => setMobileOpen((v) => !v)}
                variant="ghost"
                className="rounded-2xl px-3 py-2 md:hidden"
                aria-label="Open menu"
                type="button"
              >
                <Layers className="h-4 w-4" />
                <span>Menu</span>
              </Button>
              <div className="hidden md:block">
                <Button href={CONFIG.ctaSecondary.href} variant="primary">
                  <Mail className="h-4 w-4" />
                  {CONFIG.ctaSecondary.label}
                </Button>
              </div>
            </div>
          </div>

          <AnimatePresence>
            {mobileOpen ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="border-t border-white/10 md:hidden"
              >
                <div className="mx-auto max-w-6xl px-6 py-3">
                  <div className="flex flex-col gap-1">
                    {nav.map((n) => (
                      <NavLink key={n.href} href={n.href} onClick={() => setMobileOpen(false)}>
                        {n.label}
                      </NavLink>
                    ))}
                    <div className="pt-2">
                      <Button href={CONFIG.ctaSecondary.href} variant="primary" className="w-full">
                        <Mail className="h-4 w-4" />
                        {CONFIG.ctaSecondary.label}
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </header>

        {/* Hero */}
        <main className="relative">
          <div className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:pt-20">
            <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <div>
                <div className="mb-5 flex flex-wrap gap-2">
                  <Pill>
                    <BadgeCheck className="mr-1 h-3.5 w-3.5" />
                    Investor · Operator
                  </Pill>
                  <Pill>
                    <MapPin className="mr-1 h-3.5 w-3.5" />
                    {CONFIG.location}
                  </Pill>
                  <Pill>
                    <Calendar className="mr-1 h-3.5 w-3.5" />
                    Long horizon
                  </Pill>
                </div>

                <motion.h1
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className="text-4xl font-semibold leading-tight text-white sm:text-5xl"
                >
                  {CONFIG.headline}
                </motion.h1>

                <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75">
                  {CONFIG.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button href={CONFIG.ctaPrimary.href} variant="primary">
                    <ArrowUpRight className="h-4 w-4" />
                    {CONFIG.ctaPrimary.label}
                  </Button>
                  <Button href={CONFIG.ctaSecondary.href} variant="ghost">
                    <Mail className="h-4 w-4" />
                    {CONFIG.ctaSecondary.label}
                  </Button>
                  <div className="h-6 w-px bg-white/10" />
                  <a
                    href={CONFIG.social.linkedin}
                    className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
                  >
                    <LinkIcon className="h-4 w-4" />
                    LinkedIn
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={CONFIG.social.instagram}
                    className="inline-flex items-center gap-2 rounded-2xl px-3 py-2 text-sm text-white/70 hover:bg-white/10 hover:text-white"
                  >
                    <LinkIcon className="h-4 w-4" />
                    Instagram
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <Card className="p-6">
                <div className="flex items-center gap-3">
                  <Avatar src={CONFIG.photo.src} alt={CONFIG.photo.alt} size={56} />
                  <div>
                    <div className="text-sm font-semibold text-white">{CONFIG.name}</div>
                    <div className="text-sm text-white/70">Building resilient systems.</div>
                  </div>
                </div>

                <div className="mt-6 grid gap-3">
                  {CONFIG.stats.map((s) => (
                    <div
                      key={s.label}
                      className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3"
                    >
                      <div className="text-xs uppercase tracking-[0.14em] text-white/60">
                        {s.label}
                      </div>
                      <div className="text-sm font-medium text-white">{s.value}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 grid gap-3">
                  {CONFIG.highlights.map((h) => {
                    const Icon = icons[h.icon] || Sparkles;
                    return (
                      <div
                        key={h.title}
                        className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4"
                      >
                        <div className="mt-0.5 grid h-9 w-9 place-items-center rounded-2xl border border-white/12 bg-white/5">
                          <Icon className="h-4 w-4 text-white/80" />
                        </div>
                        <div>
                          <div className="text-sm font-semibold text-white">{h.title}</div>
                          <div className="mt-1 text-sm leading-relaxed text-white/70">
                            {h.desc}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Card>
            </div>
          </div>

          <Divider />

          {/* Executive */}
          <Section id="executive" kicker="Public" title={CONFIG.executiveIntro.title}>
            <div className="mb-6">
              <Card className="p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar src={CONFIG.photo.src} alt={CONFIG.photo.alt} size={64} />
                    <div>
                      <div className="text-sm text-white/60">Open executive profile</div>
                      <div className="mt-1 text-xl font-semibold text-white">{CONFIG.name}</div>
                      <div className="mt-2 text-sm leading-relaxed text-white/75">
                        {CONFIG.executiveIntro.summary}
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Pill>Board</Pill>
                    <Pill>Operator</Pill>
                    <Pill>Long-horizon</Pill>
                  </div>
                </div>
              </Card>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Star className="h-4 w-4" />
                  <div className="text-sm font-semibold">Summary</div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/75">
                  {CONFIG.executiveIntro.summary}
                </p>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs uppercase tracking-[0.18em] text-white/55">Engagement</div>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {CONFIG.executiveIntro.engagement}
                  </p>
                </div>
              </Card>

              <div className="grid gap-4">
                <Card className="p-6">
                  <div className="flex items-center gap-2 text-white/80">
                    <Flame className="h-4 w-4" />
                    <div className="text-sm font-semibold">Positioning</div>
                  </div>
                  <div className="mt-4 grid gap-2">
                    {CONFIG.executiveIntro.positioning.map((x) => (
                      <div
                        key={x}
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75"
                      >
                        {x}
                      </div>
                    ))}
                  </div>
                </Card>

                <Card className="p-6">
                  <div className="flex items-center gap-2 text-white/80">
                    <Briefcase className="h-4 w-4" />
                    <div className="text-sm font-semibold">Value add</div>
                  </div>
                  <div className="mt-4 grid gap-2">
                    {CONFIG.executiveIntro.valueAdd.map((x) => (
                      <div
                        key={x}
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/75"
                      >
                        {x}
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            </div>
          </Section>

          <Divider />

          {/* About */}
          <Section id="about" kicker="Perspective" title="About">
            <div className="grid gap-6 md:grid-cols-2">
              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Flame className="h-4 w-4" />
                  <div className="text-sm font-semibold">{CONFIG.sections.aboutTitle}</div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-white/75">{CONFIG.sections.aboutBody}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  <Pill>Renewables</Pill>
                  <Pill>Clean formulation</Pill>
                  <Pill>Policy readiness</Pill>
                  <Pill>AI and forecasting</Pill>
                  <Pill>Governance</Pill>
                </div>
              </Card>

              <div className="grid gap-4">
                {CONFIG.sections.principles.map((p) => (
                  <Card key={p.title} className="p-6">
                    <div className="flex items-center justify-between">
                      <div className="text-base font-semibold text-white">{p.title}</div>
                      <div className="text-xs uppercase tracking-[0.18em] text-white/50">Principle</div>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/70">{p.desc}</p>
                  </Card>
                ))}
              </div>
            </div>
          </Section>

          <Divider />

          {/* Work */}
          <Section id="work" kicker="Selected" title="Work">
            <div className="grid gap-4">
              {CONFIG.work.map((w) => (
                <Card key={w.title} className="p-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="text-lg font-semibold text-white">{w.title}</div>
                        <Pill>{w.tag}</Pill>
                      </div>
                      <div className="mt-2 text-sm text-white/65">{w.timeframe}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {w.links?.map((l) => (
                        <Button key={l.label} href={l.href} variant="ghost" className="rounded-xl px-3 py-2">
                          {l.label}
                          <ArrowUpRight className="h-4 w-4" />
                        </Button>
                      ))}
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-white/75">{w.description}</p>
                  <div className="mt-5 grid gap-2 sm:grid-cols-3">
                    {w.impact.map((i) => (
                      <div
                        key={i}
                        className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70"
                      >
                        {i}
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </div>

            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Briefcase className="h-4 w-4" />
                  <div className="text-sm font-semibold">Advisory</div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Selective founder advisory on strategy, supply chain resilience, and governance.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Building2 className="h-4 w-4" />
                  <div className="text-sm font-semibold">Board work</div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Incentive alignment, risk reviews, capital strategy, and stakeholder clarity.
                </p>
              </Card>
              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Sparkles className="h-4 w-4" />
                  <div className="text-sm font-semibold">Brand craft</div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-white/70">
                  Premium positioning, product storytelling, and quality standards that scale.
                </p>
              </Card>
            </div>
          </Section>

          <Divider />

          {/* Writing */}
          <Section id="writing" kicker="Notes" title="Writing">
            <div className="grid gap-4 md:grid-cols-2">
              {CONFIG.writing.map((p) => (
                <a key={p.title} href={p.href} className="group">
                  <Card className="p-6 transition hover:bg-white/[0.06]">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="text-sm text-white/60">{p.date}</div>
                        <div className="mt-2 text-lg font-semibold text-white group-hover:underline">{p.title}</div>
                      </div>
                      <ArrowUpRight className="mt-1 h-4 w-4 text-white/60" />
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-white/75">{p.excerpt}</p>
                  </Card>
                </a>
              ))}
            </div>
          </Section>

          <Divider />

          {/* FAQ */}
          <Section id="faq" kicker="Details" title="FAQ">
            <div className="grid gap-4 md:grid-cols-2">
              {CONFIG.faqs.map((f) => (
                <FAQItem key={f.q} q={f.q} a={f.a} />
              ))}
            </div>
          </Section>

          <Divider />

          {/* Contact */}
          <Section id="contact" kicker="Reach" title="Contact">
            <div className="grid gap-6 md:grid-cols-[1.1fr_0.9fr]">
              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Mail className="h-4 w-4" />
                  <div className="text-sm font-semibold">Email</div>
                </div>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white">
                    {CONFIG.email}
                  </div>
                  <CopyButton text={CONFIG.email} />
                </div>
                <p className="mt-5 text-sm leading-relaxed text-white/70">
                  For introductions, partnerships, or advisory requests, include context, timeline, and what success looks like.
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  <Button href={CONFIG.social.linkedin} variant="ghost">
                    LinkedIn <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Button href={CONFIG.social.instagram} variant="ghost">
                    Instagram <ExternalLink className="h-4 w-4" />
                  </Button>
                  <Button href={CONFIG.social.x} variant="ghost">
                    X <ExternalLink className="h-4 w-4" />
                  </Button>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-2 text-white/80">
                  <Star className="h-4 w-4" />
                  <div className="text-sm font-semibold">Availability</div>
                </div>

                <div className="mt-4 grid gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/55">Best fit</div>
                    <div className="mt-2 text-sm text-white/80">
                      Clean energy, circular economy, premium consumer, and decision intelligence.
                    </div>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-4">
                    <div className="text-xs uppercase tracking-[0.18em] text-white/55">Not a match</div>
                    <div className="mt-2 text-sm text-white/80">Short-term hype cycles or unclear incentives.</div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl border border-white/10 bg-white/5 px-4 py-4">
                  <div className="flex items-center gap-2 text-white/80">
                    <MapPin className="h-4 w-4" />
                    <div className="text-sm font-medium">{CONFIG.location}</div>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-white/70">
                    I work across time zones. If something is time-sensitive, include your deadline in the first message.
                  </p>
                </div>
              </Card>
            </div>

            <footer className="mt-14 pb-14">
              <div className="mx-auto max-w-6xl px-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-white/55">
                    © {new Date().getFullYear()} {CONFIG.name}. All rights reserved.
                  </div>
                  <div className="flex items-center gap-3 text-sm text-white/60">
                    <span className="inline-flex items-center gap-2">
                      <Moon className="h-4 w-4" />
                      Dark-first
                    </span>
                    <span className="h-4 w-px bg-white/10" />
                    <span className="inline-flex items-center gap-2">
                      <Star className="h-4 w-4" />
                      Built for clarity
                    </span>
                  </div>
                </div>
              </div>
            </footer>
          </Section>
        </main>
      </div>
    </div>
  );
}
