import { useState } from "react";

const Icon = ({ type }) => {
  const s = { width: 20, height: 20, strokeWidth: 1.8, fill: "none", stroke: "#C9A84C", strokeLinecap: "round", strokeLinejoin: "round" };
  const icons = {
    ai: <svg viewBox="0 0 24 24" style={s}><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>,
    touch: <svg viewBox="0 0 24 24" style={s}><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/><line x1="6" y1="1" x2="6" y2="4"/><line x1="10" y1="1" x2="10" y2="4"/><line x1="14" y1="1" x2="14" y2="4"/></svg>,
    quote: <svg viewBox="0 0 24 24" style={s}><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>,
    funnel: <svg viewBox="0 0 24 24" style={s}><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>,
    cross: <svg viewBox="0 0 24 24" style={s}><line x1="12" y1="2" x2="12" y2="22"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>,
    eye: <svg viewBox="0 0 24 24" style={s}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
    check: <svg viewBox="0 0 24 24" style={s}><polyline points="20 6 9 17 4 12"/></svg>,
    x: <svg viewBox="0 0 24 24" style={s}><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
    mail: <svg viewBox="0 0 24 24" style={s}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
    phone: <svg viewBox="0 0 24 24" style={s}><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.38 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.56a16 16 0 0 0 6.29 6.29l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  };
  return icons[type] || null;
};

const GOLD = "#C9A84C";
const DARK = "#0A0E1A";
const CARD = "#151E2E";
const DARK3 = "#1C2537";
const MUTED = "#8892A4";
const GREEN = "#22C55E";
const RED = "#FF6B6B";

const T = {
  en: {
    badge: "Early Access · KSA & UAE",
    h1a: "Your agents are losing clients",
    h1b: "you'll never know about.",
    sub: "AI-powered CRM built for insurance agents and brokers in Saudi Arabia. Sell more policies, stop losing clients, automate the routine.",
    emailPh: "Work email",
    waPh: "WhatsApp number (+966...)",
    cta: "Join the Waitlist",
    ctaReserve: "Reserve My Spot",
    social: "53 insurance managers already waiting",
    success: "✓ You're on the list. We'll reach out personally within 48 hours.",
    stats: [
      { num: "$1.8B", label: "Total addressable market" },
      { num: "31%", label: "Market growth per year" },
      { num: "11", label: "Competitors in KSA" },
      { num: "65%", label: "Insurers still on Excel" },
    ],
    painLabel: "The Problem",
    painH: "80% of insurance sales happen after 5+ touchpoints. Without automation, your agents simply can't keep up.",
    pains: [
      { icon: "ai", h: "No idea who to call today", p: "Your agents open WhatsApp and guess. They miss renewals, forget follow-ups, and lose clients to competitors who remembered." },
      { icon: "quote", h: "2–3 hours wasted on quotes daily", p: "Agents open 10–15 websites and enter the same data over and over. That's a full work day lost every week." },
      { icon: "funnel", h: "Pipeline? It's a WhatsApp chat", p: "Leads exist in personal messages. No one knows what's hot, what's dead, or what needs a call today." },
    ],
    solLabel: "The Solution",
    solH: "One platform. Every client. Every deal. Fully automated.",
    feats: [
      { icon: "ai", h: "AI Daily Advisor", p: "Every morning: \"Call Ahmed — his policy expires in 14 days. Offer renewal + home insurance.\" AI analyzes 200–500 clients and tells agents exactly who to contact and what to say." },
      { icon: "touch", h: "Automated Touchpoints", p: "Birthday messages, renewal reminders, useful tips — sent automatically. No agent can manually maintain 300+ client relationships." },
      { icon: "quote", h: "Multi-Quote in One Click", p: "Enter client data once. The system pulls prices from 20+ insurers instantly. Agents save 2–3 hours every single day." },
      { icon: "funnel", h: "Smart Sales Funnel", p: "Visual board with all leads as cards. AI highlights red (no contact 7+ days) and green (opened message 3x today). Agents always know priorities." },
      { icon: "cross", h: "Cross-Sell Intelligence", p: "\"47 of your clients have car insurance but no home coverage. Here's the call script.\" AI-driven recommendations with 73%+ accuracy." },
    ],
    whoLabel: "Who It's For",
    whoH: "Built for teams managing clients at scale — not for everyone.",
    yes: [
      "Insurance companies with 50–300 staff",
      "Independent brokers with 200–500 clients",
      "Teams tired of Excel + WhatsApp combo",
      "Agencies scaling under Vision 2030",
    ],
    no: [
      "Already happy with Salesforce / existing CRM",
      "Looking for accounting or claims software",
    ],
    ctaH: "Help us build exactly what you need.",
    ctaP: "We're speaking with 50 insurance managers before writing a single line of code. Early members get free first year and direct input on features.",
    emailPh2: "Work email",
    waPh2: "WhatsApp (+966...)",
  },
  ar: {
    badge: "وصول مبكر · KSA & UAE",
    h1a: "وكلاؤك يخسرون عملاء",
    h1b: "لن تعلم عنهم أبداً.",
    sub: "نظام CRM مدعوم بالذكاء الاصطناعي لوكلاء ووسطاء التأمين في المملكة العربية السعودية. بع المزيد من الوثائق، احتفظ بعملائك، أتمت الروتين.",
    emailPh: "البريد الإلكتروني",
    waPh: "رقم واتساب (+966...)",
    cta: "انضم لقائمة الانتظار",
    ctaReserve: "احجز مكاني",
    social: "53 مديراً في قائمة الانتظار",
    success: "✓ تم تسجيلك. سنتواصل معك شخصياً خلال 48 ساعة.",
    stats: [
      { num: "$1.8B", label: "حجم السوق الإجمالي" },
      { num: "31%", label: "نمو السوق سنوياً" },
      { num: "11", label: "منافس في السوق السعودي" },
      { num: "65%", label: "شركات لا تزال تستخدم Excel" },
    ],
    painLabel: "المشكلة",
    painH: "80% من مبيعات التأمين تحدث بعد 5+ نقاط تواصل. بدون أتمتة، وكلاؤك ببساطة لا يستطيعون المواكبة.",
    pains: [
      { icon: "ai", h: "لا أحد يعرف من يتصل به اليوم", p: "وكلاؤك يفتحون واتساب ويخمنون. يفوّتون التجديدات، ينسون المتابعات، ويخسرون العملاء للمنافسين الذين تذكروا." },
      { icon: "quote", h: "2-3 ساعات ضائعة يومياً في الأسعار", p: "يفتح الوكيل 10-15 موقعاً ويدخل نفس البيانات مراراً. هذا يوم عمل كامل مهدر كل أسبوع." },
      { icon: "funnel", h: "خط المبيعات؟ هو محادثة واتساب", p: "العملاء المحتملون في رسائل شخصية. لا أحد يعرف ما هو ساخن أو بارد أو يحتاج اتصالاً اليوم." },
    ],
    solLabel: "الحل",
    solH: "منصة واحدة. كل عميل. كل صفقة. مؤتمتة بالكامل.",
    feats: [
      { icon: "ai", h: "مستشار الذكاء الاصطناعي اليومي", p: "كل صباح: «اتصل بأحمد — وثيقته تنتهي خلال 14 يوماً. اعرض التجديد + تأمين المنزل.» يحلل الذكاء الاصطناعي 200-500 عميل ويخبر الوكلاء بمن يتصلون وماذا يقولون." },
      { icon: "touch", h: "نقاط التواصل التلقائية", p: "تهاني أعياد الميلاد، تذكيرات التجديد، نصائح مفيدة — ترسل تلقائياً. لا يستطيع أي وكيل الحفاظ يدوياً على علاقات مع 300+ عميل." },
      { icon: "quote", h: "عروض أسعار متعددة بنقرة واحدة", p: "أدخل بيانات العميل مرة واحدة. يسحب النظام أسعاراً من 20+ شركة تأمين فوراً. يوفر الوكلاء 2-3 ساعات يومياً." },
      { icon: "funnel", h: "قمع المبيعات الذكي", p: "لوحة بصرية بجميع العملاء المحتملين كبطاقات. يسلط الذكاء الاصطناعي الضوء بالأحمر على المهملين (7+ أيام بلا تواصل) والأخضر على الساخنين." },
      { icon: "cross", h: "ذكاء البيع التقاطعي", p: "«47 من عملائك لديهم تأمين سيارات لكن لا تأمين منزل. إليك سكريبت المكالمة.» توصيات بدقة 73%+." },
    ],
    whoLabel: "لمن هذا المنتج",
    whoH: "مبني للفرق التي تدير عملاء على نطاق واسع — وليس للجميع.",
    yes: [
      "شركات التأمين بـ 50-300 موظف",
      "وسطاء مستقلون بـ 200-500 عميل",
      "فرق تعبت من مزيج Excel وواتساب",
      "وكالات تتوسع في ظل رؤية 2030",
    ],
    no: [
      "راضٍ عن Salesforce أو CRM حالي",
      "تبحث عن برنامج محاسبة أو مطالبات",
    ],
    ctaH: "ساعدنا نبني ما تحتاجه بالضبط.",
    ctaP: "نتحدث مع 50 مدير تأمين قبل أن نكتب سطراً من الكود. الأعضاء الأوائل يحصلون على السنة الأولى مجاناً + تأثير مباشر على الميزات.",
    emailPh2: "البريد الإلكتروني",
    waPh2: "واتساب (+966...)",
  }
};

const SHEETS_URL = "https://script.google.com/macros/s/AKfycbyd6k-9kjn-Q9Z9kEsecQI8o_Hy66jxIy_3kf37HCWZTAgs9rwFYYmkOIyvjEDguqa4/exec";

function WaitlistForm({ prefix, lang, onSubmit, submitted }) {
  const c = T[lang];
  const [email, setEmail] = useState("");
  const [wa, setWa] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const isAr = lang === "ar";

  const handle = async () => {
    if (!email.includes("@")) { setErr(isAr ? "أدخل بريداً إلكترونياً صحيحاً" : "Enter a valid email"); return; }
    if (!wa.trim()) { setErr(isAr ? "أدخل رقم واتساب" : "Enter your WhatsApp number"); return; }
    setErr("");
    setLoading(true);
    try {
      await fetch(SHEETS_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, whatsapp: wa, source: prefix }),
      });
    } catch (e) {}
    setLoading(false);
    onSubmit({ email, wa });
  };

  if (submitted) return (
    <div style={{ background: "rgba(34,197,94,0.1)", border: "1px solid rgba(34,197,94,0.3)", borderRadius: 12, padding: "18px 24px", color: GREEN, fontWeight: 600, fontSize: 15, maxWidth: 520, margin: "0 auto" }}>{c.success}</div>
  );

  return (
    <div style={{ maxWidth: 520, margin: "0 auto" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 10 }}>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: isAr ? "auto" : 14, right: isAr ? 14 : "auto", top: "50%", transform: "translateY(-50%)", opacity: 0.5 }}><Icon type="mail" /></div>
          <input
            value={email} onChange={e => setEmail(e.target.value)}
            placeholder={prefix === "hero" ? c.emailPh : c.emailPh2}
            style={{ width: "100%", padding: isAr ? "13px 44px 13px 18px" : "13px 18px 13px 44px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.05)", color: "#F0F4FF", fontSize: 15, fontFamily: "inherit", outline: "none", direction: isAr ? "rtl" : "ltr" }}
          />
        </div>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: isAr ? "auto" : 14, right: isAr ? 14 : "auto", top: "50%", transform: "translateY(-50%)", opacity: 0.5 }}><Icon type="phone" /></div>
          <input
            value={wa} onChange={e => setWa(e.target.value)}
            placeholder={prefix === "hero" ? c.waPh : c.waPh2}
            style={{ width: "100%", padding: isAr ? "13px 44px 13px 18px" : "13px 18px 13px 44px", borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.05)", color: "#F0F4FF", fontSize: 15, fontFamily: "inherit", outline: "none", direction: isAr ? "rtl" : "ltr" }}
          />
        </div>
        <button onClick={handle} disabled={loading} style={{ padding: "14px 28px", background: loading ? "#a07830" : GOLD, color: DARK, border: "none", borderRadius: 10, fontSize: 15, fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", fontFamily: "inherit", letterSpacing: 0.3, transition: "background 0.2s" }}>
          {loading ? (isAr ? "جاري الإرسال..." : "Sending...") : `${prefix === "hero" ? c.cta : c.ctaReserve} ${isAr ? "←" : "→"}`}
        </button>
      </div>
      {err && <p style={{ color: RED, fontSize: 13, marginTop: 4 }}>{err}</p>}
    </div>
  );
}

export default function InsureFlowLanding() {
  const [lang, setLang] = useState("en");
  const [submitted, setSubmitted] = useState({ hero: false, cta: false });
  const isAr = lang === "ar";
  const c = T[lang];

  return (
    <div style={{ fontFamily: isAr ? "'Tajawal', sans-serif" : "'Inter', sans-serif", background: DARK, color: "#F0F4FF", direction: isAr ? "rtl" : "ltr", minHeight: "100vh", overflowX: "hidden" }}>

      {/* Google Fonts */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Tajawal:wght@400;500;700;800&display=swap'); * { box-sizing: border-box; margin: 0; padding: 0; } input::placeholder { color: #8892A4; } input:focus { border-color: #C9A84C !important; }`}</style>

      {/* NAV */}
      <nav style={{ position: "sticky", top: 0, zIndex: 100, background: "rgba(10,14,26,0.97)", backdropFilter: "blur(12px)", borderBottom: "1px solid rgba(201,168,76,0.15)", padding: "13px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 17, fontWeight: 800, color: GOLD, letterSpacing: -0.5 }}>
          InsureFlow <span style={{ color: MUTED, fontWeight: 400, fontSize: 13 }}>CRM</span>
        </span>
        <div style={{ display: "flex", gap: 8 }}>
          {["en", "ar"].map(l => (
            <button key={l} onClick={() => setLang(l)} style={{ padding: "6px 16px", borderRadius: 20, border: `1px solid ${lang === l ? GOLD : "rgba(201,168,76,0.35)"}`, background: lang === l ? GOLD : "transparent", color: lang === l ? DARK : MUTED, fontWeight: lang === l ? 700 : 400, fontSize: 13, cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s" }}>
              {l === "en" ? "EN" : "عربي"}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section style={{ minHeight: "92vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px 60px", textAlign: isAr ? "right" : "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -200, left: "50%", transform: "translateX(-50%)", width: 900, height: 900, background: "radial-gradient(circle, rgba(201,168,76,0.07) 0%, transparent 65%)", pointerEvents: "none" }} />
        <div style={{ maxWidth: 740, position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(201,168,76,0.1)", border: "1px solid rgba(201,168,76,0.25)", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: GOLD, marginBottom: 30, fontWeight: 500 }}>
            <span style={{ width: 6, height: 6, background: GOLD, borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />
            {c.badge}
          </div>
          <h1 style={{ fontSize: "clamp(30px,5vw,56px)", fontWeight: 900, lineHeight: 1.1, letterSpacing: -1.5, marginBottom: 20 }}>
            {c.h1a}<br /><span style={{ color: GOLD }}>{c.h1b}</span>
          </h1>
          <p style={{ fontSize: "clamp(15px,2vw,18px)", color: MUTED, maxWidth: 540, margin: isAr ? "0 0 40px auto" : "0 auto 40px", lineHeight: 1.75 }}>{c.sub}</p>
          <WaitlistForm prefix="hero" lang={lang} submitted={submitted.hero} onSubmit={() => setSubmitted(s => ({ ...s, hero: true }))} />
          <p style={{ marginTop: 14, fontSize: 13, color: MUTED }}><span style={{ color: GREEN, fontWeight: 600 }}>53</span> {isAr ? "مديراً في قائمة الانتظار · لا رسائل مزعجة" : "insurance managers already waiting · No spam"}</p>
        </div>
      </section>

      {/* STATS */}
      <div style={{ display: "flex", justifyContent: "center", gap: 40, padding: "36px 24px", borderTop: "1px solid rgba(255,255,255,0.06)", borderBottom: "1px solid rgba(255,255,255,0.06)", flexWrap: "wrap", background: "rgba(255,255,255,0.01)" }}>
        {c.stats.map((s, i) => (
          <div key={i} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 30, fontWeight: 900, color: GOLD, letterSpacing: -1 }}>{s.num}</div>
            <div style={{ fontSize: 12, color: MUTED, marginTop: 5, maxWidth: 130 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* PAINS */}
      <div style={{ padding: "76px 24px", maxWidth: 1080, margin: "0 auto" }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2.5, color: GOLD, textTransform: "uppercase", marginBottom: 14 }}>{c.painLabel}</p>
        <h2 style={{ fontSize: "clamp(22px,3.5vw,36px)", fontWeight: 800, letterSpacing: -0.8, marginBottom: 44, maxWidth: 620, lineHeight: 1.3 }}>{c.painH}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18 }}>
          {c.pains.map((p, i) => (
            <div key={i} style={{ background: CARD, border: "1px solid rgba(255,255,255,0.07)", borderRadius: 16, padding: 26, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: isAr ? "auto" : 0, right: isAr ? 0 : "auto", width: "55%", height: 2, background: `linear-gradient(${isAr ? 270 : 90}deg, ${GOLD}, transparent)` }} />
              <div style={{ width: 40, height: 40, background: "rgba(201,168,76,0.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                <Icon type={p.icon} />
              </div>
              <h3 style={{ fontSize: 16, fontWeight: 700, marginBottom: 8, lineHeight: 1.35 }}>{p.h}</h3>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7 }}>{p.p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FEATURES */}
      <div style={{ padding: "0 24px 76px", maxWidth: 1080, margin: "0 auto" }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2.5, color: GOLD, textTransform: "uppercase", marginBottom: 14 }}>{c.solLabel}</p>
        <h2 style={{ fontSize: "clamp(22px,3.5vw,36px)", fontWeight: 800, letterSpacing: -0.8, marginBottom: 44, lineHeight: 1.3 }}>{c.solH}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 18 }}>
          {c.feats.map((f, i) => (
            <div key={i} style={{ background: DARK3, border: "1px solid rgba(255,255,255,0.06)", borderRadius: 14, padding: 24 }}>
              <div style={{ width: 40, height: 40, background: "rgba(201,168,76,0.1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                <Icon type={f.icon} />
              </div>
              <h3 style={{ fontSize: 15, fontWeight: 700, marginBottom: 8 }}>{f.h}</h3>
              <p style={{ fontSize: 14, color: MUTED, lineHeight: 1.7 }}>{f.p}</p>
            </div>
          ))}
        </div>
      </div>

      {/* FOR WHO */}
      <div style={{ padding: "0 24px 76px", maxWidth: 1080, margin: "0 auto" }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: 2.5, color: GOLD, textTransform: "uppercase", marginBottom: 14 }}>{c.whoLabel}</p>
        <h2 style={{ fontSize: "clamp(22px,3.5vw,36px)", fontWeight: 800, letterSpacing: -0.8, marginBottom: 40, lineHeight: 1.3 }}>{c.whoH}</h2>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, maxWidth: 680 }}>
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: GREEN, letterSpacing: 0.5 }}>{isAr ? "مناسب تماماً" : "GREAT FIT"}</h3>
            {c.yes.map((item, i) => (
              <div key={i} style={{ fontSize: 14, color: MUTED, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 10, alignItems: "flex-start", flexDirection: isAr ? "row-reverse" : "row" }}>
                <div style={{ width: 18, height: 18, marginTop: 1, flexShrink: 0 }}><Icon type="check" /></div>
                <span>{item}</span>
              </div>
            ))}
          </div>
          <div>
            <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 16, color: RED, letterSpacing: 0.5 }}>{isAr ? "ليس لك" : "NOT FOR YOU"}</h3>
            {c.no.map((item, i) => (
              <div key={i} style={{ fontSize: 14, color: MUTED, padding: "9px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", display: "flex", gap: 10, alignItems: "flex-start", flexDirection: isAr ? "row-reverse" : "row" }}>
                <div style={{ width: 18, height: 18, marginTop: 1, flexShrink: 0 }}><Icon type="x" /></div>
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FINAL CTA */}
      <div style={{ background: `linear-gradient(135deg, ${DARK3} 0%, rgba(201,168,76,0.04) 100%)`, border: "1px solid rgba(201,168,76,0.18)", borderRadius: 24, padding: "56px 36px", textAlign: isAr ? "right" : "center", maxWidth: 780, margin: "0 auto 80px" }}>
        <h2 style={{ fontSize: "clamp(22px,3.5vw,36px)", fontWeight: 800, marginBottom: 14, letterSpacing: -1, lineHeight: 1.2 }}>{c.ctaH}</h2>
        <p style={{ color: MUTED, marginBottom: 36, fontSize: 16, maxWidth: 500, margin: isAr ? "0 0 36px auto" : "0 auto 36px", lineHeight: 1.7 }}>{c.ctaP}</p>
        <WaitlistForm prefix="cta" lang={lang} submitted={submitted.cta} onSubmit={() => setSubmitted(s => ({ ...s, cta: true }))} />
      </div>

      {/* FOOTER */}
      <footer style={{ textAlign: "center", padding: "24px", fontSize: 13, color: MUTED, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
        InsureFlow CRM · KSA & UAE · <a href="mailto:beratener95@gmail.com" style={{ color: GOLD, textDecoration: "none" }}>beratener95@gmail.com</a>
      </footer>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.3} }
        @media (max-width: 600px) {
          .forwho-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

