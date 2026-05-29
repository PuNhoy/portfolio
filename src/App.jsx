import { useState, useEffect, useRef } from "react";

// ── Media Query Hook ─────────────────────────────────────────────────────────
const useMedia = (query) => {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const handler = e => setMatch(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, [query]);
  return match;
};

// ── Global Styles ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:ital,wght@0,400;0,500;1,400&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --bg: #0a0a0f;
      --surface: #111118;
      --border: rgba(255,255,255,0.08);
      --accent: #7effd4;
      --accent2: #ff6b6b;
      --muted: #555568;
      --text: #e8e8f0;
    }
    .light {
      --bg: #f5f5f0;
      --surface: #ffffff;
      --border: rgba(0,0,0,0.10);
      --accent: #00c897;
      --accent2: #ff4040;
      --muted: #9999aa;
      --text: #111118;
    }

    html { scroll-behavior: smooth; }
    body {
      font-family: 'DM Mono', monospace;
      background: var(--bg);
      color: var(--text);
      transition: background .4s, color .4s;
      overflow-x: hidden;
    }

    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }

    @keyframes slideDown  { from { opacity:0; transform:translateY(-20px) } to { opacity:1; transform:translateY(0) } }
    @keyframes slideUp    { from { opacity:0; transform:translateY(40px)  } to { opacity:1; transform:translateY(0) } }
    @keyframes fadeIn     { from { opacity:0 } to { opacity:1 } }
    @keyframes scaleIn    { from { opacity:0; transform:scale(.9) } to { opacity:1; transform:scale(1) } }
    @keyframes float      { 0%,100%{ transform:translateY(0) } 50%{ transform:translateY(-12px) } }
    @keyframes glitch     { 0%,100%{ clip-path:inset(0 0 98% 0) } 20%{ clip-path:inset(30% 0 50% 0) } 40%{ clip-path:inset(70% 0 10% 0) } 60%{ clip-path:inset(10% 0 80% 0) } 80%{ clip-path:inset(60% 0 20% 0) } }
    @keyframes pulse-ring { 0%{ transform:scale(.9);opacity:.8 } 100%{ transform:scale(1.4);opacity:0 } }
    @keyframes marquee    { from{ transform:translateX(0) } to{ transform:translateX(-50%) } }
    @keyframes spin-slow  { from{ transform:rotate(0deg) } to{ transform:rotate(360deg) } }
    @keyframes blink      { 0%,100%{ opacity:1 } 50%{ opacity:0 } }
    @keyframes slideRight { from{ opacity:0;transform:translateX(-100%) } to{ opacity:1;transform:translateX(0) } }

    .animate-slide-down { animation: slideDown  .6s cubic-bezier(.16,1,.3,1) both }
    .animate-slide-up   { animation: slideUp    .7s cubic-bezier(.16,1,.3,1) both }
    .animate-fade-in    { animation: fadeIn     .8s ease both }
    .animate-scale-in   { animation: scaleIn    .6s cubic-bezier(.16,1,.3,1) both }
    .animate-float      { animation: float      4s ease-in-out infinite }
    .animate-spin-slow  { animation: spin-slow 12s linear infinite }
    .animate-marquee    { animation: marquee   22s linear infinite }

    .delay-100 { animation-delay: .10s }
    .delay-200 { animation-delay: .20s }
    .delay-300 { animation-delay: .30s }
    .delay-400 { animation-delay: .40s }
    .delay-500 { animation-delay: .50s }
    .delay-700 { animation-delay: .70s }

    .reveal { opacity:0; transform:translateY(36px); transition: opacity .7s ease, transform .7s cubic-bezier(.16,1,.3,1); }
    .reveal.visible { opacity:1; transform:translateY(0); }

    .noise::before {
      content:''; position:fixed; inset:0; pointer-events:none; z-index:999;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");
      background-size: 128px; opacity: .35;
    }

    .glitch-wrap { position:relative; }
    .glitch-wrap::before, .glitch-wrap::after {
      content: attr(data-text); position:absolute; left:0; top:0; width:100%; height:100%; background: var(--bg);
    }
    .glitch-wrap::before { color:var(--accent); animation:glitch 3s infinite; left:2px; text-shadow:-2px 0 var(--accent2); }
    .glitch-wrap::after  { color:var(--accent2); animation:glitch 3s infinite 1.5s; left:-2px; text-shadow:2px 0 var(--accent); }

    .card-hover { transition: transform .3s ease, box-shadow .3s ease; }
    .card-hover:hover { transform:translateY(-5px) scale(1.01); box-shadow:0 20px 50px rgba(0,0,0,.4),0 0 28px rgba(126,255,212,.08); }

    .skill-bar-fill { width:0; transition:width 1.2s cubic-bezier(.16,1,.3,1); }
    .skill-bar-fill.animated { width:var(--target-width); }

    .nav-link { position:relative; }
    .nav-link::after { content:''; position:absolute; bottom:-2px; left:0; width:0; height:1px; background:var(--accent); transition:width .3s ease; }
    .nav-link:hover::after, .nav-link.active::after { width:100%; }

    .section-title::before { content:''; display:block; width:40px; height:2px; background:var(--accent); margin-bottom:12px; }

    .tag { background:rgba(126,255,212,.08); border:1px solid rgba(126,255,212,.2); color:var(--accent); font-size:.68rem; padding:2px 10px; border-radius:999px; font-family:'DM Mono',monospace; }

    #cursor-glow { pointer-events:none; position:fixed; width:380px; height:380px; border-radius:50%; background:radial-gradient(circle,rgba(126,255,212,.06) 0%,transparent 70%); transform:translate(-50%,-50%); transition:left .1s,top .1s; z-index:0; }

    /* Mobile drawer */
    .drawer {
      position: fixed; top:0; left:0; bottom:0; width:75vw; max-width:300px;
      background: var(--surface); border-right:1px solid var(--border);
      z-index:200; transform:translateX(-100%); transition:transform .35s cubic-bezier(.16,1,.3,1);
      display:flex; flex-direction:column; padding:80px 32px 40px;
      gap:8px; box-shadow: 4px 0 40px rgba(0,0,0,.4);
    }
    .drawer.open { transform:translateX(0); }
    .drawer-overlay {
      position:fixed; inset:0; background:rgba(0,0,0,.5); z-index:199;
      opacity:0; pointer-events:none; transition:opacity .3s;
    }
    .drawer-overlay.open { opacity:1; pointer-events:all; }

    /* Responsive utilities */
    @media (max-width: 768px) {
      .hide-mobile { display:none !important; }
    }
    @media (min-width: 769px) {
      .hide-desktop { display:none !important; }
    }
  `}</style>
);

// ── Cursor Glow ──────────────────────────────────────────────────────────────
const CursorGlow = () => {
  const ref = useRef(null);
  useEffect(() => {
    const move = e => { if (ref.current) { ref.current.style.left = e.clientX+"px"; ref.current.style.top = e.clientY+"px"; } };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);
  return <div id="cursor-glow" ref={ref} />;
};

// ── Scroll Reveal Hook ───────────────────────────────────────────────────────
const useReveal = () => {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } });
    }, { threshold: 0.1 });
    document.querySelectorAll(".reveal").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);
};

// ── Navbar ───────────────────────────────────────────────────────────────────
const Navbar = ({ dark, toggleDark }) => {
  const [scrolled, setScrolled]   = useState(false);
  const [active,   setActive]     = useState("home");
  const [drawerOpen, setDrawer]   = useState(false);
  const isMobile = useMedia("(max-width: 768px)");

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  // lock body scroll when drawer open
  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const links = ["home","about","skills","projects","contact"];
  const goto = id => {
    document.getElementById(id)?.scrollIntoView({ behavior:"smooth" });
    setActive(id); setDrawer(false);
  };

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) setActive(e.target.id); });
    }, { threshold: 0.45 });
    links.forEach(id => { const el = document.getElementById(id); if (el) obs.observe(el); });
    return () => obs.disconnect();
  }, []);

  return (
    <>
      {/* ── Top bar ── */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100, height:64,
        background: scrolled ? "rgba(10,10,15,.88)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid var(--border)" : "none",
        transition:"all .4s ease",
        padding:"0 5vw", display:"flex", alignItems:"center", justifyContent:"space-between",
      }} className="animate-slide-down">

        {/* Logo */}
        <div onClick={() => goto("home")} style={{ cursor:"pointer", display:"flex", alignItems:"center", gap:10, zIndex:1 }}>
          <div style={{ width:32, height:32, borderRadius:8, background:"var(--accent)", display:"grid", placeItems:"center", fontFamily:"'Syne'", fontWeight:800, fontSize:16, color:"#0a0a0f" }}>A</div>
          <span style={{ fontFamily:"'Syne'", fontWeight:700, fontSize:16, letterSpacing:"-.02em" }}>
            Alex<span style={{ color:"var(--accent)" }}>.</span>dev
          </span>
        </div>

        {/* Desktop links */}
        <div className="hide-mobile" style={{ display:"flex", gap:28, alignItems:"center" }}>
          {links.map(l => (
            <button key={l} onClick={() => goto(l)} className={`nav-link ${active===l?"active":""}`}
              style={{ background:"none", border:"none", cursor:"pointer", color:"var(--text)", fontFamily:"'DM Mono'", fontSize:".78rem", textTransform:"capitalize", letterSpacing:".08em", padding:"4px 0" }}>
              {l}
            </button>
          ))}
          <button onClick={toggleDark} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:8, width:36, height:36, cursor:"pointer", fontSize:16, display:"grid", placeItems:"center" }}>
            {dark?"☀️":"🌙"}
          </button>
          <button onClick={() => goto("contact")} style={{ background:"var(--accent)", color:"#0a0a0f", border:"none", borderRadius:8, padding:"8px 20px", fontFamily:"'Syne'", fontWeight:700, fontSize:".82rem", cursor:"pointer", letterSpacing:".04em" }}>
            Hire Me
          </button>
        </div>

        {/* Mobile right: dark toggle + hamburger */}
        <div className="hide-desktop" style={{ display:"flex", alignItems:"center", gap:10 }}>
          <button onClick={toggleDark} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:8, width:36, height:36, cursor:"pointer", fontSize:15, display:"grid", placeItems:"center" }}>
            {dark?"☀️":"🌙"}
          </button>
          <button onClick={() => setDrawer(o=>!o)} style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:8, width:36, height:36, cursor:"pointer", display:"grid", placeItems:"center", fontSize:18, color:"var(--text)" }}>
            {drawerOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* ── Mobile drawer overlay ── */}
      <div className={`drawer-overlay ${drawerOpen?"open":""}`} onClick={() => setDrawer(false)} />

      {/* ── Mobile drawer ── */}
      <div className={`drawer ${drawerOpen?"open":""}`}>
        <div style={{ fontFamily:"'Syne'", fontWeight:700, fontSize:"1.1rem", marginBottom:24 }}>
          Alex<span style={{ color:"var(--accent)" }}>.</span>dev
        </div>
        {links.map((l,i) => (
          <button key={l} onClick={() => goto(l)} style={{
            background: active===l ? "rgba(126,255,212,.08)" : "none",
            border: active===l ? "1px solid rgba(126,255,212,.2)" : "1px solid transparent",
            borderRadius:10, padding:"14px 18px", cursor:"pointer", color:"var(--text)",
            fontFamily:"'Popints'", fontWeight:600, fontSize:"2rem", textTransform:"capitalize",
            textAlign:"left", transition:"all .2s",
          }}>
            {active===l && <span style={{ color:"var(--accent)", marginRight:10 }}>▸</span>}
            {l}
          </button>
        ))}
        <div style={{ marginTop:"auto" }}>
          <button onClick={() => goto("contact")} style={{ width:"100%", background:"var(--accent)", color:"#0a0a0f", border:"none", borderRadius:10, padding:"14px", fontFamily:"'Syne'", fontWeight:700, fontSize:".9rem", cursor:"pointer" }}>
            Hire Me ✦
          </button>
        </div>
      </div>
    </>
  );
};

// ── Hero ─────────────────────────────────────────────────────────────────────
const Hero = () => {
  const [typed, setTyped] = useState("");
  const isMobile = useMedia("(max-width: 768px)");
  const roles = ["Full-Stack Developer","UI/UX Enthusiast","Open-Source Maker","Creative Coder"];

  useEffect(() => {
    let i=0, deleting=false, cur=0;
    const tick = () => {
      const word = roles[cur];
      if (!deleting) { setTyped(word.slice(0,i+1)); i++; if(i===word.length){ deleting=true; setTimeout(tick,1200); return; } }
      else { setTyped(word.slice(0,i-1)); i--; if(i===0){ deleting=false; cur=(cur+1)%roles.length; } }
      setTimeout(tick, deleting?50:80);
    };
    const t = setTimeout(tick,600);
    return () => clearTimeout(t);
  }, []);

  return (
    <section id="home" style={{ minHeight:"100vh", display:"flex", alignItems:"center", position:"relative", overflow:"hidden", padding: isMobile ? "100px 6vw 60px" : "100px 5vw 60px" }}>
      {/* Grid bg */}
      <div style={{ position:"absolute", inset:0, zIndex:0,
        backgroundImage:"linear-gradient(var(--border) 1px,transparent 1px),linear-gradient(90deg,var(--border) 1px,transparent 1px)",
        backgroundSize:"60px 60px",
        maskImage:"radial-gradient(ellipse 80% 60% at 50% 50%,black 30%,transparent 100%)" }} />

      {/* Orbs */}
      <div style={{ position:"absolute", width: isMobile?200:400, height: isMobile?200:400, borderRadius:"50%", background:"radial-gradient(circle,rgba(126,255,212,.12) 0%,transparent 70%)", top:"10%", right:"5%", zIndex:0 }} className="animate-float" />
      <div style={{ position:"absolute", width: isMobile?150:300, height: isMobile?150:300, borderRadius:"50%", background:"radial-gradient(circle,rgba(255,107,107,.08) 0%,transparent 70%)", bottom:"15%", left:"5%", zIndex:0 }} className="animate-float delay-500" />

      <div style={{ position:"relative", zIndex:1, width:"100%", maxWidth:1100, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", gap:40, flexDirection: isMobile?"column-reverse":"row" }}>

        {/* ── Left: text ── */}
        <div style={{ flex:1, minWidth:0 }}>
          <div className="animate-slide-up" style={{ color:"var(--accent)", fontFamily:"'DM Mono'", fontSize:".72rem", letterSpacing:".18em", textTransform:"uppercase", marginBottom:16, display:"flex", alignItems:"center", gap:12 }}>
            <span style={{ width:32, height:1, background:"var(--accent)", display:"inline-block" }} />
            Available for work · 2026
          </div>

          <h1 className="glitch-wrap animate-slide-up delay-100" data-text="Alex Morgan" style={{ fontFamily:"'Syne'", fontWeight:800, fontSize: isMobile?"clamp(2.4rem,10vw,3.5rem)":"clamp(3rem,6vw,6rem)", lineHeight:1, letterSpacing:"-.04em", marginBottom:20 }}>
            Alex Morgan
          </h1>

          <div className="animate-slide-up delay-200" style={{ fontFamily:"'Syne'", fontWeight:600, fontSize: isMobile?"1rem":"clamp(1rem,2.5vw,1.6rem)", color:"var(--muted)", marginBottom:28, minHeight:"2.2em" }}>
            <span style={{ color:"var(--text)" }}>{typed}</span>
            <span style={{ color:"var(--accent)", animation:"blink 1s step-end infinite" }}>|</span>
          </div>

          <p className="animate-slide-up delay-300" style={{ color:"var(--muted)", lineHeight:1.85, maxWidth:500, fontSize:".88rem", marginBottom: isMobile?36:48 }}>
            I craft pixel-perfect digital experiences that live at the intersection of engineering and design. Turning complex problems into elegant interfaces since 2018.
          </p>

          <div className="animate-slide-up delay-400" style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
            <button onClick={() => document.getElementById("projects")?.scrollIntoView({behavior:"smooth"})} style={{ background:"var(--accent)", color:"#0a0a0f", border:"none", borderRadius:10, padding: isMobile?"12px 24px":"14px 32px", fontFamily:"'Syne'", fontWeight:700, fontSize:".88rem", cursor:"pointer", display:"flex", alignItems:"center", gap:8, letterSpacing:".02em", boxShadow:"0 0 28px rgba(126,255,212,.3)" }}>
              View Work →
            </button>
            <button onClick={() => document.getElementById("contact")?.scrollIntoView({behavior:"smooth"})} style={{ background:"transparent", color:"var(--text)", border:"1px solid var(--border)", borderRadius:10, padding: isMobile?"12px 24px":"14px 32px", fontFamily:"'Syne'", fontWeight:600, fontSize:".88rem", cursor:"pointer" }}>
              Let's Talk
            </button>
          </div>

          {/* Stats */}
          <div className="animate-slide-up delay-500" style={{ display:"flex", gap: isMobile?24:40, marginTop: isMobile?40:60, flexWrap:"wrap" }}>
            {[["6+","Years"],["40+","Projects"],["20+","Clients"],["5★","Rating"]].map(([n,l]) => (
              <div key={l}>
                <div style={{ fontFamily:"'Syne'", fontWeight:800, fontSize: isMobile?"1.5rem":"2rem", color:"var(--accent)" }}>{n}</div>
                <div style={{ color:"var(--muted)", fontSize:".7rem", letterSpacing:".1em", textTransform:"uppercase" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right: profile photo ── */}
        <div className="animate-scale-in delay-300" style={{ position:"relative", flexShrink:0, display:"flex", justifyContent:"center" }}>
          <div style={{ position:"absolute", inset:-16, borderRadius:"50%", border:"1px dashed rgba(126,255,212,.28)" }} className="animate-spin-slow" />
          <div style={{ position:"absolute", inset:0, borderRadius:"50%", background:"radial-gradient(circle,rgba(126,255,212,.18) 0%,transparent 70%)", filter:"blur(20px)" }} />
          <div style={{ width: isMobile?220:280, height: isMobile?220:280, borderRadius:"50%", border:"3px solid rgba(126,255,212,.4)", overflow:"hidden", position:"relative", boxShadow:"0 0 60px rgba(126,255,212,.15)" }} className="animate-float">
            <img src="https://api.dicebear.com/9.x/avataaars/svg?seed=AlexMorgan&backgroundColor=111118" alt="Alex Morgan"
              style={{ width:"100%", height:"100%", objectFit:"cover", background:"var(--surface)" }} />
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(126,255,212,.08) 0%,transparent 60%)" }} />
          </div>
          {/* Badges — hidden on very small screens to avoid clipping */}
          {!isMobile && <>
            <div style={{ position:"absolute", bottom:10, left:-30, background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, padding:"10px 16px", display:"flex", gap:10, alignItems:"center", boxShadow:"0 16px 40px rgba(0,0,0,.4)" }} className="animate-slide-up delay-500">
              <span style={{ fontSize:18 }}>🏆</span>
              <div><div style={{ fontFamily:"'Syne'", fontWeight:700, fontSize:".82rem" }}>6+ Years</div><div style={{ color:"var(--muted)", fontSize:".68rem" }}>Experience</div></div>
            </div>
            <div style={{ position:"absolute", top:10, right:-30, background:"var(--surface)", border:"1px solid var(--border)", borderRadius:14, padding:"10px 16px", display:"flex", gap:10, alignItems:"center", boxShadow:"0 16px 40px rgba(0,0,0,.4)" }} className="animate-slide-up delay-400">
              <div style={{ width:8, height:8, borderRadius:"50%", background:"#4ade80", boxShadow:"0 0 8px #4ade80", flexShrink:0 }} />
              <div style={{ fontFamily:"'DM Mono'", fontSize:".7rem" }}>Available now</div>
            </div>
          </>}
        </div>
      </div>

      {/* Scroll cue */}
      <div style={{ position:"absolute", bottom:32, left:"50%", transform:"translateX(-50%)", display:"flex", flexDirection:"column", alignItems:"center", gap:6 }} className="animate-fade-in delay-700">
        <div style={{ width:1, height:40, background:"linear-gradient(to bottom,transparent,var(--accent))", animation:"slideDown 1.4s ease-in-out infinite" }} />
        <span style={{ color:"var(--muted)", fontSize:".65rem", letterSpacing:".15em", textTransform:"uppercase" }}>Scroll</span>
      </div>
    </section>
  );
};

// ── About ────────────────────────────────────────────────────────────────────
const About = () => {
  const isMobile = useMedia("(max-width: 768px)");
  return (
    <section id="about" style={{ padding: isMobile?"80px 6vw":"120px 5vw", background:"var(--surface)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap: isMobile?48:80, alignItems:"center" }}>

        {/* Avatar */}
        <div className="reveal" style={{ position:"relative", justifySelf:"center" }}>
          <div style={{ width: isMobile?200:260, height: isMobile?200:260, borderRadius:"30% 70% 70% 30% / 30% 30% 70% 70%", background:"linear-gradient(135deg,var(--accent) 0%,rgba(126,255,212,.2) 100%)", display:"grid", placeItems:"center", fontSize: isMobile?"4rem":"5rem", position:"relative", boxShadow:"0 0 50px rgba(126,255,212,.18)" }} className="animate-float">
            👨‍💻
            <div style={{ position:"absolute", inset:-14, borderRadius:"inherit", border:"1px solid rgba(126,255,212,.3)", animation:"pulse-ring 2s ease-out infinite" }} />
          </div>
          <div style={{ position:"absolute", bottom:-16, right: isMobile?-8:-16, background:"var(--bg)", border:"1px solid var(--border)", borderRadius:14, padding:"10px 16px", display:"flex", gap:10, alignItems:"center", boxShadow:"0 16px 36px rgba(0,0,0,.3)" }}>
            <div style={{ width:8, height:8, borderRadius:"50%", background:"#4ade80", boxShadow:"0 0 8px #4ade80" }} />
            <span style={{ fontFamily:"'DM Mono'", fontSize:".72rem" }}>Open to opportunities</span>
          </div>
        </div>

        {/* Text */}
        <div>
          <div className="reveal section-title" style={{ fontFamily:"'Syne'", fontWeight:800, fontSize: isMobile?"clamp(1.6rem,6vw,2.2rem)":"clamp(1.8rem,3.5vw,2.6rem)", lineHeight:1.1, marginBottom:20 }}>
            Building things that<br /><span style={{ color:"var(--accent)" }}>matter</span>
          </div>
          <p className="reveal delay-100" style={{ color:"var(--muted)", lineHeight:1.9, fontSize:".88rem", marginBottom:20 }}>
            I'm a full-stack engineer passionate about crafting seamless user experiences. With 6+ years of experience, I specialize in React, Node.js, and cloud architecture — shipping products used by thousands.
          </p>
          <p className="reveal delay-200" style={{ color:"var(--muted)", lineHeight:1.9, fontSize:".88rem", marginBottom:36 }}>
            When I'm not coding, you'll find me contributing to open-source, sketching UX wireframes, or exploring the mountains with my camera.
          </p>
          <div className="reveal delay-300" style={{ display:"flex", gap:10, flexWrap:"wrap" }}>
            {["React","Node.js","TypeScript","Figma","AWS","PostgreSQL","Next.js","Tailwind"].map(t=>(
              <span key={t} className="tag">{t}</span>
            ))}
          </div>
          <div className="reveal delay-400" style={{ marginTop:32 }}>
            <a href="#" style={{ color:"var(--accent)", fontFamily:"'Syne'", fontWeight:700, fontSize:".85rem", textDecoration:"none", display:"inline-flex", alignItems:"center", gap:8, borderBottom:"1px solid var(--accent)", paddingBottom:2 }}>
              Download Resume ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Skills ───────────────────────────────────────────────────────────────────
const skills = [
  { name:"React / Next.js", pct:95 },{ name:"TypeScript", pct:90 },
  { name:"Node.js / Express", pct:87 },{ name:"PostgreSQL", pct:80 },
  { name:"UI / UX Design", pct:85 },{ name:"AWS / Cloud", pct:75 },
];
const tools = ["VS Code","Figma","Docker","Git","Vercel","Linear","Notion","Postman","Turborepo","Prisma"];

const Skills = () => {
  const isMobile = useMedia("(max-width: 768px)");
  const barRefs = useRef([]);
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if(e.isIntersecting) e.target.classList.add("animated"); });
    }, { threshold:.4 });
    barRefs.current.forEach(r => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="skills" style={{ padding: isMobile?"80px 6vw":"120px 5vw" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="reveal section-title" style={{ fontFamily:"'Syne'", fontWeight:800, fontSize: isMobile?"clamp(1.6rem,6vw,2.2rem)":"clamp(1.8rem,3.5vw,2.6rem)", marginBottom:14 }}>Skills & Tools</div>
        <p className="reveal delay-100" style={{ color:"var(--muted)", fontSize:".88rem", marginBottom: isMobile?40:60, maxWidth:440 }}>
          Technologies I reach for when building production-grade software.
        </p>

        <div style={{ display:"grid", gridTemplateColumns: isMobile?"1fr":"1fr 1fr", gap: isMobile?40:60 }}>
          {/* Bars */}
          <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
            {skills.map((s,i) => (
              <div key={s.name} className="reveal" style={{ animationDelay:`${i*.08}s` }}>
                <div style={{ display:"flex", justifyContent:"space-between", marginBottom:8, fontSize:".78rem" }}>
                  <span style={{ fontFamily:"'Syne'", fontWeight:600 }}>{s.name}</span>
                  <span style={{ color:"var(--accent)" }}>{s.pct}%</span>
                </div>
                <div style={{ height:4, background:"var(--border)", borderRadius:2, overflow:"hidden" }}>
                  <div ref={el=>barRefs.current[i]=el} className="skill-bar-fill" style={{ "--target-width":`${s.pct}%`, height:"100%", background:"linear-gradient(90deg,var(--accent),rgba(126,255,212,.4))", borderRadius:2 }} />
                </div>
              </div>
            ))}
          </div>

          {/* Tool grid */}
          <div className="reveal delay-200" style={{ display:"flex", flexWrap:"wrap", gap:10, alignContent:"flex-start" }}>
            {tools.map(t => (
              <div key={t} className="card-hover" style={{ background:"var(--surface)", border:"1px solid var(--border)", borderRadius:10, padding:"10px 18px", fontSize:".78rem", fontFamily:"'DM Mono'", letterSpacing:".04em" }}>{t}</div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Projects ─────────────────────────────────────────────────────────────────
const projects = [
  { title:"NeuralChat", desc:"AI-powered chat platform with real-time collaboration. Built with Next.js, WebSockets, and OpenAI API.", tags:["Next.js","WebSocket","OpenAI"], color:"rgba(126,255,212,.1)", emoji:"🧠", link:"#" },
  { title:"Shopwave", desc:"Full-stack e-commerce engine with headless CMS, Stripe payments, and lightning-fast storefront.", tags:["React","Stripe","PostgreSQL"], color:"rgba(255,107,107,.1)", emoji:"🛒", link:"#" },
  { title:"Orbitly", desc:"SaaS analytics dashboard visualizing complex data with interactive D3 charts and real-time updates.", tags:["TypeScript","D3.js","AWS"], color:"rgba(167,139,250,.1)", emoji:"📊", link:"#" },
  { title:"DevOps CLI", desc:"Open-source command-line toolkit for automating deploy pipelines and monitoring services.", tags:["Node.js","Docker","Bash"], color:"rgba(251,191,36,.08)", emoji:"⚙️", link:"#" },
];

const Projects = () => {
  const isMobile = useMedia("(max-width: 768px)");
  const isTablet = useMedia("(max-width: 1024px)");
  const cols = isMobile ? "1fr" : isTablet ? "1fr 1fr" : "1fr 1fr";

  return (
    <section id="projects" style={{ padding: isMobile?"80px 6vw":"120px 5vw", background:"var(--surface)" }}>
      <div style={{ maxWidth:1100, margin:"0 auto" }}>
        <div className="reveal section-title" style={{ fontFamily:"'Syne'", fontWeight:800, fontSize: isMobile?"clamp(1.6rem,6vw,2.2rem)":"clamp(1.8rem,3.5vw,2.6rem)", marginBottom:14 }}>Featured Work</div>
        <p className="reveal delay-100" style={{ color:"var(--muted)", fontSize:".88rem", marginBottom: isMobile?40:60, maxWidth:440 }}>
          A selection of projects I'm proud of — from MVPs to production apps.
        </p>

        <div style={{ display:"grid", gridTemplateColumns:cols, gap:20 }}>
          {projects.map((p,i) => (
            <div key={p.title} className="reveal card-hover" style={{ background:p.color, border:"1px solid var(--border)", borderRadius:18, padding: isMobile?24:28, display:"flex", flexDirection:"column", gap:14, animationDelay:`${i*.1}s`, cursor:"pointer" }}>
              <div style={{ fontSize:"2rem" }}>{p.emoji}</div>
              <div style={{ fontFamily:"'Syne'", fontWeight:700, fontSize:"1.1rem" }}>{p.title}</div>
              <p style={{ color:"var(--muted)", fontSize:".82rem", lineHeight:1.8, flex:1 }}>{p.desc}</p>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {p.tags.map(t=><span key={t} className="tag">{t}</span>)}
              </div>
              <a href={p.link} style={{ color:"var(--accent)", fontFamily:"'Syne'", fontWeight:600, fontSize:".8rem", textDecoration:"none", marginTop:4, letterSpacing:".04em" }}>View Project →</a>
            </div>
          ))}
        </div>

        {/* Marquee */}
        <div className="reveal delay-400" style={{ marginTop: isMobile?48:72, overflow:"hidden", borderTop:"1px solid var(--border)", borderBottom:"1px solid var(--border)", padding:"18px 0" }}>
          <div className="animate-marquee" style={{ display:"flex", gap:48, whiteSpace:"nowrap", width:"200%" }}>
            {[...Array(2)].map((_,j)=>(
              <span key={j} style={{ display:"flex", gap:48 }}>
                {["React","TypeScript","Node.js","Figma","Next.js","AWS","Docker","PostgreSQL","Tailwind","GraphQL"].map(t=>(
                  <span key={t} style={{ color:"var(--muted)", fontFamily:"'DM Mono'", fontSize:".78rem", letterSpacing:".1em" }}>✦ {t}</span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

// ── Contact ──────────────────────────────────────────────────────────────────
const Contact = () => {
  const isMobile = useMedia("(max-width: 768px)");
  const [form, setForm] = useState({ name:"", email:"", message:"" });
  const [sent, setSent] = useState(false);
  const submit = e => { e.preventDefault(); setSent(true); };

  return (
    <section id="contact" style={{ padding: isMobile?"80px 6vw":"120px 5vw" }}>
      <div style={{ maxWidth:600, margin:"0 auto", textAlign:"center" }}>
        <div className="reveal section-title" style={{ fontFamily:"'Syne'", fontWeight:800, fontSize: isMobile?"clamp(1.6rem,6vw,2.2rem)":"clamp(1.8rem,3.5vw,2.6rem)", marginBottom:14, display:"flex", flexDirection:"column", alignItems:"center" }}>
          Let's Build Together
        </div>
        <p className="reveal delay-100" style={{ color:"var(--muted)", lineHeight:1.9, fontSize:".88rem", marginBottom: isMobile?36:52 }}>
          Got a project in mind? I'm available for freelance and full-time work. I reply within 24 hours.
        </p>

        {sent ? (
          <div className="animate-scale-in" style={{ background:"rgba(126,255,212,.08)", border:"1px solid rgba(126,255,212,.3)", borderRadius:18, padding: isMobile?32:48, display:"flex", flexDirection:"column", gap:14, alignItems:"center" }}>
            <div style={{ fontSize:"2.6rem" }}>✓</div>
            <div style={{ fontFamily:"'Syne'", fontWeight:700, fontSize:"1.2rem", color:"var(--accent)" }}>Message Sent!</div>
            <p style={{ color:"var(--muted)", fontSize:".84rem" }}>Thanks for reaching out. I'll get back to you shortly.</p>
          </div>
        ) : (
          <form onSubmit={submit} className="reveal delay-200" style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {[["name","Name","Your name"],["email","Email","your@email.com"]].map(([id,label,ph])=>(
              <div key={id} style={{ textAlign:"left" }}>
                <label style={{ display:"block", marginBottom:6, fontSize:".72rem", letterSpacing:".1em", textTransform:"uppercase", color:"var(--muted)" }}>{label}</label>
                <input required type={id==="email"?"email":"text"} placeholder={ph} value={form[id]} onChange={e=>setForm({...form,[id]:e.target.value})}
                  style={{ width:"100%", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:12, padding:"13px 16px", color:"var(--text)", fontFamily:"'DM Mono'", fontSize:".84rem", outline:"none", transition:"border .2s" }}
                  onFocus={e=>e.target.style.borderColor="var(--accent)"}
                  onBlur={e=>e.target.style.borderColor="var(--border)"}
                />
              </div>
            ))}
            <div style={{ textAlign:"left" }}>
              <label style={{ display:"block", marginBottom:6, fontSize:".72rem", letterSpacing:".1em", textTransform:"uppercase", color:"var(--muted)" }}>Message</label>
              <textarea required rows={5} placeholder="Tell me about your project..." value={form.message} onChange={e=>setForm({...form,message:e.target.value})}
                style={{ width:"100%", background:"var(--surface)", border:"1px solid var(--border)", borderRadius:12, padding:"13px 16px", color:"var(--text)", fontFamily:"'DM Mono'", fontSize:".84rem", outline:"none", resize:"vertical", transition:"border .2s" }}
                onFocus={e=>e.target.style.borderColor="var(--accent)"}
                onBlur={e=>e.target.style.borderColor="var(--border)"}
              />
            </div>
            <button type="submit" style={{ background:"var(--accent)", color:"#0a0a0f", border:"none", borderRadius:12, padding:"15px", fontFamily:"'Syne'", fontWeight:700, fontSize:".95rem", cursor:"pointer", marginTop:6, letterSpacing:".04em", boxShadow:"0 0 28px rgba(126,255,212,.25)", transition:"transform .2s,box-shadow .2s" }}
              onMouseEnter={e=>{e.target.style.transform="scale(1.02)";e.target.style.boxShadow="0 0 50px rgba(126,255,212,.4)";}}
              onMouseLeave={e=>{e.target.style.transform="scale(1)";e.target.style.boxShadow="0 0 28px rgba(126,255,212,.25)";}}>
              Send Message ✦
            </button>
          </form>
        )}

        {/* Socials */}
        <div className="reveal delay-300" style={{ display:"flex", justifyContent:"center", gap:16, marginTop: isMobile?40:56, flexWrap:"wrap" }}>
          {[["GitHub","🐙","#"],["LinkedIn","💼","#"],["Twitter","𝕏","#"],["Dribbble","🎨","#"]].map(([name,icon,href])=>(
            <a key={name} href={href} title={name} style={{ width:48, height:48, borderRadius:12, background:"var(--surface)", border:"1px solid var(--border)", display:"grid", placeItems:"center", fontSize:20, textDecoration:"none", transition:"border-color .2s,transform .2s" }}
              onMouseEnter={e=>{e.currentTarget.style.borderColor="var(--accent)";e.currentTarget.style.transform="translateY(-3px)";}}
              onMouseLeave={e=>{e.currentTarget.style.borderColor="var(--border)";e.currentTarget.style.transform="translateY(0)";}}>
              {icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

// ── Footer ───────────────────────────────────────────────────────────────────
const Footer = () => {
  const isMobile = useMedia("(max-width: 600px)");
  return (
    <footer style={{ borderTop:"1px solid var(--border)", padding: isMobile?"28px 6vw":"36px 5vw", display:"flex", flexDirection: isMobile?"column":"row", justifyContent:"space-between", alignItems: isMobile?"flex-start":"center", gap: isMobile?16:12 }}>
      <div style={{ fontFamily:"'Syne'", fontWeight:700, fontSize:"1rem" }}>
        Alex<span style={{ color:"var(--accent)" }}>.</span>dev
      </div>
      <div style={{ color:"var(--muted)", fontSize:".75rem", fontFamily:"'DM Mono'" }}>
        © 2026 Alex Morgan · Crafted with ☕ & React
      </div>
      <div style={{ display:"flex", gap:20 }}>
        {["Privacy","Terms","Sitemap"].map(l=>(
          <a key={l} href="#" style={{ color:"var(--muted)", fontSize:".75rem", textDecoration:"none", fontFamily:"'DM Mono'", transition:"color .2s" }}
            onMouseEnter={e=>e.target.style.color="var(--accent)"}
            onMouseLeave={e=>e.target.style.color="var(--muted)"}>
            {l}
          </a>
        ))}
      </div>
    </footer>
  );
};

// ── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [dark, setDark] = useState(true);
  useReveal();

  return (
    <div className={`noise ${dark?"":"light"}`} style={{ minHeight:"100vh" }}>
      <GlobalStyles />
      <CursorGlow />
      <Navbar dark={dark} toggleDark={() => setDark(d=>!d)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}