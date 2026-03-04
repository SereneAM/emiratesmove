import { useState, useEffect, useCallback, useMemo } from "react";

const CUR = {
  AED: { s: "AED", l: "UAE Dirham", f: "🇦🇪", r: 1 },
  USD: { s: "$", l: "US Dollar", f: "🇺🇸", r: 0.2723 },
  EUR: { s: "€", l: "Euro", f: "🇪🇺", r: 0.234 },
  GBP: { s: "£", l: "British Pound", f: "🇬🇧", r: 0.204 },
  INR: { s: "₹", l: "Indian Rupee", f: "🇮🇳", r: 23.1 },
  PKR: { s: "₨", l: "Pakistani Rupee", f: "🇵🇰", r: 75.8 },
  PHP: { s: "₱", l: "Philippine Peso", f: "🇵🇭", r: 15.67 },
  EGP: { s: "E£", l: "Egyptian Pound", f: "🇪🇬", r: 13.4 },
  SAR: { s: "SAR", l: "Saudi Riyal", f: "🇸🇦", r: 1.02 },
  AUD: { s: "A$", l: "Australian Dollar", f: "🇦🇺", r: 0.422 },
  CAD: { s: "C$", l: "Canadian Dollar", f: "🇨🇦", r: 0.386 },
  ZAR: { s: "R", l: "South African Rand", f: "🇿🇦", r: 4.95 },
  NGN: { s: "₦", l: "Nigerian Naira", f: "🇳🇬", r: 435 },
  BDT: { s: "৳", l: "Bangladeshi Taka", f: "🇧🇩", r: 32.5 },
  LKR: { s: "Rs", l: "Sri Lankan Rupee", f: "🇱🇰", r: 80.5 },
  JOD: { s: "JD", l: "Jordanian Dinar", f: "🇯🇴", r: 0.193 },
  KES: { s: "KSh", l: "Kenyan Shilling", f: "🇰🇪", r: 35.2 },
};

const AREAS = {
  dubai: { label: "Dubai", areas: {
    downtown: { label: "Downtown Dubai", tier: "premium", m: 1.4 },
    marina: { label: "Dubai Marina", tier: "premium", m: 1.35 },
    palm: { label: "Palm Jumeirah", tier: "luxury", m: 1.7 },
    jbr: { label: "JBR", tier: "premium", m: 1.3 },
    businessBay: { label: "Business Bay", tier: "premium", m: 1.25 },
    dubaiHills: { label: "Dubai Hills Estate", tier: "mid", m: 1.1 },
    jvc: { label: "JVC", tier: "affordable", m: 0.75 },
    dso: { label: "Dubai Silicon Oasis", tier: "affordable", m: 0.65 },
    intlCity: { label: "International City", tier: "budget", m: 0.5 },
    alNahda: { label: "Al Nahda", tier: "affordable", m: 0.6 },
    deira: { label: "Deira", tier: "budget", m: 0.55 },
    discovery: { label: "Discovery Gardens", tier: "budget", m: 0.5 },
    mirdif: { label: "Mirdif", tier: "mid", m: 0.85 },
    arabian: { label: "Arabian Ranches", tier: "mid", m: 1.15 },
    damac: { label: "Damac Hills", tier: "mid", m: 0.95 },
  }},
  abuDhabi: { label: "Abu Dhabi", areas: {
    saadiyat: { label: "Saadiyat Island", tier: "luxury", m: 1.6 },
    yas: { label: "Yas Island", tier: "premium", m: 1.3 },
    reem: { label: "Al Reem Island", tier: "mid", m: 1.0 },
    raha: { label: "Al Raha Beach", tier: "premium", m: 1.2 },
    corniche: { label: "Corniche Area", tier: "premium", m: 1.25 },
    khalifa: { label: "Khalifa City", tier: "affordable", m: 0.7 },
    reef: { label: "Al Reef", tier: "budget", m: 0.55 },
    shamkha: { label: "Al Shamkha", tier: "budget", m: 0.5 },
    masdar: { label: "Masdar City", tier: "affordable", m: 0.65 },
    ghadeer: { label: "Al Ghadeer", tier: "budget", m: 0.5 },
  }},
  alAin: { label: "Al Ain", areas: {
    jimi: { label: "City Center (Al Jimi)", tier: "mid", m: 0.45 },
    asharej: { label: "Asharej", tier: "mid", m: 0.5 },
    tawam: { label: "Tawam", tier: "affordable", m: 0.4 },
    hili: { label: "Hili", tier: "budget", m: 0.35 },
    towayya: { label: "Al Towayya", tier: "affordable", m: 0.4 },
    muwaiji: { label: "Al Muwaiji", tier: "budget", m: 0.35 },
  }},
  sharjah: { label: "Sharjah", areas: {
    majaz: { label: "Al Majaz", tier: "mid", m: 0.6 },
    khan: { label: "Al Khan", tier: "mid", m: 0.65 },
    nahda: { label: "Al Nahda", tier: "affordable", m: 0.5 },
    muwaileh: { label: "Muwaileh", tier: "affordable", m: 0.45 },
    qasimia: { label: "Al Qasimia", tier: "budget", m: 0.35 },
    aljada: { label: "Aljada", tier: "mid", m: 0.7 },
    maryam: { label: "Maryam Island", tier: "premium", m: 0.8 },
  }},
  ajman: { label: "Ajman", areas: {
    corniche: { label: "Ajman Corniche", tier: "mid", m: 0.45 },
    nuaimiya: { label: "Al Nuaimiya", tier: "affordable", m: 0.35 },
    rashidiya: { label: "Rashidiya", tier: "affordable", m: 0.3 },
    zorah: { label: "Al Zorah", tier: "premium", m: 0.7 },
    downtown: { label: "Ajman Downtown", tier: "budget", m: 0.3 },
  }},
  rak: { label: "Ras Al Khaimah", areas: {
    hamra: { label: "Al Hamra Village", tier: "mid", m: 0.55 },
    marjan: { label: "Al Marjan Island", tier: "premium", m: 0.7 },
    rakCorn: { label: "RAK Corniche", tier: "affordable", m: 0.4 },
    nakheel: { label: "Al Nakheel", tier: "affordable", m: 0.35 },
  }},
  fujairah: { label: "Fujairah", areas: {
    fujCenter: { label: "City Center", tier: "affordable", m: 0.4 },
    faseel: { label: "Al Faseel", tier: "mid", m: 0.5 },
    dibba: { label: "Dibba Al Fujairah", tier: "budget", m: 0.3 },
  }},
};

const BASE_RENT = { studio: 45000, 1: 70000, 2: 115000, 3: 170000, 4: 240000 };
const SCHOOL = {
  indian: { l: "Indian (CBSE/ICSE)", p: 17000, s: 22000 },
  british: { l: "British Curriculum", p: 45000, s: 65000 },
  american: { l: "American Curriculum", p: 50000, s: 70000 },
  ib: { l: "International Baccalaureate", p: 55000, s: 85000 },
  premBrit: { l: "Premium British/IB", p: 80000, s: 105000 },
};
const CAR = {
  budget: { l: "Budget (Sedan)", mo: 1800, ins: 3000 },
  mid: { l: "Mid-range (SUV)", mo: 2800, ins: 4500 },
  premium: { l: "Premium/Luxury", mo: 4500, ins: 7000 },
};

const TC = { luxury: "#c084fc", premium: "#818cf8", mid: "#38bdf8", affordable: "#34d399", budget: "#a3e635" };
const TL = { luxury: "Luxury", premium: "Premium", mid: "Mid-tier", affordable: "Affordable", budget: "Budget" };

export default function App() {
  const [step, setStep] = useState(0);
  const [cur, setCur] = useState("AED");
  const [showCur, setShowCur] = useState(false);
  const [em, setEm] = useState("");
  const [ar, setAr] = useState("");
  const [sal, setSal] = useState("");
  const [salT, setSalT] = useState("monthly");
  const [salC, setSalC] = useState("AED");
  const [hasHA, setHasHA] = useState(false);
  const [ha, setHA] = useState("");
  const [beds, setBeds] = useState("1");
  const [kids, setKids] = useState([]);
  const [sp, setSp] = useState(false);
  const [curr, setCurr] = useState("british");
  const [cars, setCars] = useState([]);
  const [grocL, setGrocL] = useState("moderate");
  const [lunchW, setLunchW] = useState(2);
  const [lunchC, setLunchC] = useState(45);
  const [dinW, setDinW] = useState(1);
  const [dinC, setDinC] = useState(120);
  const [cofW, setCofW] = useState(3);
  const [delW, setDelW] = useState(1);
  const [delC, setDelC] = useState(60);
  const [gym, setGym] = useState(false);
  const [maid, setMaid] = useState("none");
  const [res, setRes] = useState(null);
  const [showOT, setShowOT] = useState(true);

  const toAED = useCallback((amt, fc) => amt / CUR[fc].r, []);
  const fmt = useCallback((aed) => {
    const c = aed * CUR[cur].r;
    const sym = CUR[cur].s;
    if (c >= 1e6) return `${sym} ${(c / 1e6).toFixed(2)}M`;
    return `${sym} ${Math.round(c).toLocaleString()}`;
  }, [cur]);

  const calc = useCallback(() => {
    if (!em || !ar || !sal) return null;
    const ad = AREAS[em].areas[ar];
    const rawS = parseFloat(sal);
    const sAED = toAED(rawS, salC);
    const annS = salT === "monthly" ? sAED * 12 : sAED;
    const moS = annS / 12;

    const bR = BASE_RENT[beds] || BASE_RENT[1];
    const annR = Math.round(bR * ad.m);
    const secDep = Math.round(annR * 0.05);
    const agFee = Math.round(annR * 0.05);
    const ejari = em === "dubai" ? 220 : 0;
    const dewaDep = em === "dubai" || em === "abuDhabi" || em === "alAin" ? 2000 : 1000;
    const munFee = em === "sharjah" ? Math.round(annR * 0.05) : 0;

    const us = beds === "studio" ? 1 : parseInt(beds);
    const moUtil = (400 + us * 200) + 389 + 200 + (em === "dubai" || em === "abuDhabi" ? 200 + us * 100 : 150 + us * 80);

    const fam = (sp ? 1 : 0) + kids.length;
    const visaOT = fam * (5500 + 370 + 350);
    const annIns = fam * 2500;

    let annSch = 0, schRegOT = 0;
    const sd = SCHOOL[curr];
    kids.forEach(k => {
      if (k.age < 4) { annSch += 35000; schRegOT += 2500; }
      else if (k.age <= 11) { annSch += sd.p; schRegOT += 5000; }
      else { annSch += sd.s; schRegOT += 5000; }
    });
    const annSchEx = kids.length * 8500;

    let annCar = 0, carOT = 0;
    cars.forEach(t => {
      const c = CAR[t];
      const salik = em === "dubai" ? 200 : em === "abuDhabi" ? 100 : 50;
      annCar += c.mo * 12 + c.ins + salik * 12 + 1500 + 2400;
      carOT += 400;
    });

    const hs = 1 + (sp ? 1 : 0) + kids.length;
    const gB = { frugal: 1200, moderate: 1800, comfortable: 2800 };
    const gE = { frugal: 350, moderate: 500, comfortable: 750 };
    const moGroc = gB[grocL] + Math.max(0, hs - 1) * gE[grocL];
    const moLunch = Math.round(lunchW * 4.33 * lunchC);
    const moDin = Math.round(dinW * 4.33 * dinC);
    const moCof = Math.round(cofW * 4.33 * 22);
    const moDel = Math.round(delW * 4.33 * delC);
    const moEatOut = moLunch + moDin + moCof + moDel;

    const moGym = gym ? 350 : 0;
    const moMaid = { none: 0, weekly: 600, fulltime: 3500 }[maid];
    const shipEst = 8000;
    const flyEst = (1 + fam) * 3000;
    const furnEst = beds === "studio" ? 10000 : 15000 + (parseInt(beds) || 1) * 5000;

    const moHous = Math.round(annR / 12);
    const moSch = Math.round((annSch + annSchEx) / 12);
    const moIns = Math.round(annIns / 12);
    const moCar = Math.round(annCar / 12);
    const moMun = Math.round(munFee / 12);

    const totMo = moHous + moUtil + moSch + moIns + moCar + moGroc + moEatOut + moGym + moMaid + moMun;
    const totOT = secDep + agFee + ejari + dewaDep + visaOT + schRegOT + carOT + shipEst + flyEst + furnEst;

    const haAED = hasHA ? toAED(parseFloat(ha) || 0, salC) : 0;
    const effMo = moS + haAED;
    const rem = effMo - totMo;
    const sRate = effMo > 0 ? (rem / effMo) * 100 : 0;

    return {
      effMo, haAED, moS,
      bd: {
        housing: { mo: moHous, l: "Rent" },
        util: { mo: moUtil, l: "Utilities & Internet" },
        edu: { mo: moSch, l: "Education" },
        ins: { mo: moIns, l: "Health Insurance" },
        car: { mo: moCar, l: "Transport & Cars" },
        groc: { mo: moGroc, l: "Groceries & Cooking" },
        eat: { mo: moEatOut, l: "Eating Out & Delivery" },
        gym: { mo: moGym, l: "Gym" },
        maid: { mo: moMaid, l: "Domestic Help" },
        mun: { mo: moMun, l: "Municipality Fee" },
      },
      food: { groc: moGroc, lunch: moLunch, din: moDin, cof: moCof, del: moDel, tot: moGroc + moEatOut },
      ot: [
        { a: secDep, l: "Security Deposit (refundable)" },
        { a: agFee, l: "Agency Fee (5%)" },
        { a: ejari, l: em === "dubai" ? "Ejari Registration" : "Tawtheeq" },
        { a: dewaDep, l: "DEWA/ADDC Deposit" },
        { a: visaOT, l: `Family Visa & Emirates ID (${fam} dependant${fam !== 1 ? "s" : ""})` },
        { a: schRegOT, l: "School Registration Fees" },
        { a: carOT, l: "Vehicle Registration" },
        { a: shipEst, l: "Shipping & Relocation" },
        { a: flyEst, l: "Flights" },
        { a: furnEst, l: "Initial Furnishing" },
      ],
      totMo, totOT, rem, sRate, ad,
    };
  }, [em, ar, sal, salT, salC, hasHA, ha, beds, kids, sp, curr, cars, grocL, lunchW, lunchC, dinW, dinC, cofW, delW, delC, gym, maid, toAED]);

  useEffect(() => { if (step === 3) setRes(calc()); }, [step, calc]);

  const canGo = step === 0 ? em && ar : step === 1 ? sal && parseFloat(sal) > 0 : true;

  const verdict = useMemo(() => {
    if (!res) return null;
    const r = res.sRate;
    if (r >= 30) return { e: "✦", t: "Excellent – comfortable lifestyle with strong savings", c: "#22c55e" };
    if (r >= 15) return { e: "✦", t: "Comfortable – decent lifestyle, moderate savings", c: "#38bdf8" };
    if (r >= 5) return { e: "⚠", t: "Tight – possible but very little financial cushion", c: "#f59e0b" };
    return { e: "✕", t: "Not recommended – expenses exceed or nearly match income", c: "#ef4444" };
  }, [res]);

  const liveFood = useMemo(() => {
    const hs = 1 + (sp ? 1 : 0) + kids.length;
    const gB = { frugal: 1200, moderate: 1800, comfortable: 2800 };
    const gE = { frugal: 350, moderate: 500, comfortable: 750 };
    const g = gB[grocL] + Math.max(0, hs - 1) * gE[grocL];
    const e = Math.round(lunchW * 4.33 * lunchC + dinW * 4.33 * dinC + cofW * 4.33 * 22 + delW * 4.33 * delC);
    return { g, e };
  }, [sp, kids, grocL, lunchW, lunchC, dinW, dinC, cofW, delW, delC]);

  // UI Components
  const B = ({ sel, onClick, children, sub, color, sm }) => (
    <button onClick={onClick} style={{
      padding: sm ? "8px 12px" : "12px 16px", borderRadius: 10,
      border: sel ? `2px solid ${color || "#818cf8"}` : "1px solid #334155",
      background: sel ? "rgba(99,102,241,0.12)" : "#0f172a",
      color: "#e2e8f0", cursor: "pointer", textAlign: "left",
      transition: "all 0.15s", display: "flex", flexDirection: "column", gap: 2,
    }}>
      <span style={{ fontSize: sm ? 12 : 14, fontWeight: sel ? 600 : 400 }}>{children}</span>
      {sub && <span style={{ fontSize: 11, color: "#64748b" }}>{sub}</span>}
    </button>
  );

  const Stp = ({ value, onChange, min = 0, max = 20, label, suf }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 13, color: "#94a3b8", minWidth: 105 }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", background: "#0f172a", borderRadius: 8, border: "1px solid #334155", overflow: "hidden" }}>
        <button onClick={() => onChange(Math.max(min, value - 1))} style={{ width: 34, height: 34, border: "none", background: "transparent", color: "#818cf8", fontSize: 18, cursor: "pointer" }}>−</button>
        <span style={{ width: 32, textAlign: "center", fontSize: 14, fontFamily: "'Space Mono',monospace", color: "#e2e8f0" }}>{value}</span>
        <button onClick={() => onChange(Math.min(max, value + 1))} style={{ width: 34, height: 34, border: "none", background: "transparent", color: "#818cf8", fontSize: 18, cursor: "pointer" }}>+</button>
      </div>
      {suf && <span style={{ fontSize: 12, color: "#64748b" }}>{suf}</span>}
    </div>
  );

  const Sli = ({ value, onChange, min, max, step: s = 5, label }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 13, color: "#94a3b8" }}>{label}</span>
        <span style={{ fontSize: 13, fontFamily: "'Space Mono',monospace", color: "#e2e8f0" }}>AED {value}</span>
      </div>
      <input type="range" min={min} max={max} step={s} value={value} onChange={e => onChange(+e.target.value)} style={{ width: "100%", accentColor: "#6366f1", height: 4 }} />
    </div>
  );

  const Bar = ({ data, max }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      {Object.entries(data).filter(([, v]) => v.mo > 0).sort((a, b) => b[1].mo - a[1].mo).map(([k, v]) => (
        <div key={k} style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 118, fontSize: 11, color: "#94a3b8", textAlign: "right", flexShrink: 0 }}>{v.l}</div>
          <div style={{ flex: 1, height: 22, background: "#1e293b", borderRadius: 6 }}>
            <div style={{ width: `${Math.max((v.mo / max) * 100, 2)}%`, height: "100%", background: "linear-gradient(90deg,#6366f1,#818cf8)", borderRadius: 6, transition: "width 0.5s" }} />
          </div>
          <div style={{ width: 88, fontSize: 12, color: "#e2e8f0", fontWeight: 600, flexShrink: 0, fontFamily: "'Space Mono',monospace" }}>{fmt(v.mo)}</div>
        </div>
      ))}
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: "#020617", color: "#e2e8f0", fontFamily: "'DM Sans','Segoe UI',system-ui,sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none}
        input[type=number]{-moz-appearance:textfield}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#0f172a}::-webkit-scrollbar-thumb{background:#334155;border-radius:3px}
        input[type=range]{-webkit-appearance:none;background:#334155;border-radius:4px;outline:none}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#818cf8;cursor:pointer}
      `}</style>

      {/* HEADER */}
      <div style={{ borderBottom: "1px solid #1e293b", padding: "14px 20px", position: "sticky", top: 0, zIndex: 50, background: "rgba(2,6,23,0.95)", backdropFilter: "blur(10px)" }}>
        <div style={{ maxWidth: 780, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#a78bfa)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15 }}>🇦🇪</div>
              <div>
                <h1 style={{ fontSize: 15, fontWeight: 700, color: "#f1f5f9" }}>UAE Relocation Calculator</h1>
                <p style={{ fontSize: 11, color: "#64748b" }}>Can you afford to move? Find out in 60 seconds.</p>
              </div>
            </div>
            {/* Currency picker */}
            <div style={{ position: "relative" }}>
              <button onClick={e => { e.stopPropagation(); setShowCur(!showCur); }} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "6px 12px",
                borderRadius: 8, border: "1px solid #334155", background: "#0f172a",
                color: "#e2e8f0", cursor: "pointer", fontSize: 13,
              }}>
                <span>{CUR[cur].f}</span><span style={{ fontWeight: 600 }}>{cur}</span><span style={{ color: "#64748b", fontSize: 10 }}>▼</span>
              </button>
              {showCur && <div onClick={e => e.stopPropagation()} style={{
                position: "absolute", top: "100%", right: 0, marginTop: 4, zIndex: 100,
                background: "#0f172a", border: "1px solid #334155", borderRadius: 12,
                padding: 6, maxHeight: 320, overflowY: "auto", width: 240,
                boxShadow: "0 12px 40px rgba(0,0,0,0.6)",
              }}>
                {Object.entries(CUR).map(([c, d]) => (
                  <button key={c} onClick={() => { setCur(c); setShowCur(false); }} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "7px 10px",
                    border: "none", background: cur === c ? "rgba(99,102,241,0.15)" : "transparent",
                    color: "#e2e8f0", cursor: "pointer", width: "100%", borderRadius: 6, fontSize: 13, textAlign: "left",
                  }}>
                    <span>{d.f}</span><span style={{ fontWeight: 500 }}>{c}</span>
                    <span style={{ color: "#64748b", fontSize: 11, marginLeft: "auto" }}>{d.l}</span>
                  </button>
                ))}
                <div style={{ padding: "6px 10px", fontSize: 10, color: "#475569", borderTop: "1px solid #1e293b", marginTop: 4 }}>
                  Rates approximate · AED pegged to USD at ~3.6725
                </div>
              </div>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 12 }}>
            {["location", "household", "lifestyle", "results"].map((s, i) => (
              <div key={s} style={{ flex: 1 }}>
                <div style={{ height: 3, borderRadius: 2, background: i <= step ? "linear-gradient(90deg,#6366f1,#a78bfa)" : "#1e293b", transition: "background 0.3s" }} />
                <span style={{ fontSize: 9, color: i <= step ? "#a78bfa" : "#475569", textTransform: "uppercase", letterSpacing: "0.05em", marginTop: 3, display: "block" }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* BODY */}
      <div style={{ maxWidth: 780, margin: "0 auto", padding: "24px 20px 120px" }} onClick={() => showCur && setShowCur(false)}>

        {/* S0: Location */}
        {step === 0 && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>Where are you moving?</h2>
            <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 4 }}>Costs vary dramatically between areas, even within the same emirate.</p>
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Emirate</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 8, marginTop: 8 }}>
              {Object.entries(AREAS).map(([k, v]) => <B key={k} sel={em === k} onClick={() => { setEm(k); setAr(""); }}>{v.label}</B>)}
            </div>
          </div>
          {em && <div>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Area / Neighbourhood</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))", gap: 8, marginTop: 8 }}>
              {Object.entries(AREAS[em].areas).map(([k, v]) => <B key={k} sel={ar === k} onClick={() => setAr(k)} color={TC[v.tier]} sub={TL[v.tier]}>{v.label}</B>)}
            </div>
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 10 }}>
              {Object.entries(TL).map(([k, v]) => <span key={k} style={{ fontSize: 11, color: TC[k], display: "flex", alignItems: "center", gap: 4 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: TC[k], display: "inline-block" }} />{v}</span>)}
            </div>
          </div>}
        </div>}

        {/* S1: Household */}
        {step === 1 && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>Your Package & Household</h2>
            <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 4 }}>Enter your salary in any currency — we'll convert everything.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Salary</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <select value={salC} onChange={e => setSalC(e.target.value)} style={{ padding: "10px 6px", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, color: "#e2e8f0", fontSize: 13, width: 88 }}>
                {Object.entries(CUR).map(([c, d]) => <option key={c} value={c}>{d.f} {c}</option>)}
              </select>
              <input type="number" value={sal} onChange={e => setSal(e.target.value)} placeholder={salT === "monthly" ? "e.g. 25000" : "e.g. 300000"}
                style={{ flex: 1, minWidth: 130, padding: "12px 14px", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, color: "#e2e8f0", fontSize: 16, outline: "none", fontFamily: "'Space Mono',monospace" }} />
              <div style={{ display: "flex", background: "#0f172a", borderRadius: 8, border: "1px solid #334155", overflow: "hidden" }}>
                {["monthly", "annual"].map(t => <button key={t} onClick={() => setSalT(t)} style={{ padding: "10px 12px", border: "none", fontSize: 12, background: salT === t ? "#6366f1" : "transparent", color: salT === t ? "#fff" : "#94a3b8", cursor: "pointer", textTransform: "capitalize" }}>{t}</button>)}
              </div>
            </div>
            {sal && salC !== "AED" && <div style={{ fontSize: 12, color: "#6366f1", fontFamily: "'Space Mono',monospace" }}>≈ AED {Math.round(toAED(parseFloat(sal), salC)).toLocaleString()} {salT}</div>}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <input type="checkbox" checked={hasHA} onChange={e => setHasHA(e.target.checked)} style={{ accentColor: "#6366f1" }} />
              <span style={{ fontSize: 14 }}>I receive a separate housing allowance</span>
            </label>
            {hasHA && <input type="number" value={ha} onChange={e => setHA(e.target.value)} placeholder={`Monthly amount (${salC})`}
              style={{ padding: "10px 14px", background: "#0f172a", border: "1px solid #334155", borderRadius: 8, color: "#e2e8f0", fontSize: 14, outline: "none", fontFamily: "'Space Mono',monospace" }} />}
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Bedrooms</label>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              {["studio", "1", "2", "3", "4"].map(b => <B key={b} sel={beds === b} onClick={() => setBeds(b)}>{b === "studio" ? "Studio" : `${b} BR`}</B>)}
            </div>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
            <input type="checkbox" checked={sp} onChange={e => setSp(e.target.checked)} style={{ accentColor: "#6366f1" }} />
            <span style={{ fontSize: 14 }}>Bringing a spouse/partner</span>
          </label>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Children</label>
              <button onClick={() => kids.length < 6 && setKids([...kids, { age: 5 }])} style={{ padding: "6px 14px", borderRadius: 6, border: "1px solid #334155", background: "#0f172a", color: "#a78bfa", fontSize: 12, cursor: "pointer" }}>+ Add child</button>
            </div>
            {kids.map((k, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
                <span style={{ fontSize: 13, color: "#94a3b8", width: 55 }}>Child {i + 1}</span>
                <select value={k.age} onChange={e => { const u = [...kids]; u[i] = { age: +e.target.value }; setKids(u); }}
                  style={{ padding: "8px 12px", background: "#0f172a", border: "1px solid #334155", borderRadius: 6, color: "#e2e8f0", fontSize: 13 }}>
                  {Array.from({ length: 18 }, (_, a) => <option key={a} value={a}>{a < 4 ? `${a} (Nursery)` : a <= 11 ? `${a} (Primary)` : `${a} (Secondary)`}</option>)}
                </select>
                <button onClick={() => setKids(kids.filter((_, j) => j !== i))} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16 }}>✕</button>
              </div>
            ))}
          </div>
          {kids.length > 0 && <div>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>School Curriculum</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))", gap: 8, marginTop: 8 }}>
              {Object.entries(SCHOOL).map(([k, v]) => <B key={k} sel={curr === k} onClick={() => setCurr(k)} sub={`~AED ${v.p.toLocaleString()}/yr`}>{v.l}</B>)}
            </div>
          </div>}
        </div>}

        {/* S2: Lifestyle */}
        {step === 2 && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={{ fontSize: 22, fontWeight: 700 }}>Lifestyle, Food & Transport</h2>
            <p style={{ color: "#94a3b8", fontSize: 14, marginTop: 4 }}>Food is one of the biggest variable costs — let's get specific.</p>
          </div>
          {/* Cars */}
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Cars</label>
              <button onClick={() => cars.length < 3 && setCars([...cars, "mid"])} style={{ padding: "6px 14px", borderRadius: 6, border: "1px solid #334155", background: "#0f172a", color: "#a78bfa", fontSize: 12, cursor: "pointer" }}>+ Add car</button>
            </div>
            {cars.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
                <span style={{ fontSize: 13, color: "#94a3b8", width: 42 }}>Car {i + 1}</span>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {Object.entries(CAR).map(([k, v]) => <B key={k} sel={t === k} onClick={() => { const u = [...cars]; u[i] = k; setCars(u); }} sub={`~AED ${v.mo}/mo`} sm>{v.l}</B>)}
                </div>
                <button onClick={() => setCars(cars.filter((_, j) => j !== i))} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 16 }}>✕</button>
              </div>
            ))}
            {!cars.length && <p style={{ fontSize: 13, color: "#475569", marginTop: 8 }}>No cars added.</p>}
          </div>

          {/* Food */}
          <div style={{ background: "#0f172a", borderRadius: 14, padding: 20, border: "1px solid #1e293b" }}>
            <h3 style={{ fontSize: 14, fontWeight: 600, color: "#f1f5f9", marginBottom: 16 }}>🍽 Food & Dining</h3>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8, display: "block" }}>Grocery / home cooking style</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 18 }}>
              {[{ k: "frugal", l: "Frugal", s: "Viva, Nesto, bulk" }, { k: "moderate", l: "Moderate", s: "Carrefour, Lulu" }, { k: "comfortable", l: "Comfortable", s: "Spinneys, Waitrose" }].map(g =>
                <B key={g.k} sel={grocL === g.k} onClick={() => setGrocL(g.k)} sub={g.s} sm>{g.l}</B>
              )}
            </div>
            <div style={{ borderTop: "1px solid #1e293b", paddingTop: 16, display: "flex", flexDirection: "column", gap: 14 }}>
              <p style={{ fontSize: 12, color: "#64748b", marginBottom: 2 }}>How often do you eat out or order in?</p>
              <Stp value={lunchW} onChange={setLunchW} label="Lunches out" suf="/week" max={14} />
              <Sli value={lunchC} onChange={setLunchC} min={20} max={300} label="Avg lunch cost" />
              <Stp value={dinW} onChange={setDinW} label="Dinners out" suf="/week" max={7} />
              <Sli value={dinC} onChange={setDinC} min={50} max={800} step={10} label="Avg dinner cost" />
              <Stp value={cofW} onChange={setCofW} label="Coffees / café" suf="/week" max={21} />
              <Stp value={delW} onChange={setDelW} label="Deliveries" suf="/week" max={14} />
              <Sli value={delC} onChange={setDelC} min={25} max={300} label="Avg delivery order" />
            </div>
            <div style={{ background: "rgba(99,102,241,0.08)", borderRadius: 10, padding: 14, border: "1px solid rgba(99,102,241,0.2)", marginTop: 16 }}>
              <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 6 }}>Estimated monthly food spend</div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <span style={{ fontSize: 12 }}><span style={{ color: "#64748b" }}>Groceries: </span><span style={{ fontFamily: "'Space Mono',monospace", color: "#a78bfa" }}>AED {liveFood.g.toLocaleString()}</span></span>
                <span style={{ fontSize: 12 }}><span style={{ color: "#64748b" }}>Eating out: </span><span style={{ fontFamily: "'Space Mono',monospace", color: "#a78bfa" }}>AED {liveFood.e.toLocaleString()}</span></span>
                <span style={{ fontSize: 12 }}><span style={{ color: "#64748b" }}>Total: </span><span style={{ fontFamily: "'Space Mono',monospace", color: "#e2e8f0", fontWeight: 600 }}>AED {(liveFood.g + liveFood.e).toLocaleString()}</span></span>
              </div>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer" }}>
              <input type="checkbox" checked={gym} onChange={e => setGym(e.target.checked)} style={{ accentColor: "#6366f1" }} />
              <span style={{ fontSize: 14 }}>Gym membership (~AED 350/mo)</span>
            </label>
          </div>
          <div>
            <label style={{ fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.05em" }}>Domestic help</label>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              {[{ k: "none", l: "None" }, { k: "weekly", l: "Weekly cleaner", s: "~AED 600/mo" }, { k: "fulltime", l: "Full-time maid", s: "~AED 3,500/mo" }].map(m =>
                <B key={m.k} sel={maid === m.k} onClick={() => setMaid(m.k)} sub={m.s} sm>{m.l}</B>
              )}
            </div>
          </div>
        </div>}

        {/* S3: Results */}
        {step === 3 && res && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Verdict */}
          <div style={{ background: `linear-gradient(135deg,${verdict.c}15,${verdict.c}08)`, border: `1px solid ${verdict.c}40`, borderRadius: 14, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
              <span style={{ fontSize: 26 }}>{verdict.e}</span>
              <span style={{ fontSize: 16, fontWeight: 700, color: verdict.c }}>{verdict.t}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              <div>
                <div style={{ fontSize: 10, color: "#94a3b8", textTransform: "uppercase" }}>Monthly Income</div>
                <div style={{ fontSize: 17, fontWeight: 700, fontFamily: "'Space Mono',monospace", color: "#f1f5f9" }}>{fmt(res.effMo)}</div>
                {res.haAED > 0 && <div style={{ fontSize: 10, color: "#6366f1" }}>incl. {fmt(res.haAED)} housing</div>}
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#94a3b8", textTransform: "uppercase" }}>Monthly Expenses</div>
                <div style={{ fontSize: 17, fontWeight: 700, fontFamily: "'Space Mono',monospace", color: "#f87171" }}>{fmt(res.totMo)}</div>
              </div>
              <div>
                <div style={{ fontSize: 10, color: "#94a3b8", textTransform: "uppercase" }}>Remaining</div>
                <div style={{ fontSize: 17, fontWeight: 700, fontFamily: "'Space Mono',monospace", color: res.rem >= 0 ? "#22c55e" : "#ef4444" }}>{fmt(res.rem)}</div>
                <div style={{ fontSize: 10, color: "#64748b" }}>{Math.round(res.sRate)}% savings rate</div>
              </div>
            </div>
          </div>

          {/* Monthly breakdown */}
          <div style={{ background: "#0f172a", borderRadius: 14, padding: 20, border: "1px solid #1e293b" }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14, color: "#f1f5f9" }}>Monthly Cost Breakdown</h3>
            <Bar data={res.bd} max={res.effMo * 0.45} />
            <div style={{ marginTop: 14, paddingTop: 12, borderTop: "1px solid #1e293b", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#94a3b8" }}>Total Monthly</span>
              <span style={{ fontSize: 17, fontWeight: 700, fontFamily: "'Space Mono',monospace", color: "#f87171" }}>{fmt(res.totMo)}</span>
            </div>
          </div>

          {/* Food detail */}
          <div style={{ background: "#0f172a", borderRadius: 14, padding: 20, border: "1px solid #1e293b" }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14, color: "#f1f5f9" }}>🍽 Food Breakdown</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { l: "Groceries & cooking", v: res.food.groc, i: "🛒" },
                { l: "Lunches out", v: res.food.lunch, i: "🥗" },
                { l: "Dinners out", v: res.food.din, i: "🍽" },
                { l: "Coffees & café", v: res.food.cof, i: "☕" },
                { l: "Delivery orders", v: res.food.del, i: "🛵" },
              ].filter(x => x.v > 0).map(x => (
                <div key={x.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: "#020617", borderRadius: 8 }}>
                  <span style={{ fontSize: 12, color: "#94a3b8" }}>{x.i} {x.l}</span>
                  <span style={{ fontSize: 12, fontFamily: "'Space Mono',monospace", color: "#e2e8f0" }}>{fmt(x.v)}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 10, paddingTop: 10, borderTop: "1px solid #1e293b", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#94a3b8" }}>Total food spend</span>
              <span style={{ fontSize: 15, fontWeight: 700, fontFamily: "'Space Mono',monospace", color: "#a78bfa" }}>{fmt(res.food.tot)}</span>
            </div>
            <div style={{ fontSize: 11, color: "#475569", marginTop: 6 }}>
              That's {Math.round((res.food.tot / res.effMo) * 100)}% of your monthly income on food.
              {res.food.tot / res.effMo > 0.3 && <span style={{ color: "#f59e0b" }}> Consider reducing eating out to save more.</span>}
            </div>
          </div>

          {/* One-time */}
          <div style={{ background: "#0f172a", borderRadius: 14, padding: 20, border: "1px solid #1e293b" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }} onClick={() => setShowOT(!showOT)}>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "#f1f5f9" }}>One-Time Setup Costs {showOT ? "▾" : "▸"}</h3>
              <span style={{ fontSize: 17, fontWeight: 700, fontFamily: "'Space Mono',monospace", color: "#f59e0b" }}>{fmt(res.totOT)}</span>
            </div>
            {showOT && <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 5 }}>
              {res.ot.filter(x => x.a > 0).map(x => (
                <div key={x.l} style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
                  <span style={{ fontSize: 13, color: "#94a3b8" }}>{x.l}</span>
                  <span style={{ fontSize: 13, fontFamily: "'Space Mono',monospace", color: "#e2e8f0" }}>{fmt(x.a)}</span>
                </div>
              ))}
              <div style={{ marginTop: 6, paddingTop: 10, borderTop: "1px solid #1e293b", fontSize: 12, color: "#64748b", lineHeight: 1.5 }}>
                💡 Budget at least <strong style={{ color: "#f59e0b" }}>{fmt(res.totOT)}</strong> in savings before arriving — that's roughly <strong style={{ color: "#f59e0b" }}>{Math.ceil(res.totOT / res.effMo)} month{Math.ceil(res.totOT / res.effMo) !== 1 ? "s" : ""}</strong> of your salary just for setup costs.
              </div>
            </div>}
          </div>

          {/* Tips */}
          <div style={{ background: "#0f172a", borderRadius: 14, padding: 20, border: "1px solid #1e293b" }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 14, color: "#f1f5f9" }}>💡 Things People Often Miss</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, fontSize: 13, color: "#94a3b8", lineHeight: 1.6 }}>
              <p>• <strong style={{ color: "#e2e8f0" }}>Rent is paid in cheques</strong> — typically 1-4 post-dated cheques per year. Fewer cheques = less negotiating power. Budget for large lump sums.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>No credit history</strong> — you start from zero. Getting a credit card, car loan, or phone contract can be difficult initially.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>School fees increase yearly</strong> — most schools raise tuition 3-8% annually. Factor this into multi-year planning.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>Summer flights home</strong> — budget {fmt(3000)}-{fmt(8000)}+ per person for annual return flights.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>End of service gratuity</strong> — ~21 days' pay per year (first 5 years). This is your only "pension".</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>Health insurance gaps</strong> — employer plans often cover the employee only, or have limited coverage for dependants. Dental, maternity, and pre-existing conditions may be excluded or capped. Check exactly what's covered before you arrive — upgrading to comprehensive family coverage can cost AED 5,000-15,000+ per person per year.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>Insurance is mandatory</strong> — in Dubai and Abu Dhabi, you cannot get a visa issued or renewed without valid health insurance for every family member. Some employers only cover the minimum legal requirement, which may have low claim limits and restricted hospital networks.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>VAT at 5%</strong> — applies to most goods, services, dining out, and electronics.</p>
              <p>• <strong style={{ color: "#e2e8f0" }}>Ramadan & summer</strong> — best time to negotiate rent. Demand drops significantly.</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div style={{ background: "rgba(248,250,252,0.03)", borderRadius: 12, padding: 18, border: "1px solid #1e293b" }}>
            <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7 }}>
              <strong style={{ color: "#94a3b8" }}>⚠ Disclaimer:</strong> All figures shown are estimates based on 2025/2026 data and are intended as a guide only. Actual costs vary depending on your specific circumstances, employer package, and market conditions at the time of your move. Always confirm figures with official sources (GDRFA, KHDA, ADEK, DLD, DEWA) before making financial decisions.
            </p>
            <p style={{ fontSize: 12, color: "#64748b", lineHeight: 1.7, marginTop: 8 }}>
              Spot something outdated or inaccurate? We want to keep this tool as reliable as possible.{" "}
              <a href="mailto:feedback@emiratesmove.com?subject=UAE%20Calculator%20-%20Data%20Feedback" style={{ color: "#818cf8", textDecoration: "none", fontWeight: 500 }}>
                Let us know →
              </a>
            </p>
          </div>

          <button onClick={() => setStep(0)} style={{
            padding: "14px 24px", borderRadius: 10, border: "1px solid #334155",
            background: "#0f172a", color: "#a78bfa", fontSize: 14, cursor: "pointer",
            fontWeight: 500, alignSelf: "center",
          }}>← Start over with different inputs</button>
        </div>}

      </div>

      {/* NAV */}
      {step < 3 && <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "rgba(2,6,23,0.92)", backdropFilter: "blur(10px)",
        borderTop: "1px solid #1e293b", padding: "12px 20px",
      }}>
        <div style={{ maxWidth: 780, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
          <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} style={{
            padding: "12px 24px", borderRadius: 10, border: "1px solid #334155",
            background: "#0f172a", color: step === 0 ? "#334155" : "#e2e8f0",
            fontSize: 14, cursor: step === 0 ? "default" : "pointer",
          }}>← Back</button>
          <button onClick={() => canGo && setStep(step + 1)} disabled={!canGo} style={{
            padding: "12px 32px", borderRadius: 10, border: "none",
            background: canGo ? "linear-gradient(135deg,#6366f1,#8b5cf6)" : "#1e293b",
            color: canGo ? "#fff" : "#475569",
            fontSize: 14, fontWeight: 600, cursor: canGo ? "pointer" : "default",
            boxShadow: canGo ? "0 4px 20px rgba(99,102,241,0.3)" : "none",
          }}>{step === 2 ? "Calculate →" : "Continue →"}</button>
        </div>
      </div>}
    </div>
  );
}
