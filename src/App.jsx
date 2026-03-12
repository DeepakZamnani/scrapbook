import { useState, useEffect } from "react";

const pages = [
  {
    id: 1, title: "Cover Page", emoji: "🏅",
    bg: "linear-gradient(135deg, #ff9933 0%, #ffffff 50%, #138808 100%)",
    stamp: "✦ INDIA ✦", stampColor: "#navy",
    sections: [
      { label: "Title: 'The Olympic Games'", x: 12, y: 8, w: 76, h: 12, type: "title" },
      { label: "✏️ Draw / Paste\nOlympic Rings", x: 28, y: 23, w: 44, h: 22, type: "image", tape: "saffron" },
      { label: "✏️ Olympic Torch", x: 4, y: 22, w: 20, h: 24, type: "image" },
      { label: "✏️ Indian Flag", x: 76, y: 22, w: 20, h: 24, type: "image" },
      { label: "Scrapbook by: [Your Name]", x: 18, y: 49, w: 64, h: 9, type: "text" },
      { label: "Class & Roll No.", x: 25, y: 61, w: 50, h: 8, type: "text" },
    ],
    tip: "Use saffron, white & green for the decorative border. Paste an Olympic logo printout at the center!",
  },
  {
    id: 2, title: "Origin of Olympics", emoji: "🏛️",
    bg: "linear-gradient(160deg, #f5e6c8 0%, #ede0c4 100%)",
    stamp: "776 BC", stampColor: "#8b4513",
    sections: [
      { label: "Page Title: 'How It All Began'", x: 8, y: 5, w: 84, h: 10, type: "title" },
      { label: "✏️ Draw / Paste\nMap of Ancient Greece\nor City of Olympia", x: 4, y: 18, w: 42, h: 34, type: "image", tape: "green" },
      { label: "Write: When & where the first Olympics was held (776 BC, Olympia, Greece). It was held to honor the Greek god Zeus. Only free Greek men could compete.", x: 50, y: 18, w: 46, h: 34, type: "text" },
      { label: "📅 Timeline: 776 BC → 393 AD (banned) → 1896 (revived in Athens, Greece)", x: 4, y: 56, w: 92, h: 13, type: "timeline" },
      { label: "💡 Fun Fact: The gap between Olympics is still called the 'Olympiad'", x: 8, y: 73, w: 84, h: 14, type: "factbox" },
    ],
    tip: "Draw a small ancient Greek temple. Use earthy brown and gold pens for borders.",
  },
  {
    id: 3, title: "Flag & Symbols", emoji: "🚩",
    bg: "linear-gradient(160deg, #e8f4fd 0%, #dceefb 100%)",
    stamp: "UNITY", stampColor: "#1a6fa8",
    sections: [
      { label: "Page Title: 'The Olympic Flag & Symbols'", x: 8, y: 5, w: 84, h: 10, type: "title" },
      { label: "✏️ Draw the 5 Olympic Rings\n(Blue · Yellow · Black · Green · Red)", x: 4, y: 18, w: 56, h: 28, type: "image", tape: "blue" },
      { label: "Each ring = one continent:\n🔵 Europe  🟡 Asia\n⚫ Africa  🟢 Oceania\n🔴 Americas", x: 63, y: 18, w: 33, h: 28, type: "text" },
      { label: "✏️ Draw: Olympic Torch", x: 4, y: 50, w: 26, h: 30, type: "image" },
      { label: "Olympic Motto: 'Citius, Altius, Fortius'\nFaster · Higher · Stronger\n\nThe white flag background means peace between all nations.", x: 33, y: 50, w: 63, h: 30, type: "text" },
    ],
    tip: "Color rings yourself — ONLY in official colors! Draw them large & bold.",
  },
  {
    id: 4, title: "Games in Ancient Times", emoji: "⚡",
    bg: "linear-gradient(160deg, #fdf3e3 0%, #fce8c3 100%)",
    stamp: "ANCIENT", stampColor: "#c0392b",
    sections: [
      { label: "Page Title: 'The Ancient Olympic Games'", x: 8, y: 5, w: 84, h: 10, type: "title" },
      { label: "✏️ Draw / Paste\nAncient Greek athletes\nor stadium (Colosseum)", x: 4, y: 18, w: 42, h: 34, type: "image", tape: "saffron" },
      { label: "Write: Only Greek men could participate. Events included running, wrestling, chariot racing, discus & javelin. Winners received olive leaf wreaths — not medals!", x: 50, y: 18, w: 46, h: 34, type: "text" },
      { label: "🏅 Events: Running 🏃 | Wrestling 🤼 | Discus 🥏 | Chariot Race 🏇 | Javelin 🎯", x: 4, y: 56, w: 92, h: 14, type: "eventstrip" },
      { label: "💡 Prize was an olive wreath — they competed for glory, not gold!", x: 8, y: 74, w: 84, h: 13, type: "factbox" },
    ],
    tip: "Draw an olive leaf wreath — the ancient prize for winners. Use green pencil!",
  },
  {
    id: 5, title: "Games in Modern Times", emoji: "🌍",
    bg: "linear-gradient(160deg, #eafaf1 0%, #d5f5e3 100%)",
    stamp: "1896 AD", stampColor: "#1e8449",
    sections: [
      { label: "Page Title: 'The Modern Olympic Games'", x: 8, y: 5, w: 84, h: 10, type: "title" },
      { label: "Write: Pierre de Coubertin revived Olympics in 1896 in Athens. First modern games had 14 countries. Today 200+ nations participate!", x: 4, y: 18, w: 55, h: 28, type: "text" },
      { label: "✏️ Paste: Modern Olympic Stadium photo", x: 62, y: 18, w: 34, h: 28, type: "image", tape: "green" },
      { label: "☀️ Summer Olympics\n1896 Athens → 2024 Paris\n(held every 4 years)", x: 4, y: 50, w: 44, h: 22, type: "text" },
      { label: "❄️ Winter Olympics\nSkiing, Ice Skating,\nSnowboarding (separate)", x: 52, y: 50, w: 44, h: 22, type: "text" },
      { label: "⭐ India's Journey: First Olympics in 1900 Paris · First Gold (Hockey Team) in 1928 Amsterdam", x: 4, y: 76, w: 92, h: 13, type: "highlight" },
    ],
    tip: "Make a mini world map and mark 5 cities that hosted the Olympics!",
  },
  {
    id: 6, title: "Olympic Ceremonies", emoji: "🎆",
    bg: "linear-gradient(160deg, #fef9e7 0%, #fef3cd 100%)",
    stamp: "GLORY", stampColor: "#b7770d",
    sections: [
      { label: "Page Title: 'The Grand Ceremonies'", x: 8, y: 5, w: 84, h: 10, type: "title" },
      { label: "✏️ Paste: Opening Ceremony — Parade of Nations photo", x: 4, y: 17, w: 44, h: 30, type: "image", tape: "saffron" },
      { label: "Opening Ceremony:\nParade of athletes, torch lighting, host country performs a grand show. Greece always enters first!", x: 52, y: 17, w: 44, h: 30, type: "text" },
      { label: "✏️ Draw: Gold / Silver / Bronze Podium", x: 4, y: 52, w: 34, h: 30, type: "image" },
      { label: "Medal Ceremony:\nNational anthem plays, flag is raised.\n🥇 Gold = 1st place\n🥈 Silver = 2nd place\n🥉 Bronze = 3rd place\n\nClosing: Flag handed to next host city.", x: 42, y: 52, w: 54, h: 30, type: "text" },
    ],
    tip: "Draw a 3-step podium — color the steps gold, silver and bronze!",
  },
  {
    id: 7, title: "India's Olympic Heroes", emoji: "🇮🇳",
    bg: "linear-gradient(160deg, #fff5f5 0%, #ffe8e8 100%)",
    stamp: "JAI HIND", stampColor: "#c0392b",
    sections: [
      { label: "Page Title: 'India's Olympic Champions'", x: 8, y: 4, w: 84, h: 10, type: "title" },
      { label: "✏️ Neeraj Chopra\n🥇 Javelin · Tokyo 2020\n(India's 1st Athletics Gold)", x: 2, y: 17, w: 31, h: 30, type: "card" },
      { label: "✏️ P.V. Sindhu\n🥈 Badminton\nRio 2016\n🥉 Tokyo 2020", x: 35, y: 17, w: 29, h: 30, type: "card" },
      { label: "✏️ Mary Kom\n🥉 Boxing\nLondon 2012\n'Magnificent Mary'", x: 66, y: 17, w: 31, h: 30, type: "card" },
      { label: "🏒 India's Hockey Golden Era: 8 Olympic Golds (1928–1980) · Dhyan Chand — greatest ever", x: 2, y: 51, w: 62, h: 18, type: "highlight" },
      { label: "✏️ Dhyan Chand\n🏒 Hockey · 3 Golds\n1928, 1932, 1936", x: 66, y: 51, w: 31, h: 18, type: "card" },
      { label: "⭐ Abhinav Bindra — India's FIRST individual Olympic Gold (Shooting, Beijing 2008)", x: 2, y: 73, w: 96, h: 14, type: "highlight" },
    ],
    tip: "Put a gold/silver/bronze star sticker next to each hero's name. Very impressive!",
  },
];

const typeStyles = {
  title:     { bg: "rgba(255,200,0,0.18)", border: "#e6a817", label: "📌 HEADING", labelColor: "#b7770d" },
  image:     { bg: "rgba(100,180,255,0.15)", border: "#3a9fd6", label: "📷 IMAGE / DRAWING", labelColor: "#1a6fa8" },
  text:      { bg: "rgba(80,200,120,0.13)", border: "#2ecc71", label: "✍️ WRITE HERE", labelColor: "#1e8449" },
  timeline:  { bg: "rgba(255,140,0,0.13)", border: "#e67e22", label: "📅 TIMELINE", labelColor: "#a04000" },
  factbox:   { bg: "rgba(180,80,220,0.12)", border: "#9b59b6", label: "💡 FACT BOX", labelColor: "#6c3483" },
  eventstrip:{ bg: "rgba(255,220,0,0.18)", border: "#f1c40f", label: "🏅 EVENTS", labelColor: "#9a7d0a" },
  highlight: { bg: "rgba(255,60,60,0.10)", border: "#e74c3c", label: "⭐ KEY FACT", labelColor: "#922b21" },
  card:      { bg: "rgba(0,200,180,0.13)", border: "#1abc9c", label: "🏆 HERO CARD", labelColor: "#0e6655" },
};

const tapeColors = {
  saffron: "#ff9933",
  green: "#138808",
  blue: "#2471a3",
};

export default function App() {
  const [active, setActive] = useState(0);
  const [animKey, setAnimKey] = useState(0);
  const page = pages[active];

  const goTo = (i) => { setActive(i); setAnimKey(k => k + 1); };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Playfair+Display:wght@700&display=swap');
      @keyframes fadeSlide { from { opacity:0; transform:translateY(14px) scale(0.98); } to { opacity:1; transform:none; } }
      @keyframes stampIn { from { opacity:0; transform:rotate(-15deg) scale(1.4); } to { opacity:1; transform:rotate(-12deg) scale(1); } }
      @keyframes tapeWiggle { from { transform:rotate(-2deg) scaleX(0); } to { transform:rotate(-2deg) scaleX(1); } }
      @keyframes sparkle { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(1.3)} }
      .section-box { animation: fadeSlide 0.35s ease both; }
      .stamp { animation: stampIn 0.4s cubic-bezier(.36,.07,.19,.97) both; }
      .tape { animation: tapeWiggle 0.3s ease both; transform-origin: left center; }
      .page-canvas { animation: fadeSlide 0.3s ease both; }
      .tab-btn:hover { transform: translateY(-2px) scale(1.05) !important; }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  return (
    <div style={{ fontFamily: "'Caveat', cursive", background: "#2c1810", minHeight: "100vh", padding: "16px", position: "relative", overflow: "hidden" }}>

      {/* Background texture dots */}
      {Array.from({length: 30}).map((_, i) => (
        <div key={i} style={{ position:"fixed", width: 3, height: 3, borderRadius:"50%", background:"rgba(255,180,50,0.15)", left:`${(i*37)%100}%`, top:`${(i*53)%100}%`, pointerEvents:"none" }} />
      ))}

      {/* Header */}
      <div style={{ textAlign:"center", marginBottom: 16, position:"relative" }}>
        <div style={{ fontSize: 11, color:"#c8a96e", letterSpacing: 4, textTransform:"uppercase", marginBottom: 4, fontFamily:"Georgia, serif" }}>
          ✦ Olympic Scrapbook ✦
        </div>
        <h1 style={{ fontFamily:"'Playfair Display', serif", fontSize: 26, color:"#ffd700", margin: 0, textShadow:"0 2px 12px rgba(255,200,0,0.3)", letterSpacing: 1 }}>
          India & The Olympics
        </h1>
        <p style={{ fontSize: 13, color:"#d4a96a", margin:"4px 0 0", fontFamily:"Georgia,serif" }}>
          Scrapbook Layout Guide · Click a page to explore
        </p>
      </div>

      {/* Page tabs */}
      <div style={{ display:"flex", gap: 6, flexWrap:"wrap", justifyContent:"center", marginBottom: 16 }}>
        {pages.map((p, i) => (
          <button key={p.id} className="tab-btn" onClick={() => goTo(i)} style={{
            padding:"6px 14px", borderRadius:20, cursor:"pointer", fontSize:13,
            fontFamily:"'Caveat', cursive", fontWeight: 700,
            border:`2px solid ${active===i ? "#ffd700" : "#5a3a1a"}`,
            background: active===i ? "#ffd700" : "#3d2010",
            color: active===i ? "#2c1810" : "#d4a96a",
            transition:"all 0.2s", boxShadow: active===i ? "0 0 12px rgba(255,215,0,0.5)" : "none",
          }}>
            {p.emoji} {p.title}
          </button>
        ))}
      </div>

      {/* Main scrapbook page */}
      <div key={animKey} className="page-canvas" style={{ position:"relative", maxWidth: 700, margin:"0 auto" }}>

        {/* Paper shadow */}
        <div style={{ position:"absolute", inset:0, transform:"rotate(1.5deg) translate(6px,6px)", background:"rgba(0,0,0,0.35)", borderRadius: 8, zIndex:0 }} />
        <div style={{ position:"absolute", inset:0, transform:"rotate(-0.8deg) translate(-4px,3px)", background:"rgba(0,0,0,0.2)", borderRadius: 8, zIndex:0 }} />

        {/* Page itself */}
        <div style={{ position:"relative", zIndex:1, background: page.bg, borderRadius: 8, border:"3px solid rgba(255,255,255,0.6)", boxShadow:"0 8px 32px rgba(0,0,0,0.4)", overflow:"hidden", aspectRatio:"3/4" }}>

          {/* Ruled lines */}
          {Array.from({length:30}).map((_,i) => (
            <div key={i} style={{ position:"absolute", left:0, right:0, top:`${(i+1)*3.4}%`, height:1, background:"rgba(100,120,200,0.1)" }} />
          ))}

          {/* Red margin line */}
          <div style={{ position:"absolute", top:0, bottom:0, left:"9%", width:1.5, background:"rgba(220,60,60,0.3)" }} />

          {/* Spiral holes */}
          {[12,25,38,51,64,77,90].map((y,i) => (
            <div key={i} style={{ position:"absolute", left:"4%", top:`${y}%`, transform:"translate(-50%,-50%)", width:14, height:14, borderRadius:"50%", background:"rgba(255,255,255,0.7)", border:"2px solid rgba(0,0,0,0.15)", boxShadow:"inset 0 1px 3px rgba(0,0,0,0.2)" }} />
          ))}

          {/* Decorative corner flourishes */}
          {[{t:1,l:1},{t:1,r:1},{b:1,l:1},{b:1,r:1}].map((c,i) => (
            <div key={i} style={{ position:"absolute", ...(c.t?{top:"1%"}:{bottom:"1%"}), ...(c.l?{left:"2%"}:{right:"2%"}), fontSize:18, opacity:0.3, color:"#8b4513", lineHeight:1 }}>
              {i%2===0?"❧":"❦"}
            </div>
          ))}

          {/* Stamp */}
          <div className="stamp" style={{ position:"absolute", right:"5%", top:"3%", background:"rgba(255,255,255,0.15)", border:`3px solid ${page.stamp === "JAI HIND" ? "#c0392b" : "#8b4513"}`, borderRadius:6, padding:"3px 10px", transform:"rotate(-12deg)", fontSize:13, fontWeight:700, color: page.stamp === "JAI HIND" ? "#c0392b" : "#8b4513", letterSpacing:2, fontFamily:"Georgia,serif", opacity:0.7 }}>
            {page.stamp}
          </div>

          {/* Sections */}
          {page.sections.map((sec, i) => {
            const s = typeStyles[sec.type] || typeStyles.text;
            return (
              <div key={i} className="section-box" style={{ animationDelay:`${i*0.06}s`, position:"absolute", left:`${sec.x}%`, top:`${sec.y}%`, width:`${sec.w}%`, height:`${sec.h}%` }}>
                {/* Washi tape if needed */}
                {sec.tape && (
                  <div className="tape" style={{ animationDelay:`${i*0.06+0.1}s`, position:"absolute", top:"-5px", left:"15%", width:"30%", height:10, background:tapeColors[sec.tape], opacity:0.65, borderRadius:2, zIndex:10 }} />
                )}
                <div style={{ width:"100%", height:"100%", background:s.bg, border:`2px dashed ${s.border}`, borderRadius:5, padding:"5px 6px", overflow:"hidden", display:"flex", flexDirection:"column", backdropFilter:"blur(2px)" }}>
                  <div style={{ fontSize:8, fontWeight:700, color:s.labelColor, letterSpacing:0.5, marginBottom:3, fontFamily:"Georgia,serif", textTransform:"uppercase" }}>
                    {s.label}
                  </div>
                  <div style={{ fontSize:10.5, color:"#2c1810", lineHeight:1.4, fontFamily:"'Caveat', cursive", fontWeight:600, whiteSpace:"pre-line" }}>
                    {sec.label}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Page number */}
          <div style={{ position:"absolute", bottom:"1%", right:"3%", fontSize:11, color:"rgba(0,0,0,0.3)", fontFamily:"Georgia,serif" }}>
            {page.id} / {pages.length}
          </div>
        </div>

        {/* Tip card below page */}
        <div style={{ marginTop:10, background:"#3d2010", border:"2px solid #8b5e2a", borderRadius:10, padding:"10px 16px", position:"relative", overflow:"hidden" }}>
          <div style={{ position:"absolute", left:0, top:0, bottom:0, width:4, background:"#ffd700", borderRadius:"10px 0 0 10px" }} />
          <span style={{ fontSize:12, color:"#ffd700", fontWeight:700, fontFamily:"Georgia,serif" }}>✦ Tip for Page {page.id}: </span>
          <span style={{ fontSize:12.5, color:"#e8c98a", fontFamily:"'Caveat', cursive" }}>{page.tip}</span>
        </div>
      </div>

      {/* Legend */}
      <div style={{ maxWidth:700, margin:"12px auto 0", background:"#3d2010", border:"1.5px solid #5a3a1a", borderRadius:10, padding:"12px 14px" }}>
        <div style={{ fontSize:11, fontWeight:700, color:"#c8a96e", marginBottom:8, letterSpacing:2, textTransform:"uppercase", fontFamily:"Georgia,serif" }}>✦ Legend ✦</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:8 }}>
          {Object.entries(typeStyles).map(([k,v]) => (
            <div key={k} style={{ display:"flex", alignItems:"center", gap:5 }}>
              <div style={{ width:13, height:13, background:v.bg, border:`2px dashed ${v.border}`, borderRadius:3 }} />
              <span style={{ fontSize:10.5, color:"#d4a96a", fontFamily:"'Caveat', cursive" }}>{v.label}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ textAlign:"center", marginTop:12, fontSize:11, color:"#5a3a1a", fontFamily:"Georgia,serif", letterSpacing:2 }}>
        ✦ 7 PAGES · TAP TABS TO NAVIGATE ✦
      </div>
    </div>
  );
}