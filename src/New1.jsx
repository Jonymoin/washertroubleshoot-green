import { useState, useEffect, useRef } from "react";

const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
    *, *::before, *::after { box-sizing: border-box; }
    html { scroll-behavior: smooth; font-family: 'Inter', sans-serif; }
    body { background: #050e0a; color: #e2fef4; overflow-x: hidden; margin: 0; padding: 0; }

    .grad-green {
      background: linear-gradient(270deg,#00e676,#69f0ae,#00c8ff,#00e676);
      background-size: 300% 300%;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; animation: gShift 4s ease infinite;
    }
    .grad-warm {
      background: linear-gradient(270deg,#f97316,#ef4444,#f59e0b,#f97316);
      background-size: 300% 300%;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; animation: gShift 3s ease infinite;
    }
    .grad-purple {
      background: linear-gradient(270deg,#a855f7,#6366f1,#ec4899,#a855f7);
      background-size: 300% 300%;
      -webkit-background-clip: text; -webkit-text-fill-color: transparent;
      background-clip: text; animation: gShift 3.5s ease infinite;
    }
    @keyframes gShift {
      0%{background-position:0% 50%} 50%{background-position:100% 50%} 100%{background-position:0% 50%}
    }

    .glass {
      background: rgba(0,200,150,0.07); backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px); border: 1px solid rgba(0,230,118,0.15);
    }
    .glass-nav {
      background: rgba(5,18,12,0.9); backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px); border-bottom: 1px solid rgba(0,230,118,0.12);
    }
    .card {
      transition: transform 0.25s ease, box-shadow 0.25s ease;
      cursor: default;
    }
    .card:hover { transform: translateY(-5px); box-shadow: 0 20px 48px rgba(0,200,130,0.14); }

    .fi { opacity:0; transform:translateY(26px); transition: opacity 0.55s ease, transform 0.55s ease; }
    .fi.in { opacity:1; transform:translateY(0); }

    .orb { position:absolute; border-radius:50%; pointer-events:none; filter:blur(70px); }
    .of { animation: orbF 7s ease-in-out infinite; }
    @keyframes orbF { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-18px) scale(1.04)} }

    .ldot { display:inline-block; width:8px; height:8px; background:#00e676; border-radius:50%;
      margin-right:7px; animation:pdot 1.6s ease-in-out infinite; }
    @keyframes pdot { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.3;transform:scale(.75)} }

    .hf { animation: hfloat 4.5s ease-in-out infinite; }
    @keyframes hfloat { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }

    .nav-a { position:relative; color:rgba(200,255,230,.68); text-decoration:none;
      font-size:14px; font-weight:500; padding-bottom:2px; transition:color .2s; }
    .nav-a::after { content:''; position:absolute; bottom:-3px; left:0; right:0; height:2px;
      background:linear-gradient(90deg,#00c896,#00e676); border-radius:2px;
      transform:scaleX(0); transition:transform .2s; }
    .nav-a:hover { color:#00e676; }
    .nav-a:hover::after { transform:scaleX(1); }

    .btn-g { display:inline-flex; align-items:center; gap:8px;
      background:linear-gradient(135deg,#00c896,#00e676); color:#040d07;
      font-weight:800; font-size:15px; font-family:'Inter',sans-serif;
      padding:13px 26px; border-radius:50px; border:none; cursor:pointer;
      text-decoration:none; white-space:nowrap;
      box-shadow:0 6px 28px rgba(0,200,130,.42); transition:transform .2s, box-shadow .2s; }
    .btn-g:hover { transform:translateY(-2px); box-shadow:0 12px 36px rgba(0,200,130,.55); }
    .btn-o { display:inline-flex; align-items:center; gap:8px;
      background:rgba(0,230,118,.08); border:1.5px solid rgba(0,230,118,.35); color:#00e676;
      font-weight:700; font-size:15px; font-family:'Inter',sans-serif;
      padding:12px 26px; border-radius:50px; cursor:pointer; text-decoration:none;
      white-space:nowrap; transition:background .2s, transform .2s; }
    .btn-o:hover { background:rgba(0,230,118,.16); transform:translateY(-2px); }

    .finput { width:100%; padding:13px 16px; box-sizing:border-box;
      background:rgba(0,200,130,.06); border:1px solid rgba(0,230,118,.2);
      border-radius:14px; color:#e2fef4; font-size:14px;
      outline:none; transition:border-color .2s, box-shadow .2s;
      font-family:'Inter',sans-serif; }
    .finput::placeholder { color:rgba(180,240,210,.3); }
    .finput:focus { border-color:#00e676; box-shadow:0 0 0 3px rgba(0,230,118,.1); }

    .mob-menu { display:none; flex-direction:column;
      position:fixed; top:64px; left:0; right:0; z-index:98;
      background:rgba(5,16,10,.97); backdrop-filter:blur(20px);
      border-bottom:1px solid rgba(0,230,118,.14); padding:18px 20px 24px; gap:4px; }
    .mob-menu.open { display:flex; }
    .mob-a { color:rgba(200,255,230,.75); text-decoration:none; font-size:16px;
      font-weight:600; padding:12px 4px; display:block;
      border-bottom:1px solid rgba(0,230,118,.07); }

    @keyframes popIn { 0%{transform:scale(.6);opacity:0} 70%{transform:scale(1.08)} 100%{transform:scale(1);opacity:1} }
    .pop-in { animation:popIn .45s ease forwards; }

    .imgph { background:linear-gradient(135deg,rgba(0,200,130,.1),rgba(0,180,216,.1));
      border:2px dashed rgba(0,230,118,.28); border-radius:18px;
      display:flex; flex-direction:column; align-items:center; justify-content:center;
      gap:10px; padding:20px; text-align:center; width:100%;
      color:rgba(0,230,118,.45); font-size:12px; font-weight:600; }

    ::-webkit-scrollbar { width:5px; }
    ::-webkit-scrollbar-track { background:#050e0a; }
    ::-webkit-scrollbar-thumb { background:#00c896; border-radius:3px; }
    @keyframes spin { to{transform:rotate(360deg)} }

    /* ─ Layout ─ */
    .wrap { width:100%; padding-left:20px; padding-right:20px; }
    .inner { max-width:1120px; margin:0 auto; width:100%; }

    .g-hero { display:grid; grid-template-columns:1fr; gap:36px; align-items:center; }
    @media(min-width:768px){ .g-hero { grid-template-columns:1fr 1fr; } }

    .g-2 { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
    .g-3s { display:grid; grid-template-columns:repeat(3,1fr); gap:10px; }

    .g-steps { display:grid; grid-template-columns:repeat(2,1fr); gap:14px; }
    @media(min-width:768px){ .g-steps { grid-template-columns:repeat(4,1fr); gap:18px; } }

    .g-probs { display:grid; grid-template-columns:repeat(2,1fr); gap:13px; }
    @media(min-width:1024px){ .g-probs { grid-template-columns:repeat(4,1fr); gap:16px; } }

    .g-feats { display:grid; grid-template-columns:1fr; gap:13px; }
    @media(min-width:640px){ .g-feats { grid-template-columns:repeat(2,1fr); gap:15px; } }
    @media(min-width:1024px){ .g-feats { grid-template-columns:repeat(3,1fr); gap:16px; } }

    .g-gallery { display:grid; grid-template-columns:repeat(2,1fr); gap:12px; }
    @media(min-width:640px){ .g-gallery { grid-template-columns:repeat(4,1fr); } }

    .g-revs { display:grid; grid-template-columns:1fr; gap:13px; }
    @media(min-width:640px){ .g-revs { grid-template-columns:repeat(3,1fr); gap:15px; } }

    .g-contact { display:grid; grid-template-columns:1fr; gap:24px; }
    @media(min-width:768px){ .g-contact { grid-template-columns:3fr 2fr; gap:30px; } }

    @media(min-width:768px){ .desk-flex{display:flex!important;} .desk-show{display:inline-flex!important;} }
  `}</style>
);

function useFI(delay = 0) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => el.classList.add("in"), delay); obs.disconnect(); }
    }, { threshold: 0.07 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [delay]);
  return ref;
}

function ImgPH({ h = "120px", label = "Your Image", sub = "" }) {
  return (
    <div className="imgph" style={{ height: h }}>
      <span style={{ fontSize: 28 }}>🖼️</span>
      <div><p>{label}</p>{sub && <p style={{ color: "rgba(0,230,118,.28)", marginTop: 4 }}>{sub}</p>}</div>
    </div>
  );
}

const PROBLEMS = [
  { icon:"💧", title:"Water Leaking",     desc:"Leaks from drum, door seal, or pipe connections fixed fast before floor damage spreads.", bg:"rgba(59,130,246,.13)",  bd:"rgba(59,130,246,.28)",  tc:"#93c5fd" },
  { icon:"🔄", title:"Not Spinning",      desc:"Drive belt, motor board, or lid switch faults diagnosed and replaced on the spot.",      bg:"rgba(16,185,129,.13)",  bd:"rgba(16,185,129,.28)",  tc:"#6ee7b7" },
  { icon:"🚿", title:"Poor Drainage",     desc:"Blocked pumps, kinked hoses, and clogged filters cleared so water exits completely.",    bg:"rgba(139,92,246,.13)",  bd:"rgba(139,92,246,.28)",  tc:"#c4b5fd" },
  { icon:"📳", title:"Vibrating / Noisy", desc:"Drum bearing, shock absorber, and levelling issues fixed to eliminate loud banging.",    bg:"rgba(249,115,22,.13)",  bd:"rgba(249,115,22,.28)",  tc:"#fdba74" },
  { icon:"❌", title:"Won't Power On",    desc:"Control board, door latch, and fuse problems traced and resolved with genuine parts.",   bg:"rgba(239,68,68,.13)",   bd:"rgba(239,68,68,.28)",   tc:"#fca5a5" },
  { icon:"🌡️", title:"Not Heating",       desc:"Faulty heating elements and thermostats swapped out for proper hot-wash cycles.",        bg:"rgba(244,63,94,.13)",   bd:"rgba(244,63,94,.28)",   tc:"#fda4af" },
  { icon:"💻", title:"Error Codes",       desc:"All major brand fault codes (F, E, H series) interpreted and cleared on the spot.",     bg:"rgba(14,165,233,.13)",  bd:"rgba(14,165,233,.28)",  tc:"#7dd3fc" },
  { icon:"👃", title:"Bad Odour",         desc:"Deep drum and seal decontamination removes mould, bacteria, and detergent build-up.",   bg:"rgba(132,204,22,.13)",  bd:"rgba(132,204,22,.28)",  tc:"#bef264" },
];

const FEATURES = [
  { icon:"⚡", label:"Same-Day Service",    detail:"Most jobs completed within 4 hours of your call.",           g:"linear-gradient(135deg,#fbbf24,#f97316)" },
  { icon:"🛡️", label:"30-Day Warranty",    detail:"Repair breaks again? We fix it free. No fine print.",         g:"linear-gradient(135deg,#34d399,#0d9488)" },
  { icon:"💰", label:"Transparent Pricing", detail:"Upfront quote before work begins. Zero hidden fees.",         g:"linear-gradient(135deg,#4ade80,#16a34a)" },
  { icon:"🔧", label:"OEM Parts Only",      detail:"Genuine manufacturer parts so repairs last longer.",          g:"linear-gradient(135deg,#60a5fa,#0ea5e9)" },
  { icon:"🏠", label:"Doorstep Repair",     detail:"Our tech comes to you — no lugging machines anywhere.",      g:"linear-gradient(135deg,#a78bfa,#7c3aed)" },
  { icon:"📞", label:"24/7 Helpline",       detail:"Call or WhatsApp anytime — emergency slots available.",       g:"linear-gradient(135deg,#f472b6,#e11d48)" },
];

const STEPS = [
  { n:"01", title:"Call / WhatsApp", desc:"Describe your issue, get an instant estimate.", icon:"📞", g:"linear-gradient(135deg,#00c896,#00e676)" },
  { n:"02", title:"Tech Arrives",    desc:"We arrive at your time, often the same day.",    icon:"🚗", g:"linear-gradient(135deg,#a855f7,#6366f1)" },
  { n:"03", title:"Diagnose & Fix",  desc:"Full diagnosis, clear quote, repair on the spot.",icon:"🔧", g:"linear-gradient(135deg,#00c896,#00e676)" },
  { n:"04", title:"30-Day Cover",    desc:"Walk away confident — repair fully warranted.",  icon:"🛡️", g:"linear-gradient(135deg,#a855f7,#6366f1)" },
];

const BRANDS = [
  {n:"Samsung",  c:"#93c5fd",bg:"rgba(59,130,246,.12)", b:"rgba(59,130,246,.28)"},
  {n:"LG",       c:"#fca5a5",bg:"rgba(239,68,68,.12)",  b:"rgba(239,68,68,.28)"},
  {n:"Bosch",    c:"#c4b5fd",bg:"rgba(139,92,246,.12)", b:"rgba(139,92,246,.28)"},
  {n:"Electrolux",c:"#6ee7b7",bg:"rgba(16,185,129,.12)",b:"rgba(16,185,129,.28)"},
  {n:"Panasonic",c:"#7dd3fc",bg:"rgba(14,165,233,.12)", b:"rgba(14,165,233,.28)"},
  {n:"Toshiba",  c:"#fdba74",bg:"rgba(249,115,22,.12)", b:"rgba(249,115,22,.28)"},
  {n:"Hitachi",  c:"#fcd34d",bg:"rgba(245,158,11,.12)", b:"rgba(245,158,11,.28)"},
  {n:"Sharp",    c:"#bef264",bg:"rgba(132,204,22,.12)", b:"rgba(132,204,22,.28)"},
  {n:"Whirlpool",c:"#a5b4fc",bg:"rgba(99,102,241,.12)", b:"rgba(99,102,241,.28)"},
  {n:"Midea",    c:"#67e8f9",bg:"rgba(6,182,212,.12)",  b:"rgba(6,182,212,.28)"},
  {n:"Haier",    c:"#d8b4fe",bg:"rgba(168,85,247,.12)", b:"rgba(168,85,247,.28)"},
  {n:"Sanyo",    c:"#bbf7d0",bg:"rgba(34,197,94,.12)",  b:"rgba(34,197,94,.28)"},
  {n:"Ariston",  c:"#fbcfe8",bg:"rgba(236,72,153,.12)", b:"rgba(236,72,153,.28)"},
  {n:"Candy",    c:"#f0abfc",bg:"rgba(217,70,239,.12)", b:"rgba(217,70,239,.28)"},
  {n:"Maytag",   c:"#bae6fd",bg:"rgba(56,189,248,.12)", b:"rgba(56,189,248,.28)"},
];

const REVIEWS = [
  {name:"Priya S.",  area:"Tampines",    txt:"Called at 9am, tech arrived by noon. Fixed my Samsung drum issue in 40 minutes. Amazing!"},
  {name:"Marcus L.", area:"Jurong West", txt:"Very honest — only needed a filter clean, didn't overcharge. Will definitely use again."},
  {name:"Aisha R.",  area:"Woodlands",   txt:"Washer stopped mid-cycle. WhatsApp'd them, same-day repair done. Highly recommended!"},
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [form, setForm] = useState({name:"",phone:"",brand:"",issue:""});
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
    setErrors({}); setFState("loading");
    await new Promise(r => setTimeout(r, 1500));
    setFState("success");
  };

  const navLinks = [
    {l:"Services",h:"#services"},{l:"Problems",h:"#problems"},
    {l:"Why Us",h:"#whyus"},{l:"Brands",h:"#brands"},{l:"Contact",h:"#contact"},
  ];

  const r1=useFI(0), r2=useFI(120), r3=useFI(0), r4=useFI(0),
        r5=useFI(0), r6=useFI(0), r7=useFI(0), r8=useFI(0),
        r9=useFI(0), r10=useFI(0);

  const S = (props) => ({ ...props }); // passthrough helper

  return (
    <div style={{background:"#050e0a",color:"#e2fef4",fontFamily:"'Inter',sans-serif",overflowX:"hidden",minHeight:"100vh"}}>
      <GlobalStyles />

      {/* ── NAV ── */}
      <nav style={{position:"fixed",top:0,left:0,right:0,zIndex:100,transition:"all .3s"}}
        className={scrolled ? "glass-nav" : ""}>
        <div className="inner wrap" style={{display:"flex",alignItems:"center",justifyContent:"space-between",height:64}}>
          <a href="#" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none",flexShrink:0}}>
            <div style={{width:36,height:36,borderRadius:10,background:"linear-gradient(135deg,#00c896,#00e676)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,boxShadow:"0 4px 16px rgba(0,200,130,.35)",flexShrink:0}}>🔧</div>
            <span style={{fontWeight:900,fontSize:15,letterSpacing:"-0.2px"}}>
              Washer<span className="grad-green">Troubleshoot</span>SG
            </span>
          </a>
          <div className="desk-flex" style={{display:"none",gap:28,alignItems:"center"}}>
            {navLinks.map(({l,h}) => <a key={l} href={h} className="nav-a">{l}</a>)}
          </div>
          <div style={{display:"flex",gap:10,alignItems:"center"}}>
            <a href="tel:+6584130016" className="btn-g desk-show" style={{display:"none",padding:"9px 18px",fontSize:13}}>📞 Call Now</a>
            <button onClick={() => setMenuOpen(o=>!o)} aria-label="Menu"
              style={{background:"rgba(0,230,118,.08)",border:"1px solid rgba(0,230,118,.2)",borderRadius:10,padding:"8px 10px",cursor:"pointer",display:"flex",flexDirection:"column",gap:5}}>
              {[0,1,2].map(i=>(
                <span key={i} style={{display:"block",width:20,height:2,background:"#00e676",borderRadius:2,transition:"all .2s",
                  transform:menuOpen?(i===0?"rotate(45deg) translate(5px,5px)":i===2?"rotate(-45deg) translate(5px,-5px)":"scaleX(0)"):"none",
                  opacity:menuOpen&&i===1?0:1}} />
              ))}
            </button>
          </div>
        </div>
        <div className={`mob-menu ${menuOpen?"open":""}`}>
          {navLinks.map(({l,h})=>(
            <a key={l} href={h} className="mob-a" onClick={()=>setMenuOpen(false)}>{l}</a>
          ))}
          <a href="tel:+6584130016" className="btn-g" style={{marginTop:12,justifyContent:"center"}}>📞 Call Now</a>
          <a href="https://wa.me/6584130016" className="btn-o" style={{marginTop:8,justifyContent:"center"}}>💬 WhatsApp</a>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section style={{minHeight:"100vh",paddingTop:80,paddingBottom:60,position:"relative",overflow:"hidden"}} className="wrap">
        <div className="orb of" style={{width:400,height:400,top:-60,right:-80,background:"radial-gradient(circle,rgba(0,200,130,.22),transparent 70%)"}} />
        <div className="orb of" style={{width:280,height:280,bottom:40,left:-60,background:"radial-gradient(circle,rgba(0,119,182,.18),transparent 70%)",animationDelay:"3s"}} />
        <div className="orb" style={{width:200,height:200,top:"45%",left:"55%",background:"radial-gradient(circle,rgba(168,85,247,.13),transparent 70%)"}} />
        <div className="inner" style={{paddingTop:20,paddingBottom:20,position:"relative",zIndex:2}}>
          <div className="g-hero">
            {/* Left */}
            <div ref={r1} className="fi">
              <div style={{display:"inline-flex",alignItems:"center",background:"rgba(0,230,118,.1)",border:"1px solid rgba(0,230,118,.25)",padding:"6px 14px",borderRadius:50,fontSize:11,fontWeight:700,letterSpacing:"1.5px",color:"#00e676",marginBottom:22}}>
                <span className="ldot"/>SINGAPORE'S TRUSTED WASHER EXPERTS
              </div>
              <h1 style={{fontSize:"clamp(34px,8vw,58px)",fontWeight:900,lineHeight:1.08,marginBottom:18,letterSpacing:"-2px",margin:"0 0 18px"}}>
                Washer <span className="grad-green">broken?</span><br/>We fix it <span className="grad-warm">today.</span>
              </h1>
              <p style={{fontSize:16,lineHeight:1.75,marginBottom:28,maxWidth:440,color:"rgba(200,255,230,.62)"}}>
                Fast, affordable washing machine repair across Singapore. Same-day slots. All brands. <strong style={{color:"#00e676"}}>30-day warranty</strong> on every job.
              </p>
              <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:32}}>
                <a href="tel:+6584130016" className="btn-g">📞 Call Now</a>
                <a href="https://wa.me/6584130016" target="_blank" rel="noopener noreferrer" className="btn-o">💬 WhatsApp</a>
              </div>
              <div className="g-3s">
                {[["500+","Repairs Done"],["4.9 ★","Google Rating"],["30 Days","Warranty"]].map(([n,l])=>(
                  <div key={l} style={{background:"rgba(0,200,130,.08)",border:"1px solid rgba(0,230,118,.18)",borderRadius:18,padding:"16px 10px",textAlign:"center",transition:"transform .2s"}}>
                    <div style={{fontSize:20,fontWeight:900}} className="grad-green">{n}</div>
                    <div style={{fontSize:11,marginTop:4,color:"rgba(200,255,230,.5)"}}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            {/* Right */}
            <div ref={r2} className="fi" style={{display:"flex",flexDirection:"column",gap:14}}>
              <div className="hf" style={{borderRadius:24,overflow:"hidden"}}>
                <ImgPH h="250px" label="Hero Image — Technician at Work" sub="Recommended: 800×600px" />
              </div>
              <div className="g-2">
                <div className="glass card" style={{borderRadius:18,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
                  <span style={{fontSize:24}}>⚡</span>
                  <div><div style={{fontWeight:700,fontSize:13}} className="grad-green">Same-Day</div><div style={{fontSize:11,color:"rgba(200,255,230,.45)"}}>Fast response</div></div>
                </div>
                <div className="glass card" style={{borderRadius:18,padding:"14px 16px",display:"flex",alignItems:"center",gap:12}}>
                  <span style={{fontSize:24}}>🛡️</span>
                  <div><div style={{fontWeight:700,fontSize:13,color:"#a855f7"}}>30-Day Cover</div><div style={{fontSize:11,color:"rgba(200,255,230,.45)"}}>All repairs</div></div>
                </div>
              </div>
              <div className="glass" style={{borderRadius:18,padding:"14px 18px",display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap",gap:10}}>
                <div style={{display:"flex",alignItems:"center",gap:12}}>
                  <div style={{width:40,height:40,borderRadius:12,background:"linear-gradient(135deg,#00c896,#00e676)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>🧺</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:13}}>Available Now</div>
                    <div style={{fontSize:11,color:"#00e676"}}><span className="ldot"/>Slots open today</div>
                  </div>
                </div>
                <a href="#contact" style={{fontSize:12,fontWeight:700,padding:"8px 16px",borderRadius:50,background:"rgba(0,230,118,.14)",color:"#00e676",border:"1px solid rgba(0,230,118,.3)",textDecoration:"none"}}>Book →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STEPS ── */}
      <section id="services" className="wrap" style={{paddingTop:72,paddingBottom:72,borderTop:"1px solid rgba(0,230,118,.08)"}}>
        <div className="inner" ref={r3} style={{}} className="inner fi" ref={r3}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#00e676",marginBottom:10}}>HOW IT WORKS</p>
            <h2 style={{fontSize:"clamp(24px,5vw,36px)",fontWeight:900,letterSpacing:"-0.8px",margin:0}}>
              Fixed in <span className="grad-green">4 simple steps</span>
            </h2>
          </div>
          <div className="g-steps">
            {STEPS.map(({n,title,desc,icon,g})=>(
              <div key={n} className="glass card" style={{borderRadius:22,padding:"22px 18px",textAlign:"center"}}>
                <div style={{width:50,height:50,borderRadius:14,background:g,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,margin:"0 auto 12px",boxShadow:"0 6px 20px rgba(0,200,130,.28)"}}>
                  {icon}
                </div>
                <div style={{fontSize:26,fontWeight:900,letterSpacing:"-1px",marginBottom:8}} className={n==="02"||n==="04"?"grad-purple":"grad-green"}>{n}</div>
                <div style={{fontWeight:700,fontSize:14,marginBottom:6}}>{title}</div>
                <div style={{fontSize:12,lineHeight:1.65,color:"rgba(200,255,230,.5)"}}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROBLEMS ── */}
      <section id="problems" className="wrap" style={{paddingTop:72,paddingBottom:72,borderTop:"1px solid rgba(0,230,118,.08)"}}>
        <div className="inner fi" ref={r4}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#f97316",marginBottom:10}}>PROBLEMS WE SOLVE</p>
            <h2 style={{fontSize:"clamp(24px,5vw,36px)",fontWeight:900,letterSpacing:"-0.8px",marginBottom:10}}>
              Every washer issue, <span className="grad-warm">sorted.</span>
            </h2>
            <p style={{fontSize:14,color:"rgba(200,255,230,.5)"}}>Front-load, top-load, or combo — we handle it all.</p>
          </div>
          <div className="g-probs">
            {PROBLEMS.map(({icon,title,desc,bg,bd,tc})=>(
              <div key={title} className="card" style={{borderRadius:20,padding:"20px 16px",background:bg,border:`1px solid ${bd}`}}>
                <div style={{fontSize:28,marginBottom:12}}>{icon}</div>
                <span style={{display:"inline-block",fontSize:11,fontWeight:700,padding:"4px 10px",borderRadius:50,background:bg,border:`1px solid ${bd}`,color:tc,marginBottom:10}}>{title}</span>
                <p style={{fontSize:12,lineHeight:1.65,color:"rgba(200,255,230,.55)",margin:0}}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section id="whyus" className="wrap" style={{paddingTop:72,paddingBottom:72,borderTop:"1px solid rgba(0,230,118,.08)",background:"rgba(0,200,130,.02)"}}>
        <div className="inner fi" ref={r5}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#a855f7",marginBottom:10}}>WHY CHOOSE US</p>
            <h2 style={{fontSize:"clamp(24px,5vw,36px)",fontWeight:900,letterSpacing:"-0.8px",margin:0}}>
              Not all repair services are <span className="grad-purple">equal.</span>
            </h2>
          </div>
          <div className="g-feats">
            {FEATURES.map(({icon,label,detail,g})=>(
              <div key={label} className="glass card" style={{borderRadius:20,padding:"18px 16px",display:"flex",gap:14,alignItems:"flex-start"}}>
                <div style={{width:46,height:46,borderRadius:13,background:g,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0,boxShadow:"0 4px 14px rgba(0,0,0,.2)"}}>
                  {icon}
                </div>
                <div>
                  <div style={{fontWeight:700,fontSize:14,marginBottom:5}}>{label}</div>
                  <div style={{fontSize:12,lineHeight:1.65,color:"rgba(200,255,230,.52)"}}>{detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WARRANTY BANNER ── */}
      <section className="wrap" style={{paddingTop:60,paddingBottom:60}}>
        <div className="inner fi" ref={r6}>
          <div style={{borderRadius:28,padding:"40px 28px",background:"linear-gradient(135deg,rgba(168,85,247,.14),rgba(0,200,130,.14))",border:"1px solid rgba(168,85,247,.25)",position:"relative",overflow:"hidden"}}>
            <div style={{position:"absolute",width:240,height:240,right:-60,top:-60,borderRadius:"50%",background:"radial-gradient(circle,rgba(168,85,247,.22),transparent 70%)",filter:"blur(40px)",pointerEvents:"none"}}/>
            <div style={{position:"absolute",width:180,height:180,left:60,bottom:-60,borderRadius:"50%",background:"radial-gradient(circle,rgba(0,200,130,.18),transparent 70%)",filter:"blur(30px)",pointerEvents:"none"}}/>
            <div style={{position:"relative",zIndex:2,display:"flex",flexDirection:"column",alignItems:"center",gap:18,textAlign:"center"}}>
              <div style={{width:68,height:68,borderRadius:20,background:"linear-gradient(135deg,#a855f7,#00c896)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,boxShadow:"0 10px 36px rgba(168,85,247,.4)"}}>🛡️</div>
              <h2 style={{fontSize:"clamp(20px,5vw,30px)",fontWeight:900,margin:0,letterSpacing:"-0.5px"}}>
                Our <span className="grad-purple">30-Day Warranty</span> Promise
              </h2>
              <p style={{fontSize:14,lineHeight:1.75,color:"rgba(200,255,230,.62)",maxWidth:520,margin:0}}>
                Every repair backed by full 30-day warranty on parts and labour. Same issue returns? We come back and fix it at <strong style={{color:"#00e676"}}>absolutely no cost</strong>. No arguments. No fine print.
              </p>
              <a href="#contact" className="btn-g">Claim Your Repair →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section className="wrap" style={{paddingTop:40,paddingBottom:60}}>
        <div className="inner fi" ref={r7}>
          <div style={{textAlign:"center",marginBottom:28}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#00e676",marginBottom:8}}>OUR WORK</p>
            <h2 style={{fontSize:"clamp(22px,4vw,30px)",fontWeight:900,letterSpacing:"-0.5px",margin:0}}>
              Repairs done <span className="grad-green">right.</span>
            </h2>
          </div>
          <div className="g-gallery" style={{gap:12}}>
            {[["On-site Repair","600×400px"],["Tech at Work","600×400px"],["Before & After","600×400px"],["Happy Customer","600×400px"]].map(([l,s])=>(
              <ImgPH key={l} h="140px" label={l} sub={s} />
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ── */}
      <section className="wrap" style={{paddingTop:60,paddingBottom:60,borderTop:"1px solid rgba(0,230,118,.08)"}}>
        <div className="inner fi" ref={r8}>
          <div style={{textAlign:"center",marginBottom:40}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#f97316",marginBottom:10}}>CUSTOMER REVIEWS</p>
            <h2 style={{fontSize:"clamp(22px,5vw,34px)",fontWeight:900,letterSpacing:"-0.8px",margin:0}}>
              What customers <span className="grad-warm">say.</span>
            </h2>
          </div>
          <div className="g-revs">
            {REVIEWS.map(({name,area,txt})=>(
              <div key={name} className="glass card" style={{borderRadius:20,padding:"20px 18px"}}>
                <div style={{display:"flex",gap:2,marginBottom:12}}>
                  {"★★★★★".split("").map((s,i)=><span key={i} style={{color:"#fbbf24",fontSize:15}}>{s}</span>)}
                </div>
                <p style={{fontSize:13,lineHeight:1.7,color:"rgba(200,255,230,.72)",marginBottom:16}}>"{txt}"</p>
                <div style={{display:"flex",alignItems:"center",gap:10}}>
                  <div style={{width:36,height:36,borderRadius:"50%",background:"linear-gradient(135deg,#00c896,#00e676)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:900,color:"#040d07",flexShrink:0}}>{name[0]}</div>
                  <div>
                    <div style={{fontWeight:700,fontSize:13}}>{name}</div>
                    <div style={{fontSize:11,color:"rgba(200,255,230,.4)"}}>{area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRANDS ── */}
      <section id="brands" className="wrap" style={{paddingTop:60,paddingBottom:60,borderTop:"1px solid rgba(0,230,118,.08)",background:"rgba(255,255,255,.012)"}}>
        <div className="inner fi" ref={r9}>
          <div style={{textAlign:"center",marginBottom:36}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#00e676",marginBottom:10}}>BRANDS WE SERVICE</p>
            <h2 style={{fontSize:"clamp(22px,5vw,34px)",fontWeight:900,letterSpacing:"-0.8px",margin:0}}>
              Every brand. <span className="grad-green">Every model.</span>
            </h2>
          </div>
          <div style={{display:"flex",flexWrap:"wrap",gap:10,justifyContent:"center"}}>
            {BRANDS.map(({n,c,bg,b})=>(
              <div key={n} style={{padding:"9px 20px",borderRadius:50,fontSize:13,fontWeight:600,color:c,background:bg,border:`1px solid ${b}`,transition:"transform .2s,box-shadow .2s",cursor:"default"}}
                onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-3px) scale(1.05)";e.currentTarget.style.boxShadow="0 6px 18px rgba(0,200,130,.22)"}}
                onMouseLeave={e=>{e.currentTarget.style.transform="";e.currentTarget.style.boxShadow=""}}>
                {n}
              </div>
            ))}
          </div>
          <p style={{textAlign:"center",fontSize:12,marginTop:20,color:"rgba(200,255,230,.32)"}}>Don't see your brand? We likely service it — just ask.</p>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="wrap" style={{paddingTop:72,paddingBottom:72,borderTop:"1px solid rgba(0,230,118,.08)"}}>
        <div className="inner fi" ref={r10}>
          <div style={{textAlign:"center",marginBottom:48}}>
            <p style={{fontSize:11,fontWeight:700,letterSpacing:"2.5px",color:"#00e676",marginBottom:10}}>GET IN TOUCH</p>
            <h2 style={{fontSize:"clamp(24px,5vw,36px)",fontWeight:900,letterSpacing:"-0.8px",marginBottom:8}}>
              Book your repair <span className="grad-green">today.</span>
            </h2>
            <p style={{fontSize:14,color:"rgba(200,255,230,.5)"}}>We'll call you back within 30 minutes.</p>
          </div>
          <div className="g-contact">
            {/* Form */}
            <div className="glass" style={{borderRadius:26,padding:"26px 22px"}}>
              {fState==="success" ? (
                <div className="pop-in" style={{textAlign:"center",padding:"32px 0"}}>
                  <div style={{fontSize:56,marginBottom:14}}>✅</div>
                  <h3 style={{fontSize:22,fontWeight:900,marginBottom:8}} className="grad-green">Request Sent!</h3>
                  <p style={{fontSize:14,color:"rgba(200,255,230,.62)",lineHeight:1.7,marginBottom:20}}>
                    Thanks <strong style={{color:"#00e676"}}>{form.name}</strong>! We'll call you back within 30 minutes on <strong style={{color:"#00e676"}}>{form.phone}</strong>.
                  </p>
                  <div className="glass" style={{borderRadius:16,padding:"14px 18px",fontSize:13,color:"rgba(200,255,230,.65)",marginBottom:20}}>
                    You can also reach us on WhatsApp:<br/>
                    <a href="https://wa.me/6584130016" target="_blank" rel="noopener noreferrer" style={{color:"#00e676",fontWeight:700,display:"block",marginTop:8,textDecoration:"none"}}>💬 wa.me/6584130016</a>
                  </div>
                  <button onClick={()=>{setFState("idle");setForm({name:"",phone:"",brand:"",issue:""});}} className="btn-o" style={{fontSize:13}}>Submit Another</button>
                </div>
              ) : (
                <>
                  <h3 style={{fontWeight:900,fontSize:17,marginBottom:20,margin:"0 0 20px"}}>Request a callback</h3>
                  {[
                    {id:"name",  label:"YOUR NAME *",           ph:"John Tan",               type:"text"},
                    {id:"phone", label:"PHONE / WHATSAPP *",    ph:"+65 9123 4567",           type:"tel"},
                    {id:"brand", label:"WASHER BRAND & MODEL",  ph:"e.g. Samsung WW70J5245FW",type:"text"},
                  ].map(({id,label,ph,type})=>(
                    <div key={id} style={{marginBottom:15}}>
                      <label style={{display:"block",fontSize:10,fontWeight:700,letterSpacing:"1.5px",color:"rgba(200,255,230,.5)",marginBottom:7}}>{label}</label>
                      <input type={type} placeholder={ph} value={form[id]} className="finput"
                        onChange={e=>{setForm(p=>({...p,[id]:e.target.value}));setErrors(p=>({...p,[id]:""}));}} />
                      {errors[id] && <p style={{fontSize:11,color:"#f87171",marginTop:5}}>⚠ {errors[id]}</p>}
                    </div>
                  ))}
                  <div style={{marginBottom:20}}>
                    <label style={{display:"block",fontSize:10,fontWeight:700,letterSpacing:"1.5px",color:"rgba(200,255,230,.5)",marginBottom:7}}>DESCRIBE THE PROBLEM *</label>
                    <textarea rows={4} placeholder="e.g. leaking from bottom, won't spin, loud noise…" value={form.issue} className="finput" style={{resize:"none"}}
                      onChange={e=>{setForm(p=>({...p,issue:e.target.value}));setErrors(p=>({...p,issue:""}));}} />
                    {errors.issue && <p style={{fontSize:11,color:"#f87171",marginTop:5}}>⚠ {errors.issue}</p>}
                  </div>
                  <button onClick={submit} disabled={fState==="loading"} className="btn-g"
                    style={{width:"100%",justifyContent:"center",fontSize:15,padding:"15px",borderRadius:18,opacity:fState==="loading"?.8:1}}>
                    {fState==="loading" ? (
                      <span style={{display:"flex",alignItems:"center",gap:10}}>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{animation:"spin .9s linear infinite"}}>
                          <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity=".25"/>
                          <path d="M12 2a10 10 0 0110 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
                        </svg>
                        Sending…
                      </span>
                    ):"Send Request 🚀"}
                  </button>
                  <p style={{textAlign:"center",fontSize:11,marginTop:12,color:"rgba(200,255,230,.3)"}}>We respond within 30 min during operating hours.</p>
                </>
              )}
            </div>
            {/* Info */}
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              {[
                {icon:"📞",label:"CALL US",      val:"+65 8413 0016",    sub:"Mon–Sun, 8am–9pm",   c:"#00e676",bg:"rgba(0,230,118,.1)",  b:"rgba(0,230,118,.22)"},
                {icon:"💬",label:"WHATSAPP",     val:"wa.me/6584130016", sub:"Reply within minutes",c:"#00c896",bg:"rgba(0,200,130,.1)",  b:"rgba(0,200,130,.22)"},
                {icon:"📍",label:"SERVICE AREA", val:"Island-wide SG",   sub:"We come to you",     c:"#a855f7",bg:"rgba(168,85,247,.1)", b:"rgba(168,85,247,.22)"},
                {icon:"🕐",label:"HOURS",        val:"8AM – 9PM",        sub:"7 days a week",      c:"#f97316",bg:"rgba(249,115,22,.1)", b:"rgba(249,115,22,.22)"},
              ].map(({icon,label,val,sub,c,bg,b})=>(
                <div key={label} className="card" style={{borderRadius:18,padding:"15px 16px",background:bg,border:`1px solid ${b}`,display:"flex",alignItems:"center",gap:14}}>
                  <div style={{width:42,height:42,borderRadius:12,background:"rgba(255,255,255,.06)",border:"1px solid rgba(255,255,255,.08)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0}}>{icon}</div>
                  <div>
                    <div style={{fontSize:9,fontWeight:700,letterSpacing:"1.5px",color:"rgba(200,255,230,.4)",marginBottom:3}}>{label}</div>
                    <div style={{fontWeight:700,fontSize:13,color:c}}>{val}</div>
                    <div style={{fontSize:11,color:"rgba(200,255,230,.38)",marginTop:2}}>{sub}</div>
                  </div>
                </div>
              ))}
              <ImgPH h="120px" label="Service Area Map" sub="Singapore island-wide" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="wrap" style={{paddingTop:28,paddingBottom:28,borderTop:"1px solid rgba(0,230,118,.08)",background:"rgba(0,0,0,.28)"}}>
        <div className="inner" style={{display:"flex",flexDirection:"column",alignItems:"center",gap:14,textAlign:"center"}}>
          <div style={{display:"flex",alignItems:"center",gap:10}}>
            <div style={{width:28,height:28,borderRadius:8,background:"linear-gradient(135deg,#00c896,#00e676)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:14}}>🔧</div>
            <span style={{fontWeight:900,fontSize:14}}>Washer<span className="grad-green">Troubleshoot</span>SG</span>
          </div>
          <p style={{fontSize:12,color:"rgba(200,255,230,.28)",margin:0}}>© 2026 WashertroubleshootSG · Singapore · All rights reserved</p>
          <div style={{display:"flex",gap:20}}>
            {["Privacy","Terms","FAQ"].map(l=><a key={l} href="#" style={{fontSize:12,color:"rgba(200,255,230,.35)",textDecoration:"none"}}>{l}</a>)}
          </div>
        </div>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </footer>

      {/* ── FLOATING WHATSAPP ── */}
      <a href="https://wa.me/6584130016" target="_blank" rel="noopener noreferrer"
        style={{position:"fixed",bottom:22,right:18,zIndex:200,display:"flex",alignItems:"center",gap:8,
          background:"linear-gradient(135deg,#25d366,#128c7e)",color:"#fff",fontWeight:700,fontSize:14,
          padding:"12px 18px",borderRadius:50,textDecoration:"none",
          boxShadow:"0 8px 28px rgba(37,211,102,.5)",transition:"transform .2s"}}
        onMouseEnter={e=>e.currentTarget.style.transform="scale(1.06)"}
        onMouseLeave={e=>e.currentTarget.style.transform="scale(1)"}>
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.117.549 4.107 1.512 5.84L.057 23.009a.75.75 0 00.917.937l5.297-1.475A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.737 9.737 0 01-5.016-1.392l-.36-.213-3.735 1.04 1.016-3.617-.233-.372A9.714 9.714 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
        </svg>
        <span id="wa-txt" style={{display:"none"}}>Chat on WhatsApp</span>
        <style>{`@media(min-width:480px){#wa-txt{display:inline!important}}`}</style>
      </a>
    </div>
  );
}