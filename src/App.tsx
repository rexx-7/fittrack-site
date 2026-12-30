
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Check,
  ChevronDown,
  Dumbbell,
  Flame,
  HeartPulse,
  Menu,
  Smartphone,
  Target,
  TrendingUp,
  Utensils,
  X,
  Zap,
  ShieldCheck,
  Apple,
} from "lucide-react";

const socialLinks = [
  { name: "GitHub", label: "GH", url: "https://github.com/rexx-7" },
  { name: "Instagram", label: "IG", url: "https://instagram.com/_.rex7._" },
  { name: "X", label: "𝕏", url: "https://x.com/@BhaumikKurrey" },
  { name: "LinkedIn", label: "in", url: "https://linkedin.com/in/BhaumikKurrey" },
];

const downloadLinks = {
  android: "",
  ios: "",
};

const features = [
  {
    icon: Dumbbell,
    title: "Smart Workout Tracking",
    description:
      "Track your exercises, sets, reps and weights. Keep your training organized and monitor your progress.",
    number: "01",
  },
  {
    icon: Utensils,
    title: "Nutrition Tracking",
    description:
      "Monitor your daily calories, protein, carbohydrates and fats to stay on track with your goals.",
    number: "02",
  },
  {
    icon: BrainCircuit,
    title: "AI Fitness Assistant",
    description:
      "Get intelligent fitness and nutrition guidance to help you make better decisions.",
    number: "03",
  },
  {
    icon: TrendingUp,
    title: "Progress Analytics",
    description:
      "Visualize your fitness journey with progress tracking and useful performance insights.",
    number: "04",
  },
  {
    icon: Target,
    title: "Personalized Goals",
    description:
      "Set fitness targets and build a routine around your personal training objectives.",
    number: "05",
  },
  {
    icon: HeartPulse,
    title: "Daily Wellness",
    description:
      "Keep an eye on important daily habits and stay consistent with your fitness journey.",
    number: "06",
  },
];

const steps = [
  {
    number: "01",
    title: "Set your goals",
    description:
      "Start by defining your fitness goals and personal preferences.",
  },
  {
    number: "02",
    title: "Track your routine",
    description:
      "Record workouts, nutrition and daily fitness activities.",
  },
  {
    number: "03",
    title: "Monitor progress",
    description:
      "Review your progress and keep improving with every session.",
  },
];

const faqs = [
  {
    question: "What is FitTrack AI?",
    answer:
      "FitTrack AI is a fitness tracking application designed to help you organize workouts, monitor nutrition and follow your fitness progress.",
  },
  {
    question: "Is FitTrack AI free?",
    answer:
      "FitTrack AI is being developed with accessibility in mind. Availability and pricing details will be announced with the app release.",
  },
  {
    question: "Can I track my workouts?",
    answer:
      "Yes. FitTrack AI is designed to help you record your exercises and keep your workout routine organized.",
  },
  {
    question: "Can I track my daily nutrition?",
    answer:
      "The nutrition tracking experience helps you monitor your daily food intake and macronutrients.",
  },
  {
    question: "Is FitTrack AI available on iOS?",
    answer:
      "iOS availability will be announced when the app is ready for release on the Apple App Store.",
  },
];

function Logo({ size = "normal" }: { size?: "normal" | "large" }) {
  return (
    <img
      src="/fittrack-logo.webp"
      alt="FitTrack AI logo"
      className={
        size === "large"
          ? "h-16 w-16 rounded-2xl object-cover"
          : "h-10 w-10 rounded-xl object-cover"
      }
    />
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto mb-16 max-w-2xl text-center">
      <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-lime-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-base leading-7 text-zinc-400 sm:text-lg">
        {description}
      </p>
    </div>
  );
}

function DashboardPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 35 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative mx-auto w-full max-w-[510px]"
    >
      <div className="absolute -inset-8 rounded-full bg-lime-400/10 blur-[90px]" />

      <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#151922] p-5 shadow-2xl sm:p-7">
        <div className="mb-7 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Logo />
            <div>
              <p className="font-bold text-white">FitTrack AI</p>
              <p className="text-xs text-zinc-500">Your fitness dashboard</p>
            </div>
          </div>
          <div className="rounded-full border border-lime-400/20 bg-lime-400/10 px-3 py-1 text-xs text-lime-400">
            Today
          </div>
        </div>

        <div className="mb-5 rounded-2xl border border-white/5 bg-[#0d1016] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm text-zinc-400">Daily calories</p>
              <h3 className="mt-1 text-3xl font-bold text-white">
                1,850
                <span className="ml-1 text-sm font-normal text-zinc-500">
                  / 2,500 kcal
                </span>
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-lime-400/10 text-lime-400">
              <Flame size={24} />
            </div>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-zinc-800">
            <div className="h-full w-[74%] rounded-full bg-lime-400" />
          </div>
          <p className="mt-2 text-xs text-zinc-500">
            Daily calorie goal preview
          </p>
        </div>

        <div className="mb-5 grid grid-cols-3 gap-3">
          {[
            { label: "Protein", value: "85g", color: "bg-lime-400" },
            { label: "Carbs", value: "190g", color: "bg-blue-400" },
            { label: "Fats", value: "55g", color: "bg-orange-400" },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-white/5 bg-[#0d1016] p-3"
            >
              <div className={`mb-3 h-1 w-7 rounded-full ${item.color}`} />
              <p className="text-lg font-bold text-white">{item.value}</p>
              <p className="mt-1 text-xs text-zinc-500">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-white/5 bg-[#0d1016] p-5">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-sm font-semibold text-white">
                Today's workout
              </p>
              <p className="mt-1 text-xs text-zinc-500">
                Your training session
              </p>
            </div>
            <Dumbbell className="text-lime-400" size={22} />
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-[#191e28] p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-lime-400/10 text-lime-400">
              <Activity size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-white">
                Workout tracking
              </p>
              <p className="text-xs text-zinc-500">
                Record your exercises and sets
              </p>
            </div>
            <Check size={18} className="text-lime-400" />
          </div>
        </div>

        <p className="mt-4 text-center text-[10px] text-zinc-600">
          Illustrative dashboard preview
        </p>
      </div>
    </motion.div>
  );
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How it works", href: "#how-it-works" },
    { name: "About", href: "#about" },
    { name: "FAQ", href: "#faq" },
  ];

  const closeMenu = () => setMobileMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-[#0b0d12] text-white">
      {/* NAVBAR */}
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-[#0b0d12]/85 backdrop-blur-xl">
        <div className="section-container flex h-20 items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <Logo />
            <span className="text-xl font-extrabold tracking-tight">
              FitTrack<span className="text-lime-400"> AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-zinc-400 transition hover:text-lime-400"
              >
                {link.name}
              </a>
            ))}
          </nav>

          <a
            href="#download"
            className="hidden items-center gap-2 rounded-full bg-lime-400 px-5 py-3 text-sm font-bold text-black transition hover:bg-lime-300 md:flex"
          >
            Get the app <ArrowUpRight size={17} />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="rounded-lg border border-white/10 p-2 md:hidden"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden border-t border-white/5 bg-[#11141b] md:hidden"
            >
              <div className="section-container flex flex-col gap-5 py-6">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={closeMenu}
                    className="text-sm text-zinc-300"
                  >
                    {link.name}
                  </a>
                ))}
                <a
                  href="#download"
                  onClick={closeMenu}
                  className="rounded-xl bg-lime-400 px-5 py-3 text-center font-bold text-black"
                >
                  Get the app
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* HERO */}
      <section id="home" className="grid-bg relative min-h-screen pt-32 sm:pt-40">
        <div className="section-container grid items-center gap-16 pb-24 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/5 px-4 py-2 text-xs font-semibold text-lime-400">
              <Zap size={14} />
              YOUR FITNESS JOURNEY, UPGRADED
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              Train smarter.
              <br />
              Eat better.
              <br />
              <span className="text-lime-400">Become stronger.</span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-zinc-400 sm:text-lg">
              Your fitness journey deserves more than guesswork. Track your
              workouts, monitor nutrition and stay focused on your goals with
              FitTrack AI.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#download"
                className="group flex items-center gap-3 rounded-full bg-lime-400 px-7 py-4 font-bold text-black transition hover:bg-lime-300"
              >
                Explore the app
                <ArrowRight
                  size={19}
                  className="transition group-hover:translate-x-1"
                />
              </a>

              <a
                href="#features"
                className="flex items-center gap-2 rounded-full border border-white/10 px-7 py-4 font-semibold text-white transition hover:border-lime-400/40 hover:text-lime-400"
              >
                Discover features
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-white/10 pt-7">
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <ShieldCheck size={18} className="text-lime-400" />
                Fitness focused
              </div>
              <div className="flex items-center gap-2 text-sm text-zinc-400">
                <Activity size={18} className="text-lime-400" />
                Track your progress
              </div>
            </div>
          </motion.div>

          <DashboardPreview />
        </div>

        <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-lime-400/30 to-transparent" />
      </section>

      {/* FEATURES */}
      <section id="features" className="section-container py-28">
        <SectionHeading
          eyebrow="Everything in one place"
          title="Your fitness. Your way."
          description="Build consistency, understand your progress and make every workout count with tools designed for your fitness journey."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="group rounded-2xl border border-white/5 bg-[#12161e] p-7 transition duration-300 hover:-translate-y-1 hover:border-lime-400/30"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-lime-400/10 text-lime-400 transition group-hover:bg-lime-400 group-hover:text-black">
                    <Icon size={23} />
                  </div>
                  <span className="text-sm font-semibold text-zinc-700">
                    {feature.number}
                  </span>
                </div>

                <h3 className="mb-3 text-xl font-bold text-white">
                  {feature.title}
                </h3>
                <p className="text-sm leading-7 text-zinc-400">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="border-y border-white/5 bg-[#10131a] py-28"
      >
        <div className="section-container">
          <SectionHeading
            eyebrow="Simple by design"
            title="A better routine starts here."
            description="Make your fitness journey easier to understand and simpler to manage."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                className="relative rounded-2xl border border-white/5 bg-[#151922] p-8"
              >
                <span className="text-5xl font-black text-lime-400/20">
                  {step.number}
                </span>
                <h3 className="mt-7 text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">
                  {step.description}
                </p>
                {index !== 2 && (
                  <ArrowRight
                    className="absolute right-7 top-9 hidden text-lime-400/50 md:block"
                    size={22}
                  />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section-container py-28">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#141923] p-8 sm:p-12">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lime-400/10 blur-3xl" />

              <div className="relative">
                <Logo size="large" />

                <p className="mt-8 text-sm font-bold uppercase tracking-widest text-lime-400">
                  The FitTrack philosophy
                </p>
                <h3 className="mt-5 text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Progress is built one day at a time.
                </h3>
                <p className="mt-5 leading-8 text-zinc-400">
                  Fitness isn't about being perfect. It's about showing up,
                  staying consistent and making small improvements every day.
                </p>

                <div className="mt-9 flex items-center gap-3 border-t border-white/10 pt-7">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-lime-400/10 text-lime-400">
                    <Target size={21} />
                  </div>
                  <div>
                    <p className="font-semibold text-white">
                      Built around your goals
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Your journey. Your progress.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <p className="mb-4 text-sm font-bold uppercase tracking-[0.2em] text-lime-400">
              About FitTrack AI
            </p>

            <h2 className="text-3xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              More than tracking.
              <span className="text-lime-400"> A smarter approach.</span>
            </h2>

            <p className="mt-7 leading-8 text-zinc-400">
              FitTrack AI is designed to bring important parts of your fitness
              routine together. From workout organization to nutrition
              monitoring, the goal is to make your progress easier to follow.
            </p>

            <p className="mt-5 leading-8 text-zinc-400">
              Whether you're starting out or working towards your next
              milestone, FitTrack AI helps you stay connected to your goals.
            </p>

            <a
              href="#download"
              className="mt-9 inline-flex items-center gap-2 font-bold text-lime-400 transition hover:gap-4"
            >
              Start your journey <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-white/5 bg-[#10131a] py-28">
        <div className="section-container max-w-3xl">
          <SectionHeading
            eyebrow="Got questions?"
            title="Frequently asked questions."
            description="A few things you might want to know about FitTrack AI."
          />

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className="overflow-hidden rounded-xl border border-white/5 bg-[#151922]"
              >
                <button
                  onClick={() =>
                    setActiveFaq(activeFaq === index ? null : index)
                  }
                  className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left"
                >
                  <span className="font-semibold text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    size={20}
                    className={`shrink-0 text-lime-400 transition-transform ${
                      activeFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {activeFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-6 text-sm leading-7 text-zinc-400">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOWNLOAD */}
      <section id="download" className="section-container py-28">
        <div className="relative overflow-hidden rounded-3xl border border-lime-400/20 bg-[#141a19] px-6 py-16 text-center sm:px-12 sm:py-20">
          <div className="absolute left-1/2 top-0 h-64 w-64 -translate-x-1/2 rounded-full bg-lime-400/10 blur-[90px]" />

          <div className="relative mx-auto max-w-2xl">
            <Logo size="large" />

            <p className="mb-4 mt-7 text-sm font-bold uppercase tracking-[0.2em] text-lime-400">
              Your next chapter starts now
            </p>

            <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              Ready to take control of your fitness?
            </h2>

            <p className="mx-auto mt-6 max-w-xl leading-8 text-zinc-400">
              Get ready to organize your workouts, monitor your nutrition and
              move closer to your fitness goals with FitTrack AI.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
              <a
                href={downloadLinks.android || undefined}
                target={downloadLinks.android ? "_blank" : undefined}
                rel={downloadLinks.android ? "noreferrer" : undefined}
                aria-disabled={!downloadLinks.android}
                onClick={(event) => {
                  if (!downloadLinks.android) event.preventDefault();
                }}
                className={`flex items-center justify-center gap-3 rounded-full px-7 py-4 font-bold transition ${
                  downloadLinks.android
                    ? "bg-lime-400 text-black hover:bg-lime-300"
                    : "cursor-not-allowed border border-lime-400/20 bg-lime-400/10 text-lime-400"
                }`}
              >
                <Smartphone size={20} />
                Android
                {downloadLinks.android ? (
                  <ArrowUpRight size={17} />
                ) : (
                  <span className="text-xs font-medium">Coming Soon</span>
                )}
              </a>

              <a
                href={downloadLinks.ios || undefined}
                target={downloadLinks.ios ? "_blank" : undefined}
                rel={downloadLinks.ios ? "noreferrer" : undefined}
                aria-disabled={!downloadLinks.ios}
                onClick={(event) => {
                  if (!downloadLinks.ios) event.preventDefault();
                }}
                className={`flex items-center justify-center gap-3 rounded-full border px-7 py-4 font-bold transition ${
                  downloadLinks.ios
                    ? "border-white/15 text-white hover:border-lime-400 hover:text-lime-400"
                    : "cursor-not-allowed border-white/10 text-zinc-400"
                }`}
              >
                <Apple size={20} />
                iPhone / iOS
                {downloadLinks.ios ? (
                  <ArrowUpRight size={17} />
                ) : (
                  <span className="text-xs font-medium">Coming Soon</span>
                )}
              </a>
            </div>

            <p className="mt-5 text-xs text-zinc-500">
              Download links will be activated when the apps are available.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/5 bg-[#080a0f]">
        <div className="section-container py-12">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <a href="#home" className="inline-flex items-center gap-3">
                <Logo />
                <span className="text-xl font-extrabold">
                  FitTrack<span className="text-lime-400"> AI</span>
                </span>
              </a>

              <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-500">
                A smarter way to organize your fitness journey. Train
                consistently, track your progress and keep moving forward.
              </p>
            </div>

            <div className="md:justify-self-end">
              <h3 className="mb-5 font-bold text-white">Connect with us</h3>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-sm font-bold text-zinc-400 transition hover:border-lime-400/40 hover:bg-lime-400/10 hover:text-lime-400"
                  >
                    {social.label}
                  </a>
                ))}
              </div>

              <p className="mt-4 text-xs text-zinc-600">
                Replace the placeholder profile URLs with your actual accounts.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/5 pt-7 text-xs text-zinc-600 sm:flex-row">
            <p>
              © {new Date().getFullYear()} FitTrack AI. All rights reserved.
            </p>
            <a href="#home" className="transition hover:text-lime-400">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
