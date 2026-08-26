import React, { useState, useMemo } from "react";

/* ---------------------------------------------------------
   DATA — mock "happening near you" feed
   Each event belongs to a FLOW stage so the generator can
   build a sip → see → eat → hear night out.
--------------------------------------------------------- */
const CATEGORIES = [
  { id: "popup", label: "Pop-ups", emoji: "🎪" },
  { id: "party", label: "Parties", emoji: "🎉" },
  { id: "market", label: "Markets", emoji: "🛍️" },
  { id: "student", label: "Student", emoji: "🎓" },
  { id: "concert", label: "Concerts", emoji: "🎤" },
  { id: "food", label: "Cheap food", emoji: "🍔" },
  { id: "happyhour", label: "Happy hour", emoji: "🍻" },
  { id: "sports", label: "Sports", emoji: "⚽" },
  { id: "free", label: "Free", emoji: "🆓" },
  { id: "spontaneous", label: "Spontaneous", emoji: "✨" },
];

const EVENTS_PRAGUE = [
  { id: 1, name: "Kavárna Letná roastery pour-over", cat: "spontaneous", flow: "sip", emoji: "☕", price: 70, duration: 30, distance: 350, blurb: "Third-wave coffee bar, seats spilling onto the sidewalk." },
  { id: 2, name: "Náplavka riverside happy hour", cat: "happyhour", flow: "sip", emoji: "🍹", price: 90, duration: 45, distance: 900, blurb: "2-for-1 cocktails on the river steps until 19:00." },
  { id: 3, name: "Student vinyl swap, Karlín", cat: "student", flow: "see", emoji: "💿", price: 0, duration: 45, distance: 600, blurb: "Bring three records, leave with three different ones." },
  { id: 4, name: "Pop-up photography gallery, Holešovice", cat: "popup", flow: "see", emoji: "🎨", price: 60, duration: 40, distance: 450, blurb: "One-night-only show in a converted tram depot." },
  { id: 5, name: "Havelské tržiště flea stalls", cat: "market", flow: "see", emoji: "🛍️", price: 0, duration: 50, distance: 700, blurb: "Local vendors, secondhand clothes, fresh produce." },
  { id: 6, name: "5-a-side kickabout, Vítkov", cat: "sports", flow: "see", emoji: "⚽", price: 0, duration: 60, distance: 1100, blurb: "Turn up, get picked into a team, no gear needed." },
  { id: 7, name: "Street-cart fried cheese & fries", cat: "food", flow: "eat", emoji: "🍟", price: 110, duration: 25, distance: 300, blurb: "The 'smažák' stand everyone lines up for after dark." },
  { id: 8, name: "Hole-in-the-wall dumpling counter, Žižkov", cat: "food", flow: "eat", emoji: "🥟", price: 150, duration: 35, distance: 500, blurb: "Eight dumplings, standing room only, worth it." },
  { id: 9, name: "Late-night noodle window, Vinohrady", cat: "food", flow: "eat", emoji: "🍜", price: 130, duration: 30, distance: 650, blurb: "Order through the hatch, eat on the curb." },
  { id: 10, name: "Basement live music, Vlkova street", cat: "concert", flow: "hear", emoji: "🎵", price: 150, duration: 90, distance: 800, blurb: "No cover before 21:00, cash bar downstairs." },
  { id: 11, name: "Rooftop DJ set, Žižkov TV Tower area", cat: "party", flow: "hear", emoji: "🎧", price: 200, duration: 90, distance: 1200, blurb: "Sunset into night, entry cheaper before 22:00." },
  { id: 12, name: "Free open-air jazz trio, Kampa", cat: "concert", flow: "hear", emoji: "🎷", price: 0, duration: 60, distance: 400, blurb: "Courtyard session, bring something to sit on." },
  { id: 13, name: "Warehouse student party, Libeň", cat: "party", flow: "hear", emoji: "🪩", price: 100, duration: 120, distance: 1500, blurb: "Student ID gets you the door price, not the bar." },
  { id: 14, name: "Corner hospoda happy hour", cat: "happyhour", flow: "sip", emoji: "🍺", price: 50, duration: 30, distance: 250, blurb: "Half-price pints, 17:00–19:00 only." },
];

const EVENTS_BRNO = [
  { id: 101, name: "Kavárna Podnebí terrace espresso", cat: "spontaneous", flow: "sip", emoji: "☕", price: 60, duration: 30, distance: 300, blurb: "Rooftop-adjacent café loved by the film-fest crowd." },
  { id: 102, name: "Stará pekárna courtyard happy hour", cat: "happyhour", flow: "sip", emoji: "🍹", price: 80, duration: 45, distance: 850, blurb: "Cheap spritz on the old bakery's back patio." },
  { id: 103, name: "Masaryk Uni student board-game night", cat: "student", flow: "see", emoji: "🎲", price: 0, duration: 45, distance: 550, blurb: "Open table, faculty club basement, all levels welcome." },
  { id: 104, name: "Pop-up illustration show, Cejl", cat: "popup", flow: "see", emoji: "🎨", price: 50, duration: 40, distance: 500, blurb: "One-night exhibit in a repurposed textile mill." },
  { id: 105, name: "Zelný trh farmers stalls", cat: "market", flow: "see", emoji: "🛍️", price: 0, duration: 45, distance: 650, blurb: "Cabbage Market's evening stragglers — produce, pastries, junk-shop finds." },
  { id: 106, name: "Kraví hora pickup football", cat: "sports", flow: "see", emoji: "⚽", price: 0, duration: 60, distance: 1000, blurb: "Open-access pitch on the hill, join whoever's short a player." },
  { id: 107, name: "Bratislavská street langoš stand", cat: "food", flow: "eat", emoji: "🥙", price: 90, duration: 20, distance: 280, blurb: "Fried dough, garlic and cheese, eaten standing up." },
  { id: 108, name: "Hole-in-the-wall pho counter, Zábrdovice", cat: "food", flow: "eat", emoji: "🍜", price: 120, duration: 30, distance: 600, blurb: "Six stools, one pot, done by 22:00 most nights." },
  { id: 109, name: "Late-night burger hatch, Veveří", cat: "food", flow: "eat", emoji: "🍔", price: 140, duration: 30, distance: 700, blurb: "Order through the window, student prices after 20:00." },
  { id: 110, name: "Basement gig at Fléda", cat: "concert", flow: "hear", emoji: "🎵", price: 180, duration: 90, distance: 900, blurb: "Local indie and touring acts, cheap door before 21:30." },
  { id: 111, name: "Rooftop DJ set, Špilberk view", cat: "party", flow: "hear", emoji: "🎧", price: 190, duration: 90, distance: 1300, blurb: "Castle views, entry cheaper before 22:00." },
  { id: 112, name: "Free open-air jazz, Denisovy sady", cat: "concert", flow: "hear", emoji: "🎷", price: 0, duration: 60, distance: 450, blurb: "Park-bench session below the park's colonnade." },
  { id: 113, name: "Warehouse student party, Trnitá", cat: "party", flow: "hear", emoji: "🪩", price: 90, duration: 120, distance: 1600, blurb: "Student ID gets you the door price, not the bar." },
  { id: 114, name: "Pivnice happy hour, Old Town", cat: "happyhour", flow: "sip", emoji: "🍺", price: 45, duration: 30, distance: 220, blurb: "Half-price pints, 17:00–19:00 only." },
];

const CITIES = [
  { id: "prague", label: "Prague", events: EVENTS_PRAGUE },
  { id: "brno", label: "Brno", events: EVENTS_BRNO },
];

const FLOW = ["sip", "see", "eat", "hear"];
const FLOW_LABEL = { sip: "Warm up", see: "Wander", eat: "Eat", hear: "Go loud" };

const HOUR_OPTIONS = [1, 2, 3, 4, 5];
const BUDGET_OPTIONS = [100, 200, 400, 600, 800, 1000];

function formatTime(d) {
  return d.toTimeString().slice(0, 5);
}
function addMinutes(d, mins) {
  return new Date(d.getTime() + mins * 60000);
}
function kc(n) {
  return n === 0 ? "Free" : `${n} Kč`;
}

/* ---------------------------------------------------------
   PLAN GENERATOR
--------------------------------------------------------- */
function generatePlan(hours, budget, eventPool) {
  let remainingBudget = budget;
  let remainingMinutes = hours * 60;
  let clock = new Date();
  const used = new Set();
  const plan = [];

  for (const stage of FLOW) {
    const TRAVEL_BUFFER = 15;
    const options = eventPool.filter(
      (e) =>
        e.flow === stage &&
        !used.has(e.id) &&
        e.price <= remainingBudget &&
        e.duration + TRAVEL_BUFFER <= remainingMinutes
    );
    if (options.length === 0) continue;
    const pick = options[Math.floor(Math.random() * options.length)];
    plan.push({ ...pick, startTime: formatTime(clock) });
    used.add(pick.id);
    remainingBudget -= pick.price;
    remainingMinutes -= pick.duration + TRAVEL_BUFFER;
    clock = addMinutes(clock, pick.duration + TRAVEL_BUFFER);
  }

  return {
    stops: plan,
    spent: budget - remainingBudget,
    budget,
    minutesUsed: hours * 60 - remainingMinutes,
    totalMinutes: hours * 60,
  };
}

/* ---------------------------------------------------------
   APP
--------------------------------------------------------- */
export default function App() {
  const [cityId, setCityId] = useState("prague");
  const [activeFilters, setActiveFilters] = useState(new Set());
  const [sheetOpen, setSheetOpen] = useState(false);
  const [sheetStage, setSheetStage] = useState("setup"); // setup | result
  const [hours, setHours] = useState(3);
  const [budget, setBudget] = useState(400);
  const [plan, setPlan] = useState(null);

  const city = CITIES.find((c) => c.id === cityId);

  const toggleFilter = (id) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const feed = useMemo(() => {
    const list =
      activeFilters.size === 0
        ? city.events
        : city.events.filter((e) => activeFilters.has(e.cat));
    return [...list].sort((a, b) => a.distance - b.distance);
  }, [activeFilters, city]);

  const openBored = () => {
    setSheetStage("setup");
    setSheetOpen(true);
  };

  const runGenerator = () => {
    setPlan(generatePlan(hours, budget, city.events));
    setSheetStage("result");
  };

  const switchCity = (id) => {
    setCityId(id);
    setPlan(null);
    setSheetStage("setup");
  };

  return (
    <div className="wrap">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..800&family=IBM+Plex+Mono:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap');

        :root{
          --bg:#0A0E1A;
          --surface:#131A2B;
          --line:#26314A;
          --amber:#FFB454;
          --coral:#FF6B6B;
          --text:#F4F1E8;
          --muted:#7C88A6;
        }
        *{box-sizing:border-box;}
        .wrap{
          min-height:100vh;
          width:100%;
          display:flex;
          justify-content:center;
          align-items:flex-start;
          padding:32px 12px;
          background:
            radial-gradient(600px 400px at 50% -10%, rgba(255,180,84,0.10), transparent 70%),
            var(--bg);
          font-family:'Inter',sans-serif;
        }
        .phone{
          width:100%;
          max-width:420px;
          background:var(--surface);
          border:1px solid var(--line);
          border-radius:28px;
          overflow:hidden;
          box-shadow:0 40px 80px -30px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.02);
          position:relative;
        }
        .header{
          padding:22px 20px 16px;
          border-bottom:1px solid var(--line);
        }
        .eyebrow{
          font-family:'IBM Plex Mono',monospace;
          font-size:11px;
          letter-spacing:0.14em;
          text-transform:uppercase;
          color:var(--muted);
          display:flex;
          align-items:center;
          gap:8px;
        }
        .dot{
          width:7px;height:7px;border-radius:50%;
          background:var(--amber);
          box-shadow:0 0 0 0 rgba(255,180,84,0.6);
          animation:pulse 2.2s infinite;
        }
        @keyframes pulse{
          0%{box-shadow:0 0 0 0 rgba(255,180,84,0.55);}
          70%{box-shadow:0 0 0 8px rgba(255,180,84,0);}
          100%{box-shadow:0 0 0 0 rgba(255,180,84,0);}
        }
        .title{
          font-family:'Bricolage Grotesque',sans-serif;
          font-weight:800;
          font-size:26px;
          letter-spacing:-0.01em;
          color:var(--text);
          margin:6px 0 2px;
        }
        .subtitle{
          font-size:13px;
          color:var(--muted);
        }
        .city-switch{
          display:flex;
          gap:6px;
          margin-top:12px;
          background:var(--bg);
          border:1px solid var(--line);
          border-radius:999px;
          padding:3px;
          width:fit-content;
        }
        .city-pill{
          padding:6px 14px;
          border-radius:999px;
          border:none;
          background:transparent;
          color:var(--muted);
          font-family:'IBM Plex Mono',monospace;
          font-size:11.5px;
          letter-spacing:0.04em;
          cursor:pointer;
        }
        .city-pill.active{
          background:var(--coral);
          color:#1A0705;
          font-weight:600;
        }
        .chips{
          display:flex;
          gap:8px;
          overflow-x:auto;
          padding:14px 20px;
          border-bottom:1px solid var(--line);
          scrollbar-width:none;
        }
        .chips::-webkit-scrollbar{display:none;}
        .chip{
          flex:0 0 auto;
          font-family:'IBM Plex Mono',monospace;
          font-size:12px;
          padding:7px 12px;
          border-radius:999px;
          border:1px solid var(--line);
          color:var(--muted);
          background:transparent;
          cursor:pointer;
          white-space:nowrap;
          transition:all .15s ease;
        }
        .chip.active{
          border-color:var(--amber);
          color:var(--bg);
          background:var(--amber);
          font-weight:600;
        }
        .feed{
          padding:14px 16px 120px;
          display:flex;
          flex-direction:column;
          gap:10px;
          max-height:520px;
          overflow-y:auto;
        }
        .card{
          display:flex;
          gap:12px;
          padding:12px;
          border:1px solid var(--line);
          border-radius:16px;
          background:linear-gradient(180deg, rgba(255,255,255,0.015), transparent);
        }
        .card-emoji{
          font-size:26px;
          width:42px;height:42px;
          display:flex;align-items:center;justify-content:center;
          background:var(--bg);
          border-radius:12px;
          flex:0 0 auto;
        }
        .card-body{flex:1;min-width:0;}
        .card-name{
          font-size:14px;
          font-weight:600;
          color:var(--text);
          margin-bottom:2px;
        }
        .card-blurb{
          font-size:12px;
          color:var(--muted);
          line-height:1.4;
          margin-bottom:6px;
        }
        .card-meta{
          display:flex;
          gap:10px;
          font-family:'IBM Plex Mono',monospace;
          font-size:11px;
          color:var(--muted);
        }
        .card-meta b{color:var(--amber);font-weight:600;}
        .empty{
          text-align:center;
          color:var(--muted);
          font-size:13px;
          padding:40px 20px;
        }

        .bored-bar{
          position:absolute;
          left:0;right:0;bottom:0;
          padding:16px 18px 20px;
          background:linear-gradient(180deg, transparent, var(--surface) 40%);
        }
        .bored-btn{
          width:100%;
          padding:16px;
          border:none;
          border-radius:16px;
          background:linear-gradient(180deg, var(--amber), #E8993A);
          color:#1A1204;
          font-family:'Bricolage Grotesque',sans-serif;
          font-weight:800;
          font-size:16px;
          letter-spacing:0.01em;
          cursor:pointer;
          box-shadow:0 10px 24px -8px rgba(255,180,84,0.5);
        }
        .bored-btn:active{transform:translateY(1px);}

        .sheet-backdrop{
          position:absolute;inset:0;
          background:rgba(4,6,12,0.6);
          backdrop-filter:blur(2px);
          display:flex;
          align-items:flex-end;
          z-index:10;
        }
        .sheet{
          width:100%;
          background:var(--surface);
          border-top:1px solid var(--line);
          border-radius:24px 24px 0 0;
          padding:20px 20px 26px;
          animation:slideup .28s cubic-bezier(.2,.8,.2,1);
        }
        @keyframes slideup{
          from{transform:translateY(24px);opacity:0;}
          to{transform:translateY(0);opacity:1;}
        }
        .sheet-handle{
          width:36px;height:4px;border-radius:2px;
          background:var(--line);
          margin:0 auto 16px;
        }
        .sheet h3{
          font-family:'Bricolage Grotesque',sans-serif;
          font-size:19px;
          color:var(--text);
          margin:0 0 4px;
        }
        .sheet p.hint{
          font-size:12px;color:var(--muted);margin:0 0 14px;
        }
        .field-label{
          font-family:'IBM Plex Mono',monospace;
          font-size:11px;
          text-transform:uppercase;
          letter-spacing:0.1em;
          color:var(--muted);
          margin:14px 0 8px;
        }
        .pill-row{
          display:flex;
          flex-wrap:wrap;
          gap:8px;
        }
        .pill{
          padding:8px 14px;
          border-radius:999px;
          border:1px solid var(--line);
          background:transparent;
          color:var(--muted);
          font-family:'IBM Plex Mono',monospace;
          font-size:13px;
          cursor:pointer;
        }
        .pill.active{
          border-color:var(--coral);
          background:var(--coral);
          color:#1A0705;
          font-weight:600;
        }
        .go-btn{
          width:100%;
          margin-top:20px;
          padding:15px;
          border:none;
          border-radius:14px;
          background:var(--text);
          color:var(--bg);
          font-family:'Bricolage Grotesque',sans-serif;
          font-weight:800;
          font-size:15px;
          cursor:pointer;
        }

        .ticket{
          font-family:'IBM Plex Mono',monospace;
          background:repeating-linear-gradient(
            180deg, var(--bg), var(--bg) 1px, transparent 1px, transparent 2px
          ), var(--bg);
          border:1px dashed var(--line);
          border-radius:14px;
          padding:6px 14px;
          margin-top:6px;
        }
        .ticket-row{
          display:flex;
          align-items:center;
          gap:10px;
          padding:12px 0;
          border-bottom:1px dashed var(--line);
          opacity:0;
          animation:flapin .4s ease forwards;
        }
        .ticket-row:last-child{border-bottom:none;}
        @keyframes flapin{
          from{opacity:0; transform:translateY(6px);}
          to{opacity:1; transform:translateY(0);}
        }
        .ticket-time{
          color:var(--amber);
          font-weight:600;
          font-size:14px;
          width:44px;
          flex:0 0 auto;
        }
        .ticket-emoji{font-size:18px;flex:0 0 auto;}
        .ticket-name{
          flex:1;
          color:var(--text);
          font-size:12.5px;
          line-height:1.3;
        }
        .ticket-price{
          color:var(--muted);
          font-size:12px;
          flex:0 0 auto;
        }
        .totals{
          display:flex;
          justify-content:space-between;
          margin-top:14px;
          font-family:'IBM Plex Mono',monospace;
          font-size:12px;
          color:var(--muted);
        }
        .totals b{color:var(--text);}
        .again-row{
          display:flex;
          gap:10px;
          margin-top:18px;
        }
        .again-row button{
          flex:1;
          padding:13px;
          border-radius:12px;
          font-family:'Inter',sans-serif;
          font-weight:600;
          font-size:13px;
          cursor:pointer;
          border:1px solid var(--line);
        }
        .again-row .secondary{
          background:transparent;
          color:var(--text);
        }
        .again-row .primary{
          background:var(--amber);
          color:#1A1204;
          border:none;
        }
        .close-x{
          position:absolute;
          top:16px;right:18px;
          background:none;border:none;
          color:var(--muted);
          font-size:18px;
          cursor:pointer;
        }
        .no-plan{
          text-align:center;
          color:var(--muted);
          font-size:13px;
          padding:20px 10px;
        }
      `}</style>

      <div className="phone">
        <div className="header">
          <div className="eyebrow"><span className="dot" /> {feed.length} things happening near you</div>
          <div className="title">Tonight ✷</div>
          <div className="subtitle">What's happening around you right now</div>
          <div className="city-switch">
            {CITIES.map((c) => (
              <button
                key={c.id}
                className={`city-pill ${cityId === c.id ? "active" : ""}`}
                onClick={() => switchCity(c.id)}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        <div className="chips">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              className={`chip ${activeFilters.has(c.id) ? "active" : ""}`}
              onClick={() => toggleFilter(c.id)}
            >
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        <div className="feed">
          {feed.length === 0 && <div className="empty">Nothing matches those filters yet — try clearing one.</div>}
          {feed.map((e) => (
            <div className="card" key={e.id}>
              <div className="card-emoji">{e.emoji}</div>
              <div className="card-body">
                <div className="card-name">{e.name}</div>
                <div className="card-blurb">{e.blurb}</div>
                <div className="card-meta">
                  <span><b>{kc(e.price)}</b></span>
                  <span>{e.duration} min</span>
                  <span>{e.distance} m away</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bored-bar">
          <button className="bored-btn" onClick={openBored}>🎲 I'm bored</button>
        </div>

        {sheetOpen && (
          <div className="sheet-backdrop" onClick={(e) => e.target === e.currentTarget && setSheetOpen(false)}>
            <div className="sheet">
              <button className="close-x" onClick={() => setSheetOpen(false)}>✕</button>
              <div className="sheet-handle" />

              {sheetStage === "setup" && (
                <>
                  <h3>Let's fix that.</h3>
                  <p className="hint">Tell us your night's constraints — we'll build the route.</p>

                  <div className="field-label">Got how long?</div>
                  <div className="pill-row">
                    {HOUR_OPTIONS.map((h) => (
                      <button
                        key={h}
                        className={`pill ${hours === h ? "active" : ""}`}
                        onClick={() => setHours(h)}
                      >
                        {h} hr{h > 1 ? "s" : ""}
                      </button>
                    ))}
                  </div>

                  <div className="field-label">Got how much cash?</div>
                  <div className="pill-row">
                    {BUDGET_OPTIONS.map((b) => (
                      <button
                        key={b}
                        className={`pill ${budget === b ? "active" : ""}`}
                        onClick={() => setBudget(b)}
                      >
                        {b} Kč
                      </button>
                    ))}
                  </div>

                  <button className="go-btn" onClick={runGenerator}>Surprise me →</button>
                </>
              )}

              {sheetStage === "result" && plan && (
                <>
                  <h3>Your night, sorted.</h3>
                  <p className="hint">{city.label} · {hours} hr{hours > 1 ? "s" : ""} · {budget} Kč — here's the route.</p>

                  {plan.stops.length === 0 ? (
                    <div className="no-plan">Not enough time or cash to string a night together. Try raising the budget or the hours.</div>
                  ) : (
                    <>
                      <div className="ticket">
                        {plan.stops.map((s, i) => (
                          <div className="ticket-row" style={{ animationDelay: `${i * 130}ms` }} key={s.id}>
                            <span className="ticket-time">{s.startTime}</span>
                            <span className="ticket-emoji">{s.emoji}</span>
                            <span className="ticket-name">{FLOW_LABEL[s.flow]} · {s.name}</span>
                            <span className="ticket-price">{kc(s.price)}</span>
                          </div>
                        ))}
                      </div>
                      <div className="totals">
                        <span>Spent <b>{plan.spent} / {plan.budget} Kč</b></span>
                        <span>Used <b>{plan.minutesUsed} / {plan.totalMinutes} min</b></span>
                      </div>
                    </>
                  )}

                  <div className="again-row">
                    <button className="secondary" onClick={() => setSheetStage("setup")}>Change budget</button>
                    <button className="primary" onClick={runGenerator}>Reroll 🎲</button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}