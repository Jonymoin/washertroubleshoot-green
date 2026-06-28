import { useState, useEffect, useRef } from "react";

// Google Ads conversion tracking helper
function fireConversion() {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "conversion", {
      send_to: "AW-17619132152/conversion",
    });
  }
}

function useFI(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setTimeout(() => el.classList.add("in"), delay);
          obs.disconnect();
        }
      },
      { threshold: 0.07 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

const PROBLEMS = [
  { icon: "💧", title: "Water Leaking",     desc: "Leaks from drum, door seal, or pipe connections fixed fast before floor damage spreads.", bg: "bg-blue-500/10",   border: "border-blue-500/30",   tc: "text-blue-300" },
  { icon: "🔄", title: "Not Spinning",      desc: "Drive belt, motor board, or lid switch faults diagnosed and replaced on the spot.",      bg: "bg-emerald-500/10", border: "border-emerald-500/30", tc: "text-emerald-300" },
  { icon: "🚿", title: "Poor Drainage",     desc: "Blocked pumps, kinked hoses, and clogged filters cleared so water exits completely.",    bg: "bg-violet-500/10",  border: "border-violet-500/30",  tc: "text-violet-300" },
  { icon: "📳", title: "Vibrating / Noisy", desc: "Drum bearing, shock absorber, and levelling issues fixed to eliminate loud banging.",    bg: "bg-orange-500/10",  border: "border-orange-500/30",  tc: "text-orange-300" },
  { icon: "❌", title: "Won't Power On",    desc: "Control board, door latch, and fuse problems traced and resolved with genuine parts.",   bg: "bg-red-500/10",     border: "border-red-500/30",     tc: "text-red-300" },
  { icon: "🌡️", title: "Not Heating",       desc: "Faulty heating elements and thermostats swapped out for proper hot-wash cycles.",        bg: "bg-rose-500/10",    border: "border-rose-500/30",    tc: "text-rose-300" },
  { icon: "💻", title: "Error Codes",       desc: "All major brand fault codes (F, E, H series) interpreted and cleared on the spot.",     bg: "bg-sky-500/10",     border: "border-sky-500/30",     tc: "text-sky-300" },
  { icon: "👃", title: "Bad Odour",         desc: "Deep drum and seal decontamination removes mould, bacteria, and detergent build-up.",   bg: "bg-lime-500/10",    border: "border-lime-500/30",    tc: "text-lime-300" },
];

const FEATURES = [
  { icon: "⚡", label: "Same-Day Service",    detail: "Most jobs completed within 4 hours of your call.",          g: "from-amber-400 to-orange-500" },
  { icon: "🛡️", label: "30-Day Warranty",    detail: "Repair breaks again? We fix it free. No fine print.",        g: "from-emerald-400 to-teal-600" },
  { icon: "💰", label: "Transparent Pricing", detail: "Upfront quote before work begins. Zero hidden fees.",        g: "from-green-400 to-green-600" },
  { icon: "🔧", label: "OEM Parts Only",      detail: "Genuine manufacturer parts so repairs last longer.",         g: "from-blue-400 to-sky-500" },
  { icon: "🏠", label: "Doorstep Repair",     detail: "Our tech comes to you — no lugging machines anywhere.",     g: "from-violet-400 to-purple-600" },
  { icon: "📞", label: "24/7 Helpline",       detail: "Call or WhatsApp anytime — emergency slots available.",      g: "from-pink-400 to-rose-600" },
];

const STEPS = [
  { n: "01", title: "Call / WhatsApp", desc: "Describe your issue, get an instant estimate.", icon: "📞", alt: true },
  { n: "02", title: "Tech Arrives",    desc: "We arrive at your time, often the same day.",   icon: "🚗", alt: false },
  { n: "03", title: "Diagnose & Fix",  desc: "Full diagnosis, clear quote, repair on the spot.", icon: "🔧", alt: true },
  { n: "04", title: "30-Day Cover",    desc: "Walk away confident — repair fully warranted.", icon: "🛡️", alt: false },
];

const BRANDS = [
  { n: "Samsung",   c: "text-blue-300",   bg: "bg-blue-500/10",    b: "border-blue-500/30" },
  { n: "LG",        c: "text-red-300",    bg: "bg-red-500/10",     b: "border-red-500/30" },
  { n: "Bosch",     c: "text-violet-300", bg: "bg-violet-500/10",  b: "border-violet-500/30" },
  { n: "Electrolux",c: "text-emerald-300",bg: "bg-emerald-500/10", b: "border-emerald-500/30" },
  { n: "Panasonic", c: "text-sky-300",    bg: "bg-sky-500/10",     b: "border-sky-500/30" },
  { n: "Toshiba",   c: "text-orange-300", bg: "bg-orange-500/10",  b: "border-orange-500/30" },
  { n: "Hitachi",   c: "text-yellow-300", bg: "bg-yellow-500/10",  b: "border-yellow-500/30" },
  { n: "Sharp",     c: "text-lime-300",   bg: "bg-lime-500/10",    b: "border-lime-500/30" },
  { n: "Whirlpool", c: "text-indigo-300", bg: "bg-indigo-500/10",  b: "border-indigo-500/30" },
  { n: "Midea",     c: "text-cyan-300",   bg: "bg-cyan-500/10",    b: "border-cyan-500/30" },
  { n: "Haier",     c: "text-purple-300", bg: "bg-purple-500/10",  b: "border-purple-500/30" },
  { n: "Sanyo",     c: "text-green-300",  bg: "bg-green-500/10",   b: "border-green-500/30" },
  { n: "Ariston",   c: "text-pink-300",   bg: "bg-pink-500/10",    b: "border-pink-500/30" },
  { n: "Candy",     c: "text-fuchsia-300",bg: "bg-fuchsia-500/10", b: "border-fuchsia-500/30" },
  { n: "Maytag",    c: "text-sky-200",    bg: "bg-sky-500/10",     b: "border-sky-400/30" },
];

const REVIEWS = [
  { name: "Priya S.",  area: "Tampines",   txt: "Called at 9am, tech arrived by noon. Fixed my Samsung drum issue in 40 minutes. Amazing!" },
  { name: "Marcus L.", area: "Jurong West",txt: "Very honest — only needed a filter clean, didn't overcharge. Will definitely use again." },
  { name: "Aisha R.",  area: "Woodlands",  txt: "Washer stopped mid-cycle. WhatsApp'd them, same-day repair done. Highly recommended!" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", brand: "", issue: "" });
  const [fState, setFState] = useState("idle");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const validate = () => {
    const e = {};
    if (!form.name.trim())  e.name  = "Please enter your name";
    if (!form.phone.trim()) e.phone = "Please enter your phone number";
    if (!form.issue.trim()) e.issue = "Please describe the problem";
    return e;
  };

  const submit = async () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    setErrors({});
    setFState("loading");
    fireConversion();
    await new Promise(r => setTimeout(r, 1500));
    setFState("success");
  };

  const navLinks = [
    { l: "Services", h: "#services" },
    { l: "Problems", h: "#problems" },
    { l: "Why Us",   h: "#whyus" },
    { l: "Brands",   h: "#brands" },
    { l: "Contact",  h: "#contact" },
  ];

  const r1 = useFI(0),  r2 = useFI(120), r3 = useFI(0), r4 = useFI(0),
        r5 = useFI(0),  r6 = useFI(0),   r7 = useFI(0), r8 = useFI(0),
        r9 = useFI(0),  r10 = useFI(0);

  return (
    <div className="bg-[#050e0a] text-[#e2fef4] font-inter overflow-x-hidden min-h-screen">

      {/* ── NAV ── */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? "bg-[rgba(5,18,12,0.9)] backdrop-blur-xl border-b border-[rgba(0,230,118,0.12)]" : ""}`}>
        <div className="max-w-[1120px] mx-auto px-5 flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2.5 no-underline shrink-0">
            <div className="w-9 h-9 rounded-[10px] bg-gradient-to-br from-[#00c896] to-[#00e676] flex items-center justify-center text-lg shadow-[0_4px_16px_rgba(0,200,130,0.35)] shrink-0">🔧</div>
            <span className="font-black text-[15px] tracking-tight">
              Washer<span className="grad-green">Troubleshoot</span>SG
            </span>
          </a>

          <div className="hidden md:flex gap-7 items-center">
            {navLinks.map(({ l, h }) => (
              <a key={l} href={h} className="nav-a">{l}</a>
            ))}
          </div>

          <div className="flex gap-2.5 items-center">
            <a href="tel:+6584130016" onClick={fireConversion}
              className="hidden md:inline-flex btn-g !py-[9px] !px-[18px] !text-[13px]">
              📞 Call Now
            </a>
            <button onClick={() => setMenuOpen(o => !o)} aria-label="Menu"
              className="bg-[rgba(0,230,118,0.08)] border border-[rgba(0,230,118,0.2)] rounded-[10px] p-2 cursor-pointer flex flex-col gap-[5px]">
              {[0, 1, 2].map(i => (
                <span key={i} className="block w-5 h-0.5 bg-[#00e676] rounded-sm transition-all duration-200"
                  style={{
                    transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(5px,-5px)" : "none") : "none",
                    opacity: menuOpen && i === 1 ? 0 : 1,
                    ...(menuOpen && i === 1 ? { transform: "scaleX(0)" } : {}),
                  }} />
              ))}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className={`${menuOpen ? "flex" : "hidden"} flex-col fixed top-16 left-0 right-0 z-[98] bg-[rgba(5,16,10,0.97)] backdrop-blur-xl border-b border-[rgba(0,230,118,0.14)] px-5 pt-[18px] pb-6 gap-1`}>
          {navLinks.map(({ l, h }) => (
            <a key={l} href={h} onClick={() => setMenuOpen(false)}
              className="text-[rgba(200,255,230,0.75)] no-underline text-base font-semibold py-3 px-1 block border-b border-[rgba(0,230,118,0.07)]">
              {l}
            </a>
          ))}
          <a href="tel:+6584130016" onClick={fireConversion}
            className="btn-g mt-3 justify-center">📞 Call Now</a>
          <a href="https://wa.me/6584130016" onClick={fireConversion}
            className="btn-o mt-2 justify-center">💬 WhatsApp</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="min-h-screen pt-20 pb-16 relative overflow-hidden px-5">
        <div className="orb of w-[400px] h-[400px] -top-16 -right-20 bg-[radial-gradient(circle,rgba(0,200,130,0.22),transparent_70%)]" />
        <div className="orb of w-[280px] h-[280px] bottom-10 -left-16 bg-[radial-gradient(circle,rgba(0,119,182,0.18),transparent_70%)]" style={{ animationDelay: "3s" }} />
        <div className="orb w-[200px] h-[200px] top-[45%] left-[55%] bg-[radial-gradient(circle,rgba(168,85,247,0.13),transparent_70%)]" />

        <div className="max-w-[1120px] mx-auto pt-5 pb-5 relative z-[2]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-9 items-center">

            {/* Left */}
            <div ref={r1} className="fi">
              <div className="inline-flex items-center bg-[rgba(0,230,118,0.1)] border border-[rgba(0,230,118,0.25)] px-3.5 py-1.5 rounded-full text-[11px] font-bold tracking-[1.5px] text-[#00e676] mb-5">
                <span className="ldot" />SINGAPORE'S TRUSTED WASHER EXPERTS
              </div>
              <h1 className="text-[clamp(34px,8vw,58px)] font-black leading-[1.08] tracking-[-2px] mb-4">
                Washer <span className="grad-green">broken?</span><br />We fix it <span className="grad-warm">today.</span>
              </h1>
              <p className="text-base leading-[1.75] mb-7 max-w-[440px] text-[rgba(200,255,230,0.62)]">
                Fast, affordable washing machine repair across Singapore. Same-day slots. All brands.{" "}
                <strong className="text-[#00e676]">30-day warranty</strong> on every job.
              </p>
              <div className="flex gap-3 flex-wrap mb-8">
                <a href="tel:+6584130016" onClick={fireConversion} className="btn-g">📞 Call Now</a>
                <a href="https://wa.me/6584130016" onClick={fireConversion} target="_blank" rel="noopener noreferrer" className="btn-o">💬 WhatsApp</a>
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {[["500+", "Repairs Done"], ["4.9 ★", "Google Rating"], ["30 Days", "Warranty"]].map(([n, l]) => (
                  <div key={l} className="bg-[rgba(0,200,130,0.08)] border border-[rgba(0,230,118,0.18)] rounded-[18px] py-4 px-2.5 text-center hover:-translate-y-0.5 transition-transform">
                    <div className="text-xl font-black grad-green">{n}</div>
                    <div className="text-[11px] mt-1 text-[rgba(200,255,230,0.5)]">{l}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right */}
            <div ref={r2} className="fi flex flex-col gap-3.5">
              <div className="hf rounded-2xl overflow-hidden">
                <img src="/wash1.jpg" alt="Technician repairing washing machine" className="w-full h-[250px] object-cover rounded-2xl" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="glass card rounded-[18px] p-3.5 flex items-center gap-3">
                  <span className="text-2xl">⚡</span>
                  <div>
                    <div className="font-bold text-[13px] grad-green">Same-Day</div>
                    <div className="text-[11px] text-[rgba(200,255,230,0.45)]">Fast response</div>
                  </div>
                </div>
                <div className="glass card rounded-[18px] p-3.5 flex items-center gap-3">
                  <span className="text-2xl">🛡️</span>
                  <div>
                    <div className="font-bold text-[13px] text-purple-400">30-Day Cover</div>
                    <div className="text-[11px] text-[rgba(200,255,230,0.45)]">All repairs</div>
                  </div>
                </div>
              </div>
              <div className="glass rounded-[18px] p-3.5 flex items-center justify-between flex-wrap gap-2.5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00c896] to-[#00e676] flex items-center justify-center text-xl shrink-0">🧺</div>
                  <div>
                    <div className="font-bold text-[13px]">Available Now</div>
                    <div className="text-[11px] text-[#00e676]"><span className="ldot" />Slots open today</div>
                  </div>
                </div>
                <a href="#contact" className="text-xs font-bold py-2 px-4 rounded-full bg-[rgba(0,230,118,0.14)] text-[#00e676] border border-[rgba(0,230,118,0.3)] no-underline">Book →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section id="services" className="px-5 py-[72px] border-t border-[rgba(0,230,118,0.08)]">
        <div className="max-w-[1120px] mx-auto fi" ref={r3}>
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[2.5px] text-[#00e676] mb-2.5">HOW IT WORKS</p>
            <h2 className="text-[clamp(24px,5vw,36px)] font-black tracking-[-0.8px] m-0">
              Fixed in <span className="grad-green">4 simple steps</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 md:gap-[18px]">
            {STEPS.map(({ n, title, desc, icon, alt }) => (
              <div key={n} className="glass card rounded-[22px] p-5 text-center">
                <div className={`w-[50px] h-[50px] rounded-[14px] bg-gradient-to-br ${alt ? "from-[#00c896] to-[#00e676]" : "from-[#a855f7] to-[#6366f1]"} flex items-center justify-center text-[22px] mx-auto mb-3 shadow-[0_6px_20px_rgba(0,200,130,0.28)]`}>
                  {icon}
                </div>
                <div className={`text-[26px] font-black tracking-[-1px] mb-2 ${alt ? "grad-green" : "grad-purple"}`}>{n}</div>
                <div className="font-bold text-sm mb-1.5">{title}</div>
                <div className="text-xs leading-[1.65] text-[rgba(200,255,230,0.5)]">{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEMS ── */}
      <section id="problems" className="px-5 py-[72px] border-t border-[rgba(0,230,118,0.08)]">
        <div className="max-w-[1120px] mx-auto fi" ref={r4}>
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[2.5px] text-orange-400 mb-2.5">PROBLEMS WE SOLVE</p>
            <h2 className="text-[clamp(24px,5vw,36px)] font-black tracking-[-0.8px] mb-2.5">
              Every washer issue, <span className="grad-warm">sorted.</span>
            </h2>
            <p className="text-sm text-[rgba(200,255,230,0.5)]">Front-load, top-load, or combo — we handle it all.</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4">
            {PROBLEMS.map(({ icon, title, desc, bg, border, tc }) => (
              <div key={title} className={`card rounded-[20px] p-4 ${bg} border ${border}`}>
                <div className="text-[28px] mb-3">{icon}</div>
                <span className={`inline-block text-[11px] font-bold py-1 px-2.5 rounded-full ${bg} border ${border} ${tc} mb-2.5`}>{title}</span>
                <p className="text-xs leading-[1.65] text-[rgba(200,255,230,0.55)] m-0">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="whyus" className="px-5 py-[72px] border-t border-[rgba(0,230,118,0.08)] bg-[rgba(0,200,130,0.02)]">
        <div className="max-w-[1120px] mx-auto fi" ref={r5}>
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[2.5px] text-purple-400 mb-2.5">WHY CHOOSE US</p>
            <h2 className="text-[clamp(24px,5vw,36px)] font-black tracking-[-0.8px] m-0">
              Not all repair services are <span className="grad-purple">equal.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-4">
            {FEATURES.map(({ icon, label, detail, g }) => (
              <div key={label} className="glass card rounded-[20px] p-4 flex gap-3.5 items-start">
                <div className={`w-[46px] h-[46px] rounded-[13px] bg-gradient-to-br ${g} flex items-center justify-center text-xl shrink-0 shadow-[0_4px_14px_rgba(0,0,0,0.2)]`}>
                  {icon}
                </div>
                <div>
                  <div className="font-bold text-sm mb-1.5">{label}</div>
                  <div className="text-xs leading-[1.65] text-[rgba(200,255,230,0.52)]">{detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WARRANTY BANNER ── */}
      <section className="px-5 py-[60px]">
        <div className="max-w-[1120px] mx-auto fi" ref={r6}>
          <div className="rounded-[28px] p-8 md:p-10 bg-gradient-to-br from-[rgba(168,85,247,0.14)] to-[rgba(0,200,130,0.14)] border border-[rgba(168,85,247,0.25)] relative overflow-hidden">
            <div className="absolute w-60 h-60 -right-16 -top-16 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,0.22),transparent_70%)] blur-[40px] pointer-events-none" />
            <div className="absolute w-44 h-44 left-16 -bottom-16 rounded-full bg-[radial-gradient(circle,rgba(0,200,130,0.18),transparent_70%)] blur-[30px] pointer-events-none" />
            <div className="relative z-[2] flex flex-col items-center gap-4 text-center">
              <div className="w-[68px] h-[68px] rounded-[20px] bg-gradient-to-br from-[#a855f7] to-[#00c896] flex items-center justify-center text-[34px] shadow-[0_10px_36px_rgba(168,85,247,0.4)]">🛡️</div>
              <h2 className="text-[clamp(20px,5vw,30px)] font-black m-0 tracking-[-0.5px]">
                Our <span className="grad-purple">30-Day Warranty</span> Promise
              </h2>
              <p className="text-sm leading-[1.75] text-[rgba(200,255,230,0.62)] max-w-[520px] m-0">
                Every repair backed by full 30-day warranty on parts and labour. Same issue returns? We come back and fix it at{" "}
                <strong className="text-[#00e676]">absolutely no cost</strong>. No arguments. No fine print.
              </p>
              <a href="#contact" className="btn-g">Claim Your Repair →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="px-5 pt-10 pb-16">
        <div className="max-w-[1120px] mx-auto fi" ref={r7}>
          <div className="text-center mb-7">
            <p className="text-[11px] font-bold tracking-[2.5px] text-[#00e676] mb-2">OUR WORK</p>
            <h2 className="text-[clamp(22px,4vw,30px)] font-black tracking-[-0.5px] m-0">
              Repairs done <span className="grad-green">right.</span>
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["/wash2.png", "/wash3.png", "/wash4.png", "/wash5.png"].map((src, i) => (
              <img key={i} src={src} alt={`Repair work ${i + 2}`}
                className="w-full h-[140px] object-cover rounded-[18px] border border-[rgba(0,230,118,0.15)]" />
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="px-5 py-[60px] border-t border-[rgba(0,230,118,0.08)]">
        <div className="max-w-[1120px] mx-auto fi" ref={r8}>
          <div className="text-center mb-10">
            <p className="text-[11px] font-bold tracking-[2.5px] text-orange-400 mb-2.5">CUSTOMER REVIEWS</p>
            <h2 className="text-[clamp(22px,5vw,34px)] font-black tracking-[-0.8px] m-0">
              What customers <span className="grad-warm">say.</span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {REVIEWS.map(({ name, area, txt }) => (
              <div key={name} className="glass card rounded-[20px] p-5">
                <div className="flex gap-0.5 mb-3">
                  {"★★★★★".split("").map((s, i) => <span key={i} className="text-amber-400 text-[15px]">{s}</span>)}
                </div>
                <p className="text-[13px] leading-[1.7] text-[rgba(200,255,230,0.72)] mb-4">"{txt}"</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#00c896] to-[#00e676] flex items-center justify-center text-[13px] font-black text-[#040d07] shrink-0">{name[0]}</div>
                  <div>
                    <div className="font-bold text-[13px]">{name}</div>
                    <div className="text-[11px] text-[rgba(200,255,230,0.4)]">{area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <section id="brands" className="px-5 py-[60px] border-t border-[rgba(0,230,118,0.08)] bg-[rgba(255,255,255,0.012)]">
        <div className="max-w-[1120px] mx-auto fi" ref={r9}>
          <div className="text-center mb-9">
            <p className="text-[11px] font-bold tracking-[2.5px] text-[#00e676] mb-2.5">BRANDS WE SERVICE</p>
            <h2 className="text-[clamp(22px,5vw,34px)] font-black tracking-[-0.8px] m-0">
              Every brand. <span className="grad-green">Every model.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2.5 justify-center">
            {BRANDS.map(({ n, c, bg, b }) => (
              <div key={n}
                className={`px-5 py-2 rounded-full text-[13px] font-semibold ${c} ${bg} border ${b} transition-all duration-200 cursor-default hover:-translate-y-0.5 hover:scale-105 hover:shadow-[0_6px_18px_rgba(0,200,130,0.22)]`}>
                {n}
              </div>
            ))}
          </div>
          <p className="text-center text-xs mt-5 text-[rgba(200,255,230,0.32)]">Don't see your brand? We likely service it — just ask.</p>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="px-5 py-[72px] border-t border-[rgba(0,230,118,0.08)]">
        <div className="max-w-[1120px] mx-auto fi" ref={r10}>
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold tracking-[2.5px] text-[#00e676] mb-2.5">GET IN TOUCH</p>
            <h2 className="text-[clamp(24px,5vw,36px)] font-black tracking-[-0.8px] mb-2">
              Book your repair <span className="grad-green">today.</span>
            </h2>
            <p className="text-sm text-[rgba(200,255,230,0.5)]">We'll call you back within 30 minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-[3fr_2fr] gap-6 md:gap-8">
            {/* Form */}
            <div className="glass rounded-[26px] p-6 md:p-7">
              {fState === "success" ? (
                <div className="pop-in text-center py-8">
                  <div className="text-[56px] mb-3.5">✅</div>
                  <h3 className="text-[22px] font-black mb-2 grad-green">Request Sent!</h3>
                  <p className="text-sm text-[rgba(200,255,230,0.62)] leading-[1.7] mb-5">
                    Thanks <strong className="text-[#00e676]">{form.name}</strong>! We'll call you back within 30 minutes on{" "}
                    <strong className="text-[#00e676]">{form.phone}</strong>.
                  </p>
                  <div className="glass rounded-2xl p-3.5 text-[13px] text-[rgba(200,255,230,0.65)] mb-5">
                    You can also reach us on WhatsApp:<br />
                    <a href="https://wa.me/6584130016" target="_blank" rel="noopener noreferrer"
                      className="text-[#00e676] font-bold block mt-2 no-underline">💬 wa.me/6584130016</a>
                  </div>
                  <button onClick={() => { setFState("idle"); setForm({ name: "", phone: "", brand: "", issue: "" }); }}
                    className="btn-o text-[13px]">
                    Submit Another
                  </button>
                </div>
              ) : (
                <>
                  <h3 className="font-black text-[17px] mb-5">Request a callback</h3>
                  {[
                    { id: "name",  label: "YOUR NAME *",          ph: "John Tan",               type: "text" },
                    { id: "phone", label: "PHONE / WHATSAPP *",   ph: "+65 9123 4567",           type: "tel" },
                    { id: "brand", label: "WASHER BRAND & MODEL", ph: "e.g. Samsung WW70J5245FW",type: "text" },
                  ].map(({ id, label, ph, type }) => (
                    <div key={id} className="mb-4">
                      <label className="block text-[10px] font-bold tracking-[1.5px] text-[rgba(200,255,230,0.5)] mb-1.5">{label}</label>
                      <input type={type} placeholder={ph} value={form[id]} className="finput"
                        onChange={e => { setForm(p => ({ ...p, [id]: e.target.value })); setErrors(p => ({ ...p, [id]: "" })); }} />
                      {errors[id] && <p className="text-[11px] text-red-400 mt-1">⚠ {errors[id]}</p>}
                    </div>
                  ))}
                  <div className="mb-5">
                    <label className="block text-[10px] font-bold tracking-[1.5px] text-[rgba(200,255,230,0.5)] mb-1.5">DESCRIBE THE PROBLEM *</label>
                    <textarea rows={4} placeholder="e.g. leaking from bottom, won't spin, loud noise…" value={form.issue} className="finput resize-none"
                      onChange={e => { setForm(p => ({ ...p, issue: e.target.value })); setErrors(p => ({ ...p, issue: "" })); }} />
                    {errors.issue && <p className="text-[11px] text-red-400 mt-1">⚠ {errors.issue}</p>}
                  </div>
                  <button onClick={submit} disabled={fState === "loading"}
                    className="btn-g w-full justify-center text-[15px] !py-4 !rounded-[18px]"
                    style={{ opacity: fState === "loading" ? 0.8 : 1 }}>
                    {fState === "loading" ? (
                      <span className="flex items-center gap-2.5">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="animate-spin">
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25" />
                          <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                        </svg>
                        Sending…
                      </span>
                    ) : "Send Request 🚀"}
                  </button>
                  <p className="text-center text-[11px] mt-3 text-[rgba(200,255,230,0.3)]">We respond within 30 min during operating hours.</p>
                </>
              )}
            </div>

            {/* Info */}
            <div className="flex flex-col gap-3">
              {[
                { icon: "📞", label: "CALL US",      val: "+65 8413 0016",    sub: "Mon–Sun, 8am–9pm",    tc: "text-[#00e676]",   bg: "bg-[rgba(0,230,118,0.1)]",   b: "border-[rgba(0,230,118,0.22)]" },
                { icon: "💬", label: "WHATSAPP",     val: "wa.me/6584130016", sub: "Reply within minutes", tc: "text-[#00c896]",   bg: "bg-[rgba(0,200,130,0.1)]",   b: "border-[rgba(0,200,130,0.22)]" },
                { icon: "📍", label: "SERVICE AREA", val: "Island-wide SG",   sub: "We come to you",       tc: "text-purple-400",  bg: "bg-[rgba(168,85,247,0.1)]",  b: "border-[rgba(168,85,247,0.22)]" },
                { icon: "🕐", label: "HOURS",        val: "8AM – 9PM",        sub: "7 days a week",        tc: "text-orange-400",  bg: "bg-[rgba(249,115,22,0.1)]",  b: "border-[rgba(249,115,22,0.22)]" },
              ].map(({ icon, label, val, sub, tc, bg, b }) => (
                <div key={label} className={`card rounded-[18px] p-3.5 ${bg} border ${b} flex items-center gap-3.5`}>
                  <div className="w-[42px] h-[42px] rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-xl shrink-0">{icon}</div>
                  <div>
                    <div className="text-[9px] font-bold tracking-[1.5px] text-[rgba(200,255,230,0.4)] mb-0.5">{label}</div>
                    <div className={`font-bold text-[13px] ${tc}`}>{val}</div>
                    <div className="text-[11px] text-[rgba(200,255,230,0.38)] mt-0.5">{sub}</div>
                  </div>
                </div>
              ))}
              <img src="/wash6.jpg" alt="Singapore service area map" className="w-full h-[120px] object-cover rounded-[18px] border border-[rgba(0,230,118,0.15)]" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="px-5 py-7 border-t border-[rgba(0,230,118,0.08)] bg-black/30">
        <div className="max-w-[1120px] mx-auto flex flex-col items-center gap-3.5 text-center">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00c896] to-[#00e676] flex items-center justify-center text-sm">🔧</div>
            <span className="font-black text-sm">Washer<span className="grad-green">Troubleshoot</span>SG</span>
          </div>
          <p className="text-xs text-[rgba(200,255,230,0.28)] m-0">© 2026 WashertroubleshootSG · Singapore · All rights reserved</p>
          <div className="flex gap-5">
            {["Privacy", "Terms", "FAQ"].map(l => (
              <a key={l} href="#" className="text-xs text-[rgba(200,255,230,0.35)] no-underline">{l}</a>
            ))}
          </div>
        </div>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <a href="https://wa.me/6584130016" onClick={fireConversion} target="_blank" rel="noopener noreferrer"
        className="fixed bottom-5 right-4 z-[200] flex items-center gap-2 bg-gradient-to-br from-[#25d366] to-[#128c7e] text-white font-bold text-sm py-3 px-4 rounded-full no-underline shadow-[0_8px_28px_rgba(37,211,102,0.5)] transition-transform hover:scale-[1.06]">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.512 5.84L.057 23.009a.75.75 0 00.917.937l5.297-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.737 9.737 0 01-5.016-1.392l-.36-.213-3.735 1.04 1.016-3.617-.233-.372A9.714 9.714 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z" />
        </svg>
        <span className="hidden sm:inline">Chat on WhatsApp</span>
      </a>
    </div>
  );
}
