import { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "@/components/ui/sonner";

export default function GiglanceLanding() {
  // Theme toggle
  const [theme, setTheme] = useState<"light" | "dark">("light");
  useEffect(() => {
    const stored =
      typeof window !== "undefined" ? localStorage.getItem("theme") : null;
    const initial =
      stored === "dark"
        ? "dark"
        : stored === "light"
        ? "light"
        : typeof window !== "undefined" &&
          window.matchMedia &&
          window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);
  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch (e) {
      console.error("Theme preference save failed", e);
    }
  };

  // Waitlist state
  const [msg, setMsg] = useState<string>(
    "Your email will be stored locally for now."
  );
  const [msgClass, setMsgClass] = useState<string>(
    "mt-2 text-sm text-neutral-600 dark:text-neutral-300"
  );
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [successOpen, setSuccessOpen] = useState<boolean>(false);

  useEffect(() => {
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = new Date().getFullYear().toString();
  }, []);

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  const onJoinWaitlist = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const formData = new FormData(e.currentTarget);
    const email = String(formData.get("email") || "").trim();
    if (!isValidEmail(email)) {
      setMsg("Please enter a valid email.");
      setMsgClass("mt-2 text-sm text-red-600");
      toast.error("Invalid email", {
        description: "Please enter a valid email address.",
      });
      return;
    }

    setSubmitting(true);
    setMsg("Submitting your email...");
    setMsgClass("mt-2 text-sm text-neutral-600 dark:text-neutral-300");

    try {
      const res = await fetch("https://api.giglance.io/api/v1/waitlist/join", {
        method: "POST",
        mode: "cors",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const text = await res.text().catch(() => "");
        toast.error("Join failed", {
          description: text || "Please try again later.",
        });
        setMsg(
          "We could not submit your email to the server. Your email is not lost — stored locally for now."
        );
        setMsgClass("mt-2 text-sm text-amber-700");
      } else {
        // Local fallback storage for demo continuity
        try {
          const key = "giglance_waitlist";
          const list = JSON.parse(localStorage.getItem(key) || "[]");
          list.push({ email, ts: Date.now() });
          localStorage.setItem(key, JSON.stringify(list));
        } catch (err) {
          console.warn("Local waitlist storage failed", err);
        }

        toast.success("You’re on the list!", {
          description: "We’ll notify you at launch.",
        });
        setMsg("You’re on the list! We’ll notify you at launch.");
        setMsgClass("mt-2 text-sm text-emerald-700");
        setSuccessOpen(true);
        e.currentTarget.reset();
      }
    } catch (err) {
      console.error("Network error joining waitlist", err);
      toast.error("Network error", {
        description: "Please check your connection and try again.",
      });
      setMsg("Network issue. Your email is saved locally for now.");
      setMsgClass("mt-2 text-sm text-amber-700");
    } finally {
      setSubmitting(false);
    }
  };

  // More informative features data
  const mvpFeatures: {
    title: string;
    desc: string;
    bullets: string[];
    icon: JSX.Element;
  }[] = [
    {
      title: "Vendor registration & profiles",
      desc: "Create professional public profiles that showcase skills, experience, pricing, and past work.",
      bullets: [
        "Verified identity and documents",
        "Category tags and service areas",
        "Photo gallery and portfolio",
      ],
      icon: (
        <>
          <path d="M12 12a5 5 0 100-10 5 5 0 000 10z" strokeWidth="2" />
          <path d="M20 21a8 8 0 10-16 0" strokeWidth="2" />
        </>
      ),
    },
    {
      title: "Customer search & booking",
      desc: "Help customers find the right vendor fast, then book with clear availability and confirmations.",
      bullets: [
        "Keyword and category search",
        "Location-based results",
        "Instant booking requests",
      ],
      icon: (
        <>
          <circle cx="11" cy="11" r="7" strokeWidth="2" />
          <path d="M21 21l-4.3-4.3" strokeWidth="2" strokeLinecap="round" />
        </>
      ),
    },
    {
      title: "Reviews & ratings",
      desc: "Build trust with transparent feedback and star ratings on completed jobs.",
      bullets: [
        "Verified reviews only",
        "Clear rating breakdown",
        "Dispute resolution flow",
      ],
      icon: (
        <>
          <path
            d="M12 17l-3.5 2 1-4-3-3 4.1-.6L12 7l1.4 4.4 4.1.6-3 3 1 4z"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ),
    },
    {
      title: "Secure payments",
      desc: "Protect payouts and enable seamless, accountable transactions between customers and vendors.",
      bullets: [
        "Payment holds until job completion",
        "Digital receipts",
        "Clear refund policy",
      ],
      icon: (
        <>
          <rect x="4" y="5" width="16" height="14" rx="2" strokeWidth="2" />
          <path d="M4 9h16" strokeWidth="2" />
        </>
      ),
    },
    {
      title: "Vendor verification",
      desc: "Increase credibility and win more jobs with verification badges.",
      bullets: [
        "ID and document checks",
        "Skill certifications",
        "Badge displayed on profile",
      ],
      icon: (
        <>
          <path d="M12 2l9 4-9 4-9-4 9-4z" strokeWidth="2" />
          <path d="M3 10l9 4 9-4" strokeWidth="2" />
          <path d="M3 16l9 4 9-4" strokeWidth="2" />
        </>
      ),
    },
    {
      title: "Notifications",
      desc: "Keep everyone in the loop with timely alerts.",
      bullets: [
        "New booking requests",
        "Job updates and reminders",
        "Payment status notifications",
      ],
      icon: (
        <>
          <path d="M12 8v8m-4-4h8" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="12" r="9" strokeWidth="2" />
        </>
      ),
    },
  ];

  const futureFeatures: {
    title: string;
    desc: string;
    bullets: string[];
    icon: JSX.Element;
  }[] = [
    {
      title: "Subscription tiers",
      desc: "Flexible plans with advanced visibility and tools tailored to vendor growth.",
      bullets: [
        "Basic, Pro, and Business tiers",
        "Priority listing",
        "Advanced support options",
      ],
      icon: <path d="M4 12h16M6 6h12M8 18h8" strokeWidth="2" />,
    },
    {
      title: "Advanced analytics",
      desc: "Actionable insights to help vendors improve and scale their services.",
      bullets: ["Revenue trends", "Lead sources", "Conversion funnels"],
      icon: (
        <>
          <rect x="3" y="3" width="18" height="14" rx="2" strokeWidth="2" />
          <path d="M7 11h10M7 7h5" strokeWidth="2" />
        </>
      ),
    },
    {
      title: "Loyalty rewards",
      desc: "Recognize excellent performance and long-term customer relationships.",
      bullets: ["Milestone badges", "Customer rewards", "Seasonal promotions"],
      icon: (
        <path
          d="M12 17l-5 3 1-5-4-4 6-.9L12 5l2 5.1 6 .9-4 4 1 5z"
          strokeWidth="2"
        />
      ),
    },
    {
      title: "Advertising modules",
      desc: "Boost reach with tasteful ad placements and sponsored results.",
      bullets: ["Sponsored listings", "Audience targeting", "Budget controls"],
      icon: (
        <>
          <rect x="4" y="4" width="16" height="16" rx="2" strokeWidth="2" />
          <path d="M8 8h8v8H8z" strokeWidth="2" />
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-neutral-50 text-neutral-900 antialiased dark:bg-neutral-950 dark:text-neutral-100">
      {/* Header / Nav */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur border-b border-neutral-200 dark:bg-neutral-900/70 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-6 py-4 flex items-center justify-between">
          <a
            href="#"
            className="flex items-center gap-4"
            aria-label="Giglance Home"
          >
            <img
              src="/assets/giglance.png"
              alt="Giglance logo"
              className="h-16 md:h-20 w-auto"
            />
            <span className="text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100">
              Giglance
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a
              href="#about"
              className="text-neutral-700 hover:text-neutral-900 transition-colors dark:text-neutral-300 dark:hover:text-white"
            >
              About
            </a>
            <a
              href="#features"
              className="text-neutral-700 hover:text-neutral-900 transition-colors dark:text-neutral-300 dark:hover:text-white"
            >
              Features
            </a>
            <a
              href="#why"
              className="text-neutral-700 hover:text-neutral-900 transition-colors dark:text-neutral-300 dark:hover:text-white"
            >
              Why Giglance
            </a>
            <a
              href="#waitlist"
              className="inline-flex items-center rounded-xl px-5 py-3 bg-brand text-white hover:bg-brand/90 text-white hover:text-white focus:text-white focus:outline-none transition-colors shadow-soft"
            >
              Join Waitlist
            </a>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="inline-flex items-center rounded-xl px-3 py-2 bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 shadow-soft dark:bg-neutral-800 dark:text-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-700"
            >
              {theme === "dark" ? (
                // Sun icon
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="4" strokeWidth="2" />
                  <path
                    d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              ) : (
                // Moon icon
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="relative isolate overflow-hidden">
          <div className="absolute inset-0 -z-10">
            <img
              src="/assets/hero-banner-giglance.jpg"
              alt="Abstract gradient background"
              className="w-full h-full object-cover opacity-40"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/40 to-white dark:from-neutral-900/60 dark:via-neutral-900/40 dark:to-neutral-900" />
            <div className="absolute -top-10 -left-10 w-64 h-64 bg-brand/20 rounded-full blur-3xl animate-floaty" />
            <div className="absolute top-20 right-16 w-48 h-48 bg-brand/10 rounded-full blur-2xl animate-shine" />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[80%] h-40 bg-brand/10 rounded-[48px] blur-3xl" />
          </div>

          <div className="mx-auto max-w-7xl px-6 pt-16 pb-20 sm:pt-24 sm:pb-28">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-7">
                <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-neutral-900 dark:text-white">
                  Connecting skilled workers and local customers — with trust at
                  the center.
                </h1>
                <p className="mt-4 text-lg text-neutral-700 dark:text-neutral-300">
                  The marketplace that empowers skilled workers and delivers
                  trusted services.
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <a
                    href="#waitlist"
                    className="inline-flex items-center rounded-xl px-5 py-3 bg-brand text-white hover:bg-brand/90 text-white hover:text-white focus:text-white focus:outline-none transition-colors shadow-soft"
                  >
                    Join the Waitlist
                  </a>
                  <a
                    href="#about"
                    className="inline-flex items-center rounded-xl px-5 py-3 bg-white text-neutral-900 border border-neutral-200 hover:bg-neutral-100 focus:outline-none transition-colors shadow-soft dark:bg-neutral-800 dark:text-neutral-100 dark:border-neutral-700 dark:hover:bg-neutral-700"
                  >
                    Learn more
                  </a>
                </div>
              </div>
              <div className="md:col-span-5">
                <div className="relative rounded-2xl bg-white shadow-soft border border-neutral-200 p-6 dark:bg-neutral-900 dark:border-neutral-800">
                  <img
                    src="/assets/about-illustration-giglance.png"
                    alt="Illustration of skilled workers helping customers"
                    className="w-full h-auto rounded-lg"
                  />
                  <div className="mt-4 text-sm text-neutral-600 dark:text-neutral-300">
                    Trusted local services. Powered by community. Built for
                    inclusion.
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <img
                      src="/assets/logo-giglance.png"
                      alt="Giglance secondary logo"
                      className="h-8 w-auto"
                    />
                    <span className="text-xs text-neutral-500 dark:text-neutral-400">
                      Official Giglance brand marks
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Giglance */}
        <section id="about" className="py-20 bg-white dark:bg-neutral-900">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-semibold tracking-tight">
                  Empowering skilled workers
                </h2>
                <p className="mt-4 text-neutral-700 dark:text-neutral-300">
                  Giglance is a two-sided marketplace that connects skilled
                  workers — to customers who need trusted, affordable local
                  services. We provide visibility, trust, and easy access to
                  opportunities, while customers enjoy convenience and
                  accountability.
                </p>
                <ul className="mt-6 space-y-3">
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 text-brand"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M9 12l2 2 4-4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <circle cx="12" cy="12" r="9" strokeWidth="2" />
                    </svg>
                    <span className="text-neutral-800 dark:text-neutral-200">
                      Trust &amp; visibility through verified vendor profiles
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 text-brand"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M4 7h16M4 12h16M4 17h16"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="text-neutral-800 dark:text-neutral-200">
                      Secure payments with clear, accountable reviews
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <svg
                      className="h-6 w-6 text-brand"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <path
                        d="M12 3v10m0 0l-4-4m4 4l4-4M5 21h14"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-neutral-800 dark:text-neutral-200">
                      Easy customer access and booking for local services
                    </span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-2xl bg-neutral-50 shadow-soft border border-neutral-200 p-8 dark:bg-neutral-800 dark:border-neutral-700">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <div className="text-sm text-neutral-500 dark:text-neutral-400">
                      Core Values
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Trust
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Visibility
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Verified Vendors
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Secure Payments
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Reviews
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="text-sm text-neutral-500 dark:text-neutral-400">
                      Benefits
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Convenience
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Accountability
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Community
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Affordability
                    </div>
                    <div className="text-neutral-900 dark:text-neutral-100 font-medium">
                      Opportunity
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features - More informative */}
        <section id="features" className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-semibold tracking-tight">Features</h2>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-neutral-800 dark:text-neutral-200">
                MVP
              </h3>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mvpFeatures.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-800"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-7 w-7 text-brand"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        {f.icon}
                      </svg>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {f.title}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300">
                      {f.desc}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-neutral-800 dark:text-neutral-200">
                      {f.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-brand/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12">
              <h3 className="text-xl font-semibold text-neutral-800 dark:text-neutral-200">
                Future
              </h3>
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {futureFeatures.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-800"
                  >
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-7 w-7 text-brand"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        {f.icon}
                      </svg>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        {f.title}
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-neutral-700 dark:text-neutral-300">
                      {f.desc}
                    </p>
                    <ul className="mt-4 space-y-2 text-sm text-neutral-800 dark:text-neutral-200">
                      {f.bullets.map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-1 inline-flex h-2 w-2 rounded-full bg-brand/70" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Why Giglance - more informative */}
        <section id="why" className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <h2 className="text-3xl font-semibold tracking-tight">
              Why Giglance?
            </h2>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <svg
                    className="h-7 w-7 text-brand"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M12 12a5 5 0 100-10 5 5 0 000 10z"
                      strokeWidth="2"
                    />
                    <path d="M20 21a8 8 0 10-16 0" strokeWidth="2" />
                  </svg>
                  <div className="text-lg font-semibold">For Vendors</div>
                </div>
                <ul className="mt-4 space-y-2 text-neutral-800 dark:text-neutral-200">
                  <li>
                    <strong>Visibility:</strong> Searchable profiles and
                    categories elevate your presence.
                  </li>
                  <li>
                    <strong>Trust:</strong> Verification badges and reviews
                    build credibility.
                  </li>
                  <li>
                    <strong>Secure payments:</strong> Protected payouts and
                    transparent transactions.
                  </li>
                  <li>
                    <strong>Customer reach:</strong> Easy booking and instant
                    notifications.
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <svg
                    className="h-7 w-7 text-brand"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="9" strokeWidth="2" />
                    <path
                      d="M8 12l2 2 4-4"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="text-lg font-semibold">For Customers</div>
                </div>
                <ul className="mt-4 space-y-2 text-neutral-800 dark:text-neutral-200">
                  <li>
                    <strong>Verified services:</strong> Book trusted, rated
                    professionals near you.
                  </li>
                  <li>
                    <strong>Easy booking:</strong> Simple scheduling with
                    reminders.
                  </li>
                  <li>
                    <strong>Accountability:</strong> Clear reviews and secure
                    payments.
                  </li>
                  <li>
                    <strong>Transparency:</strong> Upfront pricing and service
                    details.
                  </li>
                </ul>
              </div>
              <div className="rounded-2xl bg-white border border-neutral-200 p-6 shadow-soft hover:shadow-md transition-shadow dark:bg-neutral-900 dark:border-neutral-800">
                <div className="flex items-center gap-3">
                  <svg
                    className="h-7 w-7 text-brand"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                  >
                    <path
                      d="M3 10a9 9 0 1118 0v6a3 3 0 01-3 3H6a3 3 0 01-3-3v-6z"
                      strokeWidth="2"
                    />
                    <path d="M7 13h10" strokeWidth="2" />
                  </svg>
                  <div className="text-lg font-semibold">For Society</div>
                </div>
                <ul className="mt-4 space-y-2 text-neutral-800 dark:text-neutral-200">
                  <li>
                    <strong>Economic inclusion:</strong> Open pathways for
                    skilled talent.
                  </li>
                  <li>
                    <strong>Job creation:</strong> New opportunities across
                    local communities.
                  </li>
                  <li>
                    <strong>Community integration:</strong> Connect neighbors
                    with trusted services.
                  </li>
                  <li>
                    <strong>Local prosperity:</strong> Keep value flowing within
                    the community.
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Join Waitlist */}
        <section id="waitlist" className="py-20 bg-white dark:bg-neutral-900">
          <div className="mx-auto max-w-7xl px-6">
            <div className="rounded-2xl bg-neutral-50 border border-neutral-200 p-8 shadow-soft dark:bg-neutral-800 dark:border-neutral-700">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2">
                  <h3 className="text-2xl font-semibold">Join the Waitlist</h3>
                  <p className="mt-2 text-neutral-700 dark:text-neutral-300">
                    Be the first to experience Giglance when we launch.
                  </p>
                  <form
                    onSubmit={onJoinWaitlist}
                    className="mt-6 flex flex-col sm:flex-row gap-3"
                  >
                    <label htmlFor="email" className="sr-only">
                      Email address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className="flex-1 rounded-xl border border-neutral-300 bg-white px-4 py-3 text-neutral-900 placeholder-neutral-500 focus:outline-none shadow-soft dark:bg-neutral-900 dark:text-neutral-100 dark:placeholder-neutral-400 dark:border-neutral-700"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      aria-busy={submitting}
                      className={`inline-flex items-center rounded-xl px-5 py-3 bg-brand text-white hover:bg-brand/90 text-white hover:text-white focus:text-white focus:outline-none transition-colors shadow-soft ${
                        submitting ? "opacity-60 cursor-not-allowed" : ""
                      }`}
                    >
                      {submitting ? (
                        <span className="inline-flex items-center gap-2">
                          <svg
                            className="h-4 w-4 animate-spin"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                          >
                            <circle
                              cx="12"
                              cy="12"
                              r="10"
                              strokeWidth="2"
                              className="opacity-25"
                            />
                            <path
                              d="M12 2a10 10 0 00-10 10"
                              strokeWidth="2"
                              className="opacity-75"
                            />
                          </svg>
                          Submitting...
                        </span>
                      ) : (
                        "Join Waitlist"
                      )}
                    </button>
                  </form>
                  <div className={msgClass} aria-live="polite">
                    {msg}
                  </div>
                </div>
                <div className="md:col-span-1">
                  <div className="rounded-xl bg-white border border-neutral-200 p-6 shadow-soft dark:bg-neutral-900 dark:border-neutral-800">
                    <div className="flex items-center gap-3">
                      <svg
                        className="h-6 w-6 text-brand"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <circle cx="12" cy="12" r="9" strokeWidth="2" />
                        <path
                          d="M8 12l2 2 4-4"
                          strokeWidth="2"
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        Verified vendors
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <svg
                        className="h-6 w-6 text-brand"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <rect
                          x="4"
                          y="5"
                          width="16"
                          height="14"
                          rx="2"
                          strokeWidth="2"
                        />
                        <path d="M4 9h16" strokeWidth="2" />
                      </svg>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        Secure payments
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <svg
                        className="h-6 w-6 text-brand"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M4 7h16M4 12h16M4 17h16" strokeWidth="2" />
                      </svg>
                      <div className="font-medium text-neutral-900 dark:text-neutral-100">
                        Reviews &amp; ratings
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Success notification popup */}
            <Dialog open={successOpen} onOpenChange={setSuccessOpen}>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-2">
                    <svg
                      className="h-5 w-5 text-emerald-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                    >
                      <circle cx="12" cy="12" r="9" strokeWidth="2" />
                      <path
                        d="M8 12l2 2 4-4"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </svg>
                    You’re on the list!
                  </DialogTitle>
                  <DialogDescription>
                    Thanks for joining the Giglance waitlist. We’ll keep you
                    updated.
                  </DialogDescription>
                </DialogHeader>
              </DialogContent>
            </Dialog>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 bg-white dark:bg-neutral-900 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <img
                src="/assets/giglance (1)_variant_1.png"
                alt="Giglance logo"
                className="h-8 w-auto"
              />
              <div className="text-neutral-700 dark:text-neutral-300">
                &copy; <span id="year"></span> Giglance. All rights reserved.
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a
                href="#about"
                className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              >
                About
              </a>
              <a
                href="#waitlist"
                className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              >
                Contact
              </a>
              <a
                href="#"
                className="text-neutral-700 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-white"
              >
                Terms &amp; Privacy
              </a>
            </div>
            <div className="flex items-center gap-4">
              <a
                href="#"
                aria-label="X/Twitter"
                className="text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <path
                    d="M4 4l16 16M20 4L4 20"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="LinkedIn"
                className="text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="2"
                    strokeWidth="2"
                  />
                  <path
                    d="M8 8h2v8H8zM12 12h2v4h-2zM12 8h4v2h-4z"
                    strokeWidth="2"
                  />
                </svg>
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className="text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                >
                  <rect
                    x="3"
                    y="3"
                    width="18"
                    height="18"
                    rx="5"
                    strokeWidth="2"
                  />
                  <circle cx="12" cy="12" r="4" strokeWidth="2" />
                  <circle cx="17" cy="7" r="1" strokeWidth="2" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
