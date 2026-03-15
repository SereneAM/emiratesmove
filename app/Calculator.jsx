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

const TC = { luxury: "#9333ea", premium: "#2563eb", mid: "#0891b2", affordable: "#059669", budget: "#65a30d" };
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
    if (r >= 30) return { bg: "#f0fdf4", border: "#bbf7d0", color: "#15803d", icon: "✓", t: "Excellent — comfortable lifestyle with strong savings" };
    if (r >= 15) return { bg: "#eff6ff", border: "#bfdbfe", color: "#1d4ed8", icon: "✓", t: "Comfortable — decent lifestyle, moderate savings" };
    if (r >= 5) return { bg: "#fffbeb", border: "#fde68a", color: "#b45309", icon: "!", t: "Tight — possible but very little financial cushion" };
    return { bg: "#fef2f2", border: "#fecaca", color: "#dc2626", icon: "✕", t: "Not recommended — expenses exceed or nearly match income" };
  }, [res]);

  const liveFood = useMemo(() => {
    const hs = 1 + (sp ? 1 : 0) + kids.length;
    const gB = { frugal: 1200, moderate: 1800, comfortable: 2800 };
    const gE = { frugal: 350, moderate: 500, comfortable: 750 };
    const g = gB[grocL] + Math.max(0, hs - 1) * gE[grocL];
    const e = Math.round(lunchW * 4.33 * lunchC + dinW * 4.33 * dinC + cofW * 4.33 * 22 + delW * 4.33 * delC);
    return { g, e };
  }, [sp, kids, grocL, lunchW, lunchC, dinW, dinC, cofW, delW, delC]);

  /* ─── sub-components ─── */

  const B = ({ sel, onClick, children, sub, color, sm }) => (
    <button onClick={onClick} style={{
      padding: sm ? "8px 14px" : "12px 16px", borderRadius: 8,
      border: sel ? `2px solid ${color || "#2563eb"}` : "1.5px solid #dddde6",
      background: sel ? (color ? `${color}0c` : "#eff6ff") : "#ffffff",
      color: "#1a1a2e", cursor: "pointer", textAlign: "left",
      transition: "all 0.15s", display: "flex", flexDirection: "column", gap: 3,
      fontFamily: "'Source Sans 3', sans-serif",
    }}>
      <span style={{ fontSize: sm ? 12 : 14, fontWeight: sel ? 600 : 500, color: sel ? (color || "#1d4ed8") : "#1a1a2e" }}>{children}</span>
      {sub && <span style={{ fontSize: 11, color: "#8e8ea0" }}>{sub}</span>}
    </button>
  );

  const Stp = ({ value, onChange, min = 0, max = 20, label, suf }) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 14, color: "#5a5a72", minWidth: 110 }}>{label}</span>
      <div style={{ display: "flex", alignItems: "center", background: "#f0f0f6", borderRadius: 8, border: "1.5px solid #dddde6", overflow: "hidden" }}>
        <button onClick={() => onChange(Math.max(min, value - 1))} style={{ width: 36, height: 36, border: "none", background: "transparent", color: "#2563eb", fontSize: 18, cursor: "pointer" }}>−</button>
        <span style={{ width: 34, textAlign: "center", fontSize: 14, fontFamily: "'JetBrains Mono', monospace", color: "#1a1a2e", fontWeight: 500 }}>{value}</span>
        <button onClick={() => onChange(Math.min(max, value + 1))} style={{ width: 36, height: 36, border: "none", background: "transparent", color: "#2563eb", fontSize: 18, cursor: "pointer" }}>+</button>
      </div>
      {suf && <span style={{ fontSize: 13, color: "#8e8ea0" }}>{suf}</span>}
    </div>
  );

  const Sli = ({ value, onChange, min, max, step: s = 5, label }) => (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 14, color: "#5a5a72" }}>{label}</span>
        <span style={{ fontSize: 14, fontFamily: "'JetBrains Mono', monospace", color: "#1a1a2e", fontWeight: 500 }}>AED {value}</span>
      </div>
      <input type="range" min={min} max={max} step={s} value={value} onChange={e => onChange(+e.target.value)} style={{ width: "100%" }} />
    </div>
  );

  const Bar = ({ data }) => {
    const maxVal = Math.max(...Object.values(data).map(v => v.mo));
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {Object.entries(data).filter(([, v]) => v.mo > 0).sort((a, b) => b[1].mo - a[1].mo).map(([k, v]) => (
          <div key={k} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 130, fontSize: 13, color: "#5a5a72", textAlign: "right", flexShrink: 0 }}>{v.l}</div>
            <div style={{ flex: 1, height: 26, background: "#f0f0f6", borderRadius: 6, overflow: "hidden" }}>
              <div style={{ width: `${Math.max((v.mo / maxVal) * 100, 3)}%`, height: "100%", background: "linear-gradient(90deg, #2563eb, #60a5fa)", borderRadius: 6, transition: "width 0.5s ease" }} />
            </div>
            <div style={{ width: 95, fontSize: 13, color: "#1a1a2e", fontWeight: 600, flexShrink: 0, fontFamily: "'JetBrains Mono', monospace" }}>{fmt(v.mo)}</div>
          </div>
        ))}
      </div>
    );
  };

  /* shared style tokens */
  const card = { background: "#ffffff", borderRadius: 12, padding: 22, border: "1px solid #dddde6", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" };
  const fieldLabel = { fontSize: 12, color: "#8e8ea0", textTransform: "uppercase", letterSpacing: "0.06em", fontWeight: 600 };
  const heading = { fontSize: 24, fontWeight: 700, letterSpacing: "-0.02em", color: "#1a1a2e" };
  const subtext = { color: "#5a5a72", fontSize: 15, marginTop: 6, lineHeight: 1.5 };

  return (
    <div style={{ minHeight: "100vh", background: "#f7f7fb", color: "#1a1a2e", fontFamily: "'Source Sans 3', -apple-system, BlinkMacSystemFont, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        input[type=number]::-webkit-inner-spin-button,input[type=number]::-webkit-outer-spin-button{-webkit-appearance:none}
        input[type=number]{-moz-appearance:textfield}
        ::-webkit-scrollbar{width:6px}
        ::-webkit-scrollbar-track{background:#f0f0f6}
        ::-webkit-scrollbar-thumb{background:#c4c4d4;border-radius:3px}
        input[type=range]{-webkit-appearance:none;height:5px;background:#dddde6;border-radius:4px;outline:none}
        input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;border-radius:50%;background:#2563eb;cursor:pointer;box-shadow:0 1px 4px rgba(37,99,235,0.3)}
      `}</style>

      {/* ═══ HEADER ═══ */}
      <div style={{
        position: "sticky", top: 0, zIndex: 50,
        background: "rgba(247,247,251,0.92)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid #dddde6", padding: "14px 20px",
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 34, height: 34, borderRadius: 9,
                background: "linear-gradient(135deg, #1e40af, #3b82f6)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16,
              }}>🇦🇪</div>
              <div>
                <h1 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a2e", letterSpacing: "-0.01em" }}>UAE Relocation Calculator</h1>
                <p style={{ fontSize: 12, color: "#8e8ea0", marginTop: 1 }}>Can you afford to move? Find out in 60 seconds.</p>
              </div>
            </div>
            <div style={{ position: "relative" }}>
              <button onClick={e => { e.stopPropagation(); setShowCur(!showCur); }} style={{
                display: "flex", alignItems: "center", gap: 6, padding: "7px 12px",
                borderRadius: 8, border: "1.5px solid #dddde6", background: "#ffffff",
                color: "#1a1a2e", cursor: "pointer", fontSize: 13, fontFamily: "'Source Sans 3', sans-serif",
              }}>
                <span>{CUR[cur].f}</span><span style={{ fontWeight: 600 }}>{cur}</span><span style={{ color: "#8e8ea0", fontSize: 10 }}>▼</span>
              </button>
              {showCur && <div onClick={e => e.stopPropagation()} style={{
                position: "absolute", top: "100%", right: 0, marginTop: 6, zIndex: 100,
                background: "#ffffff", border: "1px solid #dddde6", borderRadius: 12,
                padding: 6, maxHeight: 340, overflowY: "auto", width: 250,
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
              }}>
                {Object.entries(CUR).map(([c, d]) => (
                  <button key={c} onClick={() => { setCur(c); setShowCur(false); }} style={{
                    display: "flex", alignItems: "center", gap: 8, padding: "8px 10px",
                    border: "none", background: cur === c ? "#eff6ff" : "transparent",
                    color: cur === c ? "#1d4ed8" : "#1a1a2e",
                    cursor: "pointer", width: "100%", borderRadius: 6, fontSize: 13,
                    textAlign: "left", fontFamily: "'Source Sans 3', sans-serif",
                  }}>
                    <span>{d.f}</span><span style={{ fontWeight: 500 }}>{c}</span>
                    <span style={{ color: "#8e8ea0", fontSize: 11, marginLeft: "auto" }}>{d.l}</span>
                  </button>
                ))}
                <div style={{ padding: "8px 10px", fontSize: 11, color: "#8e8ea0", borderTop: "1px solid #dddde6", marginTop: 4 }}>
                  Rates approximate · AED pegged to USD at ~3.6725
                </div>
              </div>}
            </div>
          </div>
          <div style={{ display: "flex", gap: 6, marginTop: 14 }}>
            {["Location", "Household", "Lifestyle", "Results"].map((s, i) => (
              <div key={s} style={{ flex: 1 }}>
                <div style={{ height: 3, borderRadius: 2, background: i <= step ? "#2563eb" : "#dddde6", transition: "background 0.3s" }} />
                <span style={{ fontSize: 10, color: i <= step ? "#2563eb" : "#8e8ea0", textTransform: "uppercase", letterSpacing: "0.06em", marginTop: 4, display: "block", fontWeight: 600 }}>{s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ═══ BODY ═══ */}
      <div style={{ maxWidth: 720, margin: "0 auto", padding: "28px 20px 140px" }} onClick={() => showCur && setShowCur(false)}>

        {/* Step 0: Location */}
        {step === 0 && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={heading}>Where are you moving?</h2>
            <p style={subtext}>Costs vary dramatically between areas, even within the same emirate.</p>
          </div>
          <div>
            <label style={fieldLabel}>Emirate</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(130px,1fr))", gap: 8, marginTop: 8 }}>
              {Object.entries(AREAS).map(([k, v]) => <B key={k} sel={em === k} onClick={() => { setEm(k); setAr(""); }}>{v.label}</B>)}
            </div>
          </div>
          {em && <div>
            <label style={fieldLabel}>Area / Neighbourhood</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))", gap: 8, marginTop: 8 }}>
              {Object.entries(AREAS[em].areas).map(([k, v]) => <B key={k} sel={ar === k} onClick={() => setAr(k)} color={TC[v.tier]} sub={TL[v.tier]}>{v.label}</B>)}
            </div>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 12 }}>
              {Object.entries(TL).map(([k, v]) => (
                <span key={k} style={{ fontSize: 12, color: "#5a5a72", display: "flex", alignItems: "center", gap: 5 }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: TC[k], display: "inline-block" }} />{v}
                </span>
              ))}
            </div>
          </div>}
        </div>}

        {/* Step 1: Household */}
        {step === 1 && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={heading}>Your Package & Household</h2>
            <p style={subtext}>Enter your salary in any currency — we'll convert everything.</p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={fieldLabel}>Salary</label>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              <select value={salC} onChange={e => setSalC(e.target.value)} style={{
                padding: "10px 8px", background: "#f0f0f6", border: "1.5px solid #dddde6",
                borderRadius: 8, color: "#1a1a2e", fontSize: 13, width: 90, fontFamily: "'Source Sans 3', sans-serif",
              }}>
                {Object.entries(CUR).map(([c, d]) => <option key={c} value={c}>{d.f} {c}</option>)}
              </select>
              <input type="number" value={sal} onChange={e => setSal(e.target.value)} placeholder={salT === "monthly" ? "e.g. 25000" : "e.g. 300000"}
                style={{
                  flex: 1, minWidth: 130, padding: "12px 14px", background: "#f0f0f6",
                  border: "1.5px solid #dddde6", borderRadius: 8, color: "#1a1a2e",
                  fontSize: 16, outline: "none", fontFamily: "'JetBrains Mono', monospace",
                }} />
              <div style={{ display: "flex", background: "#f0f0f6", borderRadius: 8, border: "1.5px solid #dddde6", overflow: "hidden" }}>
                {["monthly", "annual"].map(t => (
                  <button key={t} onClick={() => setSalT(t)} style={{
                    padding: "10px 14px", border: "none", fontSize: 13,
                    background: salT === t ? "#2563eb" : "transparent",
                    color: salT === t ? "#fff" : "#5a5a72",
                    cursor: "pointer", textTransform: "capitalize", fontFamily: "'Source Sans 3', sans-serif", fontWeight: 500,
                  }}>{t}</button>
                ))}
              </div>
            </div>
            {sal && salC !== "AED" && (
              <div style={{ fontSize: 13, color: "#2563eb", fontFamily: "'JetBrains Mono', monospace" }}>
                ≈ AED {Math.round(toAED(parseFloat(sal), salC)).toLocaleString()} {salT}
              </div>
            )}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 15 }}>
              <input type="checkbox" checked={hasHA} onChange={e => setHasHA(e.target.checked)} style={{ accentColor: "#2563eb", width: 16, height: 16 }} />
              I receive a separate housing allowance
            </label>
            {hasHA && <input type="number" value={ha} onChange={e => setHA(e.target.value)} placeholder={`Monthly amount (${salC})`}
              style={{
                padding: "10px 14px", background: "#f0f0f6", border: "1.5px solid #dddde6",
                borderRadius: 8, color: "#1a1a2e", fontSize: 14, outline: "none", fontFamily: "'JetBrains Mono', monospace",
              }} />}
          </div>
          <div>
            <label style={fieldLabel}>Bedrooms</label>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              {["studio", "1", "2", "3", "4"].map(b => <B key={b} sel={beds === b} onClick={() => setBeds(b)}>{b === "studio" ? "Studio" : `${b} BR`}</B>)}
            </div>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 15 }}>
            <input type="checkbox" checked={sp} onChange={e => setSp(e.target.checked)} style={{ accentColor: "#2563eb", width: 16, height: 16 }} />
            Bringing a spouse/partner
          </label>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={fieldLabel}>Children</label>
              <button onClick={() => kids.length < 6 && setKids([...kids, { age: 5 }])} style={{
                padding: "7px 16px", borderRadius: 7, border: "1.5px solid #dddde6",
                background: "#ffffff", color: "#2563eb", fontSize: 13, cursor: "pointer",
                fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif",
              }}>+ Add child</button>
            </div>
            {kids.map((k, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
                <span style={{ fontSize: 14, color: "#5a5a72", width: 60 }}>Child {i + 1}</span>
                <select value={k.age} onChange={e => { const u = [...kids]; u[i] = { age: +e.target.value }; setKids(u); }}
                  style={{ padding: "8px 12px", background: "#f0f0f6", border: "1.5px solid #dddde6", borderRadius: 7, color: "#1a1a2e", fontSize: 13, fontFamily: "'Source Sans 3', sans-serif" }}>
                  {Array.from({ length: 18 }, (_, a) => <option key={a} value={a}>{a < 4 ? `${a} (Nursery)` : a <= 11 ? `${a} (Primary)` : `${a} (Secondary)`}</option>)}
                </select>
                <button onClick={() => setKids(kids.filter((_, j) => j !== i))} style={{ background: "none", border: "none", color: "#dc2626", cursor: "pointer", fontSize: 16, fontWeight: 600 }}>✕</button>
              </div>
            ))}
          </div>
          {kids.length > 0 && <div>
            <label style={fieldLabel}>School Curriculum</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(165px,1fr))", gap: 8, marginTop: 8 }}>
              {Object.entries(SCHOOL).map(([k, v]) => <B key={k} sel={curr === k} onClick={() => setCurr(k)} sub={`~AED ${v.p.toLocaleString()}/yr`}>{v.l}</B>)}
            </div>
          </div>}
        </div>}

        {/* Step 2: Lifestyle */}
        {step === 2 && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>
            <h2 style={heading}>Lifestyle, Food & Transport</h2>
            <p style={subtext}>Food is one of the biggest variable costs — let's get specific.</p>
          </div>
          <div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <label style={fieldLabel}>Cars</label>
              <button onClick={() => cars.length < 3 && setCars([...cars, "mid"])} style={{
                padding: "7px 16px", borderRadius: 7, border: "1.5px solid #dddde6",
                background: "#ffffff", color: "#2563eb", fontSize: 13, cursor: "pointer",
                fontWeight: 600, fontFamily: "'Source Sans 3', sans-serif",
              }}>+ Add car</button>
            </div>
            {cars.map((t, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                <span style={{ fontSize: 14, color: "#5a5a72", width: 46 }}>Car {i + 1}</span>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                  {Object.entries(CAR).map(([k, v]) => <B key={k} sel={t === k} onClick={() => { const u = [...cars]; u[i] = k; setCars(u); }} sub={`~AED ${v.mo}/mo`} sm>{v.l}</B>)}
                </div>
                <button onClick={() => setCars(cars.filter((_, j) => j !== i))} style={{ background: "none", border: "none", color: "#dc2626", cursor: "pointer", fontSize: 16, fontWeight: 600 }}>✕</button>
              </div>
            ))}
            {!cars.length && <p style={{ fontSize: 14, color: "#8e8ea0", marginTop: 8 }}>No cars added.</p>}
          </div>
          <div style={card}>
            <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1a1a2e", marginBottom: 18 }}>🍽 Food & Dining</h3>
            <label style={{ ...fieldLabel, marginBottom: 8, display: "block" }}>Grocery / home cooking style</label>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 20 }}>
              {[{ k: "frugal", l: "Frugal", s: "Viva, Nesto, bulk" }, { k: "moderate", l: "Moderate", s: "Carrefour, Lulu" }, { k: "comfortable", l: "Comfortable", s: "Spinneys, Waitrose" }].map(g =>
                <B key={g.k} sel={grocL === g.k} onClick={() => setGrocL(g.k)} sub={g.s} sm>{g.l}</B>
              )}
            </div>
            <div style={{ borderTop: "1px solid #dddde6", paddingTop: 18, display: "flex", flexDirection: "column", gap: 16 }}>
              <p style={{ fontSize: 13, color: "#8e8ea0" }}>How often do you eat out or order in?</p>
              <Stp value={lunchW} onChange={setLunchW} label="Lunches out" suf="/week" max={14} />
              <Sli value={lunchC} onChange={setLunchC} min={20} max={300} label="Avg lunch cost" />
              <Stp value={dinW} onChange={setDinW} label="Dinners out" suf="/week" max={7} />
              <Sli value={dinC} onChange={setDinC} min={50} max={800} step={10} label="Avg dinner cost" />
              <Stp value={cofW} onChange={setCofW} label="Coffees / café" suf="/week" max={21} />
              <Stp value={delW} onChange={setDelW} label="Deliveries" suf="/week" max={14} />
              <Sli value={delC} onChange={setDelC} min={25} max={300} label="Avg delivery order" />
            </div>
            <div style={{ background: "#eff6ff", borderRadius: 10, padding: 16, border: "1px solid #bfdbfe", marginTop: 18 }}>
              <div style={{ fontSize: 12, color: "#5a5a72", marginBottom: 8, fontWeight: 600 }}>Estimated monthly food spend</div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                <span style={{ fontSize: 13 }}><span style={{ color: "#8e8ea0" }}>Groceries: </span><span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#1d4ed8", fontWeight: 500 }}>AED {liveFood.g.toLocaleString()}</span></span>
                <span style={{ fontSize: 13 }}><span style={{ color: "#8e8ea0" }}>Eating out: </span><span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#1d4ed8", fontWeight: 500 }}>AED {liveFood.e.toLocaleString()}</span></span>
                <span style={{ fontSize: 13 }}><span style={{ color: "#8e8ea0" }}>Total: </span><span style={{ fontFamily: "'JetBrains Mono', monospace", color: "#1a1a2e", fontWeight: 700 }}>AED {(liveFood.g + liveFood.e).toLocaleString()}</span></span>
              </div>
            </div>
          </div>
          <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontSize: 15 }}>
            <input type="checkbox" checked={gym} onChange={e => setGym(e.target.checked)} style={{ accentColor: "#2563eb", width: 16, height: 16 }} />
            Gym membership (~AED 350/mo)
          </label>
          <div>
            <label style={fieldLabel}>Domestic help</label>
            <div style={{ display: "flex", gap: 8, marginTop: 8, flexWrap: "wrap" }}>
              {[{ k: "none", l: "None" }, { k: "weekly", l: "Weekly cleaner", s: "~AED 600/mo" }, { k: "fulltime", l: "Full-time maid", s: "~AED 3,500/mo" }].map(m =>
                <B key={m.k} sel={maid === m.k} onClick={() => setMaid(m.k)} sub={m.s} sm>{m.l}</B>
              )}
            </div>
          </div>
        </div>}

        {/* Step 3: Results */}
        {step === 3 && res && <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Verdict */}
          <div style={{ background: verdict.bg, border: `1.5px solid ${verdict.border}`, borderRadius: 12, padding: 24 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 32, height: 32, borderRadius: "50%", background: verdict.color, color: "white",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 16, fontWeight: 700,
              }}>{verdict.icon}</div>
              <span style={{ fontSize: 17, fontWeight: 700, color: verdict.color }}>{verdict.t}</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
              <div>
                <div style={{ fontSize: 11, color: "#8e8ea0", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>Monthly Income</div>
                <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#1a1a2e", marginTop: 4 }}>{fmt(res.effMo)}</div>
                {res.haAED > 0 && <div style={{ fontSize: 11, color: "#2563eb" }}>incl. {fmt(res.haAED)} housing</div>}
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#8e8ea0", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>Monthly Expenses</div>
                <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#dc2626", marginTop: 4 }}>{fmt(res.totMo)}</div>
              </div>
              <div>
                <div style={{ fontSize: 11, color: "#8e8ea0", textTransform: "uppercase", letterSpacing: "0.04em", fontWeight: 600 }}>Remaining</div>
                <div style={{ fontSize: 20, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: res.rem >= 0 ? "#16a34a" : "#dc2626", marginTop: 4 }}>{fmt(res.rem)}</div>
                <div style={{ fontSize: 11, color: "#8e8ea0" }}>{Math.round(res.sRate)}% savings rate</div>
              </div>
            </div>
          </div>

          {/* Monthly breakdown */}
          <div style={card}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 18, color: "#1a1a2e" }}>Monthly Cost Breakdown</h3>
            <Bar data={res.bd} />
            <div style={{ marginTop: 16, paddingTop: 14, borderTop: "1px solid #dddde6", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 15, fontWeight: 600, color: "#5a5a72" }}>Total Monthly</span>
              <span style={{ fontSize: 18, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#dc2626" }}>{fmt(res.totMo)}</span>
            </div>
          </div>

          {/* Food detail */}
          <div style={card}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 18, color: "#1a1a2e" }}>🍽 Food Breakdown</h3>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
              {[
                { l: "Groceries & cooking", v: res.food.groc, i: "🛒" },
                { l: "Lunches out", v: res.food.lunch, i: "🥗" },
                { l: "Dinners out", v: res.food.din, i: "🍽" },
                { l: "Coffees & café", v: res.food.cof, i: "☕" },
                { l: "Delivery orders", v: res.food.del, i: "🛵" },
              ].filter(x => x.v > 0).map(x => (
                <div key={x.l} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "#f0f0f6", borderRadius: 8 }}>
                  <span style={{ fontSize: 13, color: "#5a5a72" }}>{x.i} {x.l}</span>
                  <span style={{ fontSize: 13, fontFamily: "'JetBrains Mono', monospace", color: "#1a1a2e", fontWeight: 500 }}>{fmt(x.v)}</span>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid #dddde6", display: "flex", justifyContent: "space-between" }}>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#5a5a72" }}>Total food spend</span>
              <span style={{ fontSize: 16, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#1d4ed8" }}>{fmt(res.food.tot)}</span>
            </div>
            <div style={{ fontSize: 13, color: "#8e8ea0", marginTop: 8, lineHeight: 1.5 }}>
              That's {Math.round((res.food.tot / res.effMo) * 100)}% of your monthly income on food.
              {res.food.tot / res.effMo > 0.3 && <span style={{ color: "#d97706" }}> Consider reducing eating out to save more.</span>}
            </div>
          </div>

          {/* One-time */}
          <div style={card}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer" }} onClick={() => setShowOT(!showOT)}>
              <h3 style={{ fontSize: 16, fontWeight: 600, color: "#1a1a2e" }}>One-Time Setup Costs {showOT ? "▾" : "▸"}</h3>
              <span style={{ fontSize: 18, fontWeight: 700, fontFamily: "'JetBrains Mono', monospace", color: "#d97706" }}>{fmt(res.totOT)}</span>
            </div>
            {showOT && <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 6 }}>
              {res.ot.filter(x => x.a > 0).map(x => (
                <div key={x.l} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0" }}>
                  <span style={{ fontSize: 14, color: "#5a5a72" }}>{x.l}</span>
                  <span style={{ fontSize: 14, fontFamily: "'JetBrains Mono', monospace", color: "#1a1a2e", fontWeight: 500 }}>{fmt(x.a)}</span>
                </div>
              ))}
              <div style={{ marginTop: 8, paddingTop: 12, borderTop: "1px solid #dddde6", fontSize: 13, color: "#5a5a72", lineHeight: 1.6 }}>
                💡 Budget at least <strong style={{ color: "#d97706" }}>{fmt(res.totOT)}</strong> in savings before arriving — that's roughly <strong style={{ color: "#d97706" }}>{Math.ceil(res.totOT / res.effMo)} month{Math.ceil(res.totOT / res.effMo) !== 1 ? "s" : ""}</strong> of your salary just for setup costs.
              </div>
            </div>}
          </div>

          {/* Tips */}
          <div style={card}>
            <h3 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16, color: "#1a1a2e" }}>💡 Things People Often Miss</h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, fontSize: 14, color: "#5a5a72", lineHeight: 1.7 }}>
              <p>• <strong style={{ color: "#1a1a2e" }}>Rent is paid in cheques</strong> — typically 1-4 post-dated cheques per year. Fewer cheques = less negotiating power. Budget for large lump sums.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>No credit history</strong> — you start from zero. Getting a credit card, car loan, or phone contract can be difficult initially.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>School fees increase yearly</strong> — most schools raise tuition 3-8% annually. Factor this into multi-year planning.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>Summer flights home</strong> — budget {fmt(3000)}-{fmt(8000)}+ per person for annual return flights.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>End of service gratuity</strong> — ~21 days' pay per year (first 5 years). This is your only "pension".</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>Health insurance gaps</strong> — employer plans often cover the employee only, or have limited coverage for dependants. Dental, maternity, and pre-existing conditions may be excluded or capped. Check exactly what's covered before you arrive — upgrading to comprehensive family coverage can cost AED 5,000-15,000+ per person per year.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>Insurance is mandatory</strong> — in Dubai and Abu Dhabi, you cannot get a visa issued or renewed without valid health insurance for every family member. Some employers only cover the minimum legal requirement, which may have low claim limits and restricted hospital networks.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>VAT at 5%</strong> — applies to most goods, services, dining out, and electronics.</p>
              <p>• <strong style={{ color: "#1a1a2e" }}>Ramadan & summer</strong> — best time to negotiate rent. Demand drops significantly.</p>
            </div>
          </div>

          {/* Disclaimer */}
          <div style={{ background: "#fffbeb", borderRadius: 12, padding: 20, border: "1px solid #fde68a" }}>
            <p style={{ fontSize: 13, color: "#92400e", lineHeight: 1.7 }}>
              <strong>⚠ Disclaimer:</strong> All figures shown are estimates based on 2025/2026 data and are intended as a guide only. Actual costs vary depending on your specific circumstances, employer package, and market conditions at the time of your move. Always confirm figures with official sources (GDRFA, KHDA, ADEK, DLD, DEWA) before making financial decisions.
            </p>
            <p style={{ fontSize: 13, color: "#92400e", lineHeight: 1.7, marginTop: 8 }}>
              Spot something outdated or inaccurate? We want to keep this tool as reliable as possible.{" "}
              <a href="mailto:feedback@emiratesmove.com?subject=UAE%20Calculator%20-%20Data%20Feedback" style={{ color: "#2563eb", textDecoration: "none", fontWeight: 600 }}>
                Let us know →
              </a>
            </p>
          </div>

          <button onClick={() => setStep(0)} style={{
            padding: "14px 24px", borderRadius: 10, border: "1.5px solid #dddde6",
            background: "#ffffff", color: "#2563eb", fontSize: 15, cursor: "pointer",
            fontWeight: 600, alignSelf: "center", fontFamily: "'Source Sans 3', sans-serif",
            boxShadow: "0 1px 3px rgba(0,0,0,0.04)",
          }}>← Start over with different inputs</button>
        </div>}
      </div>

      {/* ═══ NAV ═══ */}
      {step < 3 && <div style={{
        position: "fixed", bottom: 0, left: 0, right: 0,
        background: "rgba(247,247,251,0.92)", backdropFilter: "blur(12px)",
        borderTop: "1px solid #dddde6", padding: "14px 20px",
      }}>
        <div style={{ maxWidth: 720, margin: "0 auto", display: "flex", justifyContent: "space-between" }}>
          <button onClick={() => setStep(Math.max(0, step - 1))} disabled={step === 0} style={{
            padding: "12px 24px", borderRadius: 10, border: "1.5px solid #dddde6",
            background: "#ffffff", color: step === 0 ? "#dddde6" : "#1a1a2e",
            fontSize: 15, cursor: step === 0 ? "default" : "pointer",
            fontFamily: "'Source Sans 3', sans-serif", fontWeight: 500,
          }}>← Back</button>
          <button onClick={() => canGo && setStep(step + 1)} disabled={!canGo} style={{
            padding: "12px 32px", borderRadius: 10, border: "none",
            background: canGo ? "#2563eb" : "#f0f0f6",
            color: canGo ? "#fff" : "#8e8ea0",
            fontSize: 15, fontWeight: 600, cursor: canGo ? "pointer" : "default",
            fontFamily: "'Source Sans 3', sans-serif",
            boxShadow: canGo ? "0 2px 12px rgba(37,99,235,0.25)" : "none",
          }}>{step === 2 ? "Calculate →" : "Continue →"}</button>
        </div>
      </div>}
    </div>
  );
}
