import { useState, useRef, useEffect, useCallback } from "react";

const LANGUAGES = [
  { code: "en", label: "English",        native: "English",    dir: "ltr" },
  { code: "es", label: "Spanish",        native: "Español",    dir: "ltr" },
  { code: "zh", label: "Chinese",        native: "中文",        dir: "ltr" },
  { code: "tl", label: "Tagalog",        native: "Tagalog",    dir: "ltr" },
  { code: "vi", label: "Vietnamese",     native: "Tiếng Việt", dir: "ltr" },
  { code: "ar", label: "Arabic",         native: "العربية",    dir: "rtl" },
  { code: "fr", label: "French",         native: "Français",   dir: "ltr" },
  { code: "ko", label: "Korean",         native: "한국어",      dir: "ltr" },
  { code: "ru", label: "Russian",        native: "Русский",    dir: "ltr" },
  { code: "ht", label: "Haitian Creole", native: "Kreyòl",     dir: "ltr" },
  { code: "pt", label: "Portuguese",     native: "Português",  dir: "ltr" },
];

const EN = {
  appName: "IEP Navigator",
  appTagline: "for parents & caregivers",
  tabs: ["📋 My IEP", "✨ Analysis", "💬 Ask Questions", "⚖️ My Rights"],
  uploadTitle: "Upload or paste your child's IEP",
  uploadSubtitle: "We'll translate the jargon, flag concerns, and give you questions to bring to your next meeting.",
  uploadZone: "Drop your IEP PDF here, or click to browse",
  uploadHint: "PDF files only · Your file is never stored",
  changeFile: "Change file",
  orDivider: "or paste text instead",
  pasteLabel: "Paste IEP text here",
  trySample: "Try a sample IEP",
  clearBtn: "Clear",
  analyzeBtn: "Analyze My IEP",
  analyzing: "Analyzing…",
  analyzingTitle: "Reading your IEP carefully…",
  analyzingSubtitle: "Translating jargon, checking for gaps, preparing your questions",
  tipTitle: "What to upload",
  tipBody: "Upload the PDF your school sent you, or copy-paste any section — goals, services, present levels, or the whole document.",
  privacyTitle: "Your privacy",
  privacyBody: "Remove your child's full name before uploading. No data is stored — each session is completely fresh.",
  rightsPrompt: "New to IEPs?",
  rightsBody: "Check the My Rights tab to understand your 10 key rights under federal law before your next meeting.",
  noAnalysis: "No analysis yet",
  noAnalysisBody: "Upload or paste your IEP and run an analysis first.",
  goToIEP: "Go to My IEP",
  analysisTitle: "Your IEP Analysis",
  analysisSubtitle: "Have questions? Head to Ask Questions to dig deeper.",
  committing: "What this IEP commits to providing",
  flags: "Things to look at closely",
  noFlags: "No major red flags — but always read carefully and ask questions!",
  glossary: "Jargon decoded",
  questionsTitle: "Questions to bring to your next meeting",
  questionsSubtitle: "Based on what we found in your child's IEP",
  askFollowUp: "Ask follow-up questions",
  chatTitle: "Ask anything about your IEP",
  chatWith: "I have your IEP in context — ask specific questions.",
  chatWithout: "No IEP loaded yet, but I can answer general questions about special education and IDEA.",
  chatPlaceholder: "Ask about your IEP, your rights, or the process…",
  tryAsking: "Try asking…",
  starters: [
    "What does FAPE mean and does my child have it?",
    "Can I request more services than what's in the IEP?",
    "What should I do if I disagree with the school?",
    "What is an IEE and do I have the right to one?",
    "How do I know if the goals are good enough?",
    "What happens if the school doesn't follow the IEP?",
    "Can I bring someone with me to the meeting?",
  ],
  rightsTitle: "Your 10 Key Rights as a Parent",
  rightsSubtitle: "Under IDEA, you are a required, equal member of the IEP team with real legal rights.",
  lawTitle: "The law is on your side",
  lawBody: "IDEA (Individuals with Disabilities Education Act) is federal law. Every public school in the US must follow it. These rights are not optional.",
  bringTitle: "You can bring support",
  bringBody: "You're allowed to bring a trusted person to any IEP meeting — a family member, friend, or professional advocate. You don't need to explain why.",
  phrasesTitle: "Empowering phrases to use",
  phrases: [
    "I'd like this in writing, please.",
    "What data supports this recommendation?",
    "What alternatives were considered?",
    "I do not consent to this at this time.",
    "I'd like to schedule a follow-up meeting.",
  ],
  disclaimer: "IEP Navigator provides general information about IDEA and special education rights. It is not legal advice. For specific legal situations, consult a qualified special education advocate or attorney. Find free support at your state's Parent Training and Information Center (PTI).",
  chars: "characters",
  privateNote: "Your text stays private and is not stored",
  errorMsg: "Something went wrong analyzing the IEP. Please try again.",
  tryAgain: "Try Again",
  howHelp: "How can I help you?",
  tryExample: "Try one of the examples",
  chatError: "I had trouble responding. Please try again.",
  pdfReady: "PDF ready to analyze",
  pdfPages: "pages",
  dropActive: "Drop your PDF here!",
  invalidFile: "Please upload a PDF file.",
  translating: "Translating interface…",
};

const RIGHTS = [
  { title: "Right to be informed", body: "The school must notify you in writing before changing — or refusing to change — your child's education program. This is called Prior Written Notice." },
  { title: "Free Appropriate Public Education (FAPE)", body: "Your child has the right to a free education specifically designed to meet their unique needs. 'Appropriate' doesn't mean the best possible — but it must genuinely benefit your child." },
  { title: "Least Restrictive Environment (LRE)", body: "Your child must be educated alongside non-disabled peers to the maximum extent appropriate. Removing them from general education requires justification." },
  { title: "You are a required IEP team member", body: "Schools cannot hold an IEP meeting without you (unless you agree in writing). You have an equal seat at the table — not just a signature role." },
  { title: "Independent Educational Evaluation (IEE)", body: "If you disagree with the school's evaluation, you can request an IEE at the school's expense. They must either fund it or file for a due process hearing." },
  { title: "Right to inspect all records", body: "You can review any educational records about your child within 45 days of requesting them." },
  { title: "Prior Written Notice", body: "Before any change to your child's placement or services, the school must give you written notice explaining what they propose, why, and what alternatives were considered." },
  { title: "Procedural Safeguards Notice", body: "At least once per year, the school must give you a document explaining all your rights under IDEA." },
  { title: "Right to dispute decisions", body: "If you disagree, you can request mediation (free), file a State Complaint (free), or request a Due Process Hearing." },
  { title: "Consent is yours to give — or withhold", body: "The school must get your written consent before evaluating your child or providing initial services. You can revoke consent at any time." },
];

const SAMPLE = `Student: Alex Johnson, Age 9, Grade 3
Disability: Specific Learning Disability (SLD) in Reading
Placement: General Education with Resource Room (3x/week, 30 min)

Present Levels: Alex reads at approximately a 1st grade level. Struggles with phonemic awareness and decoding multisyllabic words. Math is grade-level.

Annual Goals:
1. Improve oral reading fluency from 42 to 70 words per minute (DIBELS).
2. Use compensatory strategies when reading in general ed.

Services: Special Education Resource Room 3x/week, 30 min.
Accommodations: Extended time (1.5x), text-to-speech for assessments, preferential seating.`;

const GREEN = "#5a7a4a";
const CREAM = "#fdf8f3";

// ── API call goes to our secure server route ──────────────────────────────────
const callClaude = async (messages, system) => {
  const res = await fetch("/api/claude", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages, system }),
  });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  const data = await res.json();
  return data.content?.[0]?.text || "";
};

export default function IEPNavigator() {
  const [lang, setLang]           = useState("en");
  const [t, setT]                 = useState(EN);
  const [translating, setTrans]   = useState(false);
  const [uiCache, setCache]       = useState({ en: EN });
  const [showLang, setShowLang]   = useState(false);
  const [activeTab, setTab]       = useState("analyze");
  const [iepText, setIepText]     = useState("");
  const [pdfFile, setPdfFile]     = useState(null);
  const [isDragging, setDrag]     = useState(false);
  const [fileError, setFileErr]   = useState("");
  const [analysis, setAnalysis]   = useState(null);
  const [loading, setLoading]     = useState(false);
  const [chatMsgs, setChat]       = useState([]);
  const [chatInput, setChatIn]    = useState("");
  const [chatBusy, setChatBusy]   = useState(false);
  const [openRight, setOpenRight] = useState(null);

  const chatEnd  = useRef(null);
  const langMenu = useRef(null);
  const fileIn   = useRef(null);

  const dir      = LANGUAGES.find(l => l.code === lang)?.dir || "ltr";
  const langName = LANGUAGES.find(l => l.code === lang)?.label || "English";
  const hasContent = pdfFile || iepText.trim();

  useEffect(() => { chatEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMsgs]);
  useEffect(() => {
    const fn = (e) => { if (langMenu.current && !langMenu.current.contains(e.target)) setShowLang(false); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const switchLang = async (code) => {
    setShowLang(false);
    setLang(code);
    setChat([]);
    setAnalysis(null);
    if (code === "en") { setT(EN); return; }
    if (uiCache[code]) { setT(uiCache[code]); return; }
    setTrans(true);
    setT(EN);
    try {
      const lName = LANGUAGES.find(l => l.code === code)?.label;
      const raw = await callClaude(
        [{ role: "user", content: `Translate all string values in this JSON to ${lName}. Return ONLY valid JSON, no markdown:\n${JSON.stringify(EN)}` }],
        "You are a precise translator. Return only valid JSON with all string values translated. Preserve JSON structure exactly."
      );
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) {
        const translated = JSON.parse(m[0]);
        setCache(prev => ({ ...prev, [code]: translated }));
        setT(translated);
      }
    } catch { /* stay on English */ }
    setTrans(false);
  };

  const readPDF = useCallback((file) => {
    if (!file || file.type !== "application/pdf") { setFileErr(EN.invalidFile); return; }
    setFileErr("");
    const reader = new FileReader();
    reader.onload = (e) => {
      const b64 = e.target.result.split(",")[1];
      const preview = atob(b64.slice(0, 5000));
      const pages = (preview.match(/\/Type\s*\/Page[^s]/g) || []).length || "?";
      setPdfFile({ name: file.name, pages, b64 });
      setIepText("");
    };
    reader.readAsDataURL(file);
  }, []);

  const buildContent = (prompt) => {
    if (pdfFile) return [
      { type: "document", source: { type: "base64", media_type: "application/pdf", data: pdfFile.b64 } },
      { type: "text", text: prompt },
    ];
    return [{ type: "text", text: `${prompt}\n\nIEP:\n${iepText}` }];
  };

  const analyzeIEP = async () => {
    if (!hasContent) return;
    setLoading(true);
    setAnalysis(null);
    const sys = `You are a compassionate special education advocate. Respond ENTIRELY in ${langName}. Be warm and empowering.`;
    const prompt = `Analyze this IEP. Respond ONLY with valid JSON in ${langName}:\n{"summary":"plain-language summary","glossary":[{"term":"TERM","plain":"definition"}],"flags":[{"issue":"title","detail":"explanation"}],"questions":["q1","q2","q3","q4","q5","q6"]}\n3-7 glossary items, 2-5 flags, exactly 6 questions.`;
    try {
      const raw = await callClaude([{ role: "user", content: buildContent(prompt) }], sys);
      const m = raw.match(/\{[\s\S]*\}/);
      if (m) { setAnalysis(JSON.parse(m[0])); setTab("results"); }
      else throw new Error();
    } catch { setAnalysis({ error: t.errorMsg }); setTab("results"); }
    setLoading(false);
  };

  const sendChat = async () => {
    if (!chatInput.trim() || chatBusy) return;
    const msg = chatInput;
    setChat(p => [...p, { role: "user", content: msg }]);
    setChatIn("");
    setChatBusy(true);
    const sys = `You are a warm special education advocate. Respond ENTIRELY in ${langName}. Concise (2-4 paragraphs). Deep IDEA expertise.`;
    let messages;
    if (pdfFile && chatMsgs.length === 0) {
      messages = [{ role: "user", content: [
        { type: "document", source: { type: "base64", media_type: "application/pdf", data: pdfFile.b64 } },
        { type: "text", text: msg },
      ]}];
    } else if (iepText && chatMsgs.length === 0) {
      messages = [{ role: "user", content: `IEP: ${iepText.slice(0, 2000)}\n\nQuestion: ${msg}` }];
    } else {
      messages = [...chatMsgs, { role: "user", content: msg }].map(m => ({ role: m.role, content: m.content }));
    }
    try {
      const reply = await callClaude(messages, sys);
      setChat(p => [...p, { role: "assistant", content: reply }]);
    } catch {
      setChat(p => [...p, { role: "assistant", content: t.chatError }]);
    }
    setChatBusy(false);
  };

  // ── UI helpers ──────────────────────────────────────────────────────────────
  const Btn = ({ onClick, disabled, children, sm, ghost }) => (
    <button onClick={onClick} disabled={disabled} style={{
      background: ghost ? "none" : disabled ? "#9ab89a" : GREEN,
      color: ghost ? "#7a6e5a" : "white",
      border: ghost ? "1.5px solid #c8bfad" : "none",
      padding: sm ? "7px 14px" : "11px 22px",
      borderRadius: 30,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: sm ? 12 : 14,
      fontWeight: 500,
      cursor: disabled ? "not-allowed" : "pointer",
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
    }}>{children}</button>
  );

  const Card = ({ children, style = {} }) => (
    <div style={{ background: "white", borderRadius: 16, padding: 20, boxShadow: "0 2px 12px rgba(45,42,38,.06)", border: "1px solid #ede8e0", ...style }}>{children}</div>
  );

  const Spinner = () => (
    <span style={{ width: 13, height: 13, border: "2px solid rgba(255,255,255,.3)", borderTopColor: "white", borderRadius: "50%", animation: "spin .7s linear infinite", display: "inline-block" }} />
  );

  const SideCard = ({ icon, title, body, bg = "white", bd = "#ede8e0", tc = "#5a5248" }) => (
    <div style={{ background: bg, border: `1px solid ${bd}`, borderRadius: 16, padding: 18, marginBottom: 14 }}>
      <div style={{ fontSize: 22, marginBottom: 8 }}>{icon}</div>
      <h3 style={{ fontFamily: "'Georgia', serif", fontSize: 14, fontWeight: 600, color: "#2d2a26", marginBottom: 5 }}>{title}</h3>
      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: tc, lineHeight: 1.7 }}>{body}</p>
    </div>
  );

  const ids = ["analyze", "results", "chat", "rights"];

  return (
    <div dir={dir} style={{ minHeight: "100vh", background: CREAM, fontFamily: "'Georgia', serif", color: "#2d2a26" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes pulse { 0%,100%{opacity:.3}50%{opacity:1} }
        .dz { border: 2.5px dashed #c8bfad; border-radius: 14px; padding: 36px 20px; text-align: center; cursor: pointer; transition: all .2s; background: ${CREAM}; }
        .dz:hover, .dz.over { border-color: ${GREEN}; background: #f0f7ec; }
        .ci { flex: 1; border: 2px solid #ede8e0; border-radius: 30px; padding: 11px 18px; font-family: 'DM Sans',sans-serif; font-size: 14px; background: white; color: #2d2a26; outline: none; }
        .ci:focus { border-color: ${GREEN}; }
        .sb { background: ${GREEN}; color: white; border: none; width: 42px; height: 42px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .sb:disabled { opacity: .4; cursor: not-allowed; }
        .rr { border: 1px solid #ede8e0; border-radius: 12px; overflow: hidden; cursor: pointer; margin-bottom: 8px; transition: border-color .2s; }
        .rr:hover { border-color: ${GREEN}; }
        .lo { padding: 10px 16px; font-family: 'DM Sans',sans-serif; font-size: 13px; cursor: pointer; display: flex; justify-content: space-between; transition: background .15s; }
        .lo:hover { background: #f5f0e8; }
        .lo.sel { background: #f0f7ec; font-weight: 600; color: #3a5a2a; }
        .sq { text-align: left; padding: 9px 12px; background: white; border: 1px solid #ede8e0; border-radius: 9px; font-family: 'DM Sans',sans-serif; font-size: 12px; color: #5a5248; cursor: pointer; line-height: 1.4; width: 100%; margin-bottom: 7px; transition: border .15s; }
        .sq:hover { border-color: ${GREEN}; color: #3a4a32; }
        .nb { background: none; border: none; cursor: pointer; padding: 7px 13px; border-radius: 30px; font-family: 'DM Sans',sans-serif; font-size: 13px; font-weight: 500; white-space: nowrap; }
        textarea { resize: vertical; }
        textarea:focus { outline: none; }
        @media (max-width: 700px) {
          .main-grid { grid-template-columns: 1fr !important; }
          .results-grid { grid-template-columns: 1fr !important; }
          .results-grid > div:first-child { grid-column: 1 !important; }
          .chat-grid { grid-template-columns: 1fr !important; }
          .chat-starters { display: none !important; }
          nav { display: none !important; }
          .mobile-tabs { display: flex !important; }
        }
        .mobile-tabs { display: none; overflow-x: auto; gap: 8px; padding: 8px 20px; background: white; border-bottom: 1px solid #ede8e0; }
        .mobile-tab { background: none; border: 1.5px solid #ede8e0; border-radius: 20px; padding: 6px 14px; font-family: 'DM Sans',sans-serif; font-size: 13px; cursor: pointer; white-space: nowrap; color: #7a6e5a; }
        .mobile-tab.active { background: ${GREEN}; color: white; border-color: ${GREEN}; }
      `}</style>

      {/* HEADER */}
      <header style={{ background: "white", borderBottom: "1px solid #ede8e0", padding: "0 20px", position: "sticky", top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", alignItems: "center", justifyContent: "space-between", height: 60, gap: 12 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
            <div style={{ width: 34, height: 34, background: GREEN, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>🌿</div>
            <div>
              <div style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 16, lineHeight: 1 }}>{t.appName}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "#9a8e7e", marginTop: 2 }}>{t.appTagline}</div>
            </div>
          </div>

          <nav style={{ display: "flex", gap: 3, background: "#f5f0e8", borderRadius: 30, padding: 3 }}>
            {(t.tabs || EN.tabs).map((label, i) => (
              <button key={ids[i]} className="nb"
                style={{ background: activeTab === ids[i] ? GREEN : "none", color: activeTab === ids[i] ? "white" : "#7a6e5a" }}
                onClick={() => setTab(ids[i])}>{label}</button>
            ))}
          </nav>

          <div style={{ position: "relative", flexShrink: 0 }} ref={langMenu}>
            <Btn ghost sm onClick={() => setShowLang(!showLang)}>
              🌐 {LANGUAGES.find(l => l.code === lang)?.native} ▾
            </Btn>
            {showLang && (
              <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, background: "white", border: "1px solid #ede8e0", borderRadius: 12, boxShadow: "0 8px 24px rgba(45,42,38,.12)", zIndex: 100, minWidth: 190, overflow: "hidden" }}>
                {LANGUAGES.map(l => (
                  <div key={l.code} className={`lo ${lang === l.code ? "sel" : ""}`} onClick={() => switchLang(l.code)}>
                    <span>{l.native}</span><span style={{ fontSize: 11, color: "#9a8e7e" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile tab bar */}
      <div className="mobile-tabs">
        {(t.tabs || EN.tabs).map((label, i) => (
          <button key={ids[i]} className={`mobile-tab ${activeTab === ids[i] ? "active" : ""}`} onClick={() => setTab(ids[i])}>{label}</button>
        ))}
      </div>

      {translating && (
        <div style={{ background: GREEN, color: "white", textAlign: "center", padding: 8, fontFamily: "'DM Sans', sans-serif", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
          <Spinner /> {EN.translating}
        </div>
      )}

      <main style={{ maxWidth: 980, margin: "0 auto", padding: "28px 20px" }}>

        {/* ANALYZE */}
        {activeTab === "analyze" && (
          <div className="main-grid" style={{ display: "grid", gridTemplateColumns: "1fr 280px", gap: 20 }}>
            <div>
              <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 24, fontWeight: 700, marginBottom: 6 }}>{t.uploadTitle}</h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#7a6e5a", lineHeight: 1.6, marginBottom: 20 }}>{t.uploadSubtitle}</p>

              <Card>
                {!pdfFile ? (
                  <div className={`dz ${isDragging ? "over" : ""}`}
                    onDrop={(e) => { e.preventDefault(); setDrag(false); readPDF(e.dataTransfer.files[0]); }}
                    onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
                    onDragLeave={() => setDrag(false)}
                    onClick={() => fileIn.current?.click()}>
                    <input ref={fileIn} type="file" accept="application/pdf" style={{ display: "none" }} onChange={e => readPDF(e.target.files[0])} />
                    <div style={{ fontSize: 36, marginBottom: 10 }}>{isDragging ? "📂" : "📄"}</div>
                    <p style={{ fontFamily: "'Georgia', serif", fontSize: 15, fontWeight: 600, marginBottom: 4 }}>
                      {isDragging ? t.dropActive : t.uploadZone}
                    </p>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#9a8e7e" }}>{t.uploadHint}</p>
                  </div>
                ) : (
                  <div style={{ background: "#f0f7ec", border: "1.5px solid #c8dfc0", borderRadius: 12, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ fontSize: 30 }}>📄</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontFamily: "'Georgia', serif", fontSize: 14, fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{pdfFile.name}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: GREEN, marginTop: 2 }}>
                        ✅ {t.pdfReady}{pdfFile.pages !== "?" ? ` · ${pdfFile.pages} ${t.pdfPages}` : ""}
                      </div>
                    </div>
                    <Btn ghost sm onClick={() => { setPdfFile(null); setFileErr(""); }}>{t.changeFile}</Btn>
                  </div>
                )}
                {fileError && <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#c0392b", marginTop: 8 }}>{fileError}</p>}

                <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "18px 0" }}>
                  <div style={{ flex: 1, height: 1, background: "#ede8e0" }} />
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#9a8e7e" }}>{t.orDivider}</span>
                  <div style={{ flex: 1, height: 1, background: "#ede8e0" }} />
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <label style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: 13, color: "#5a5248" }}>{t.pasteLabel}</label>
                  <Btn ghost sm onClick={() => { setIepText(SAMPLE); setPdfFile(null); }}>{t.trySample}</Btn>
                </div>
                <textarea
                  value={iepText}
                  onChange={e => { setIepText(e.target.value); if (e.target.value) setPdfFile(null); }}
                  disabled={!!pdfFile}
                  placeholder={t.pasteLabel || ""}
                  style={{ width: "100%", minHeight: 160, border: "2px solid #ede8e0", borderRadius: 12, padding: 13, fontFamily: "'DM Sans', sans-serif", fontSize: 13, lineHeight: 1.6, color: "#2d2a26", background: pdfFile ? "#f5f0e8" : CREAM, opacity: pdfFile ? .6 : 1 }}
                />

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 12 }}>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#9a8e7e" }}>
                    {iepText.length > 0 ? `${iepText.length.toLocaleString()} ${t.chars}` : t.privateNote}
                  </span>
                  <div style={{ display: "flex", gap: 8 }}>
                    {(iepText || pdfFile) && <Btn ghost sm onClick={() => { setIepText(""); setPdfFile(null); }}>{t.clearBtn}</Btn>}
                    <Btn disabled={!hasContent || loading} onClick={analyzeIEP}>
                      {loading ? <><Spinner /> {t.analyzing}</> : t.analyzeBtn}
                    </Btn>
                  </div>
                </div>
              </Card>

              {loading && (
                <Card style={{ textAlign: "center", padding: 36, marginTop: 16 }}>
                  <div style={{ fontSize: 32, marginBottom: 10 }}>🔍</div>
                  <p style={{ fontFamily: "'Georgia', serif", fontSize: 16, fontWeight: 600, marginBottom: 4 }}>{t.analyzingTitle}</p>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#9a8e7e" }}>{t.analyzingSubtitle}</p>
                </Card>
              )}
            </div>

            <div>
              <SideCard icon="💡" title={t.tipTitle} body={t.tipBody} bg="#f0f7ec" bd="#c8dfc0" tc="#3a5a2a" />
              <SideCard icon="🔒" title={t.privacyTitle} body={t.privacyBody} />
              <SideCard icon="📋" title={t.rightsPrompt} body={t.rightsBody} bg="#fff8f0" bd="#f5d5a0" />
            </div>
          </div>
        )}

        {/* RESULTS */}
        {activeTab === "results" && (
          <div>
            {!analysis ? (
              <div style={{ textAlign: "center", padding: "50px 24px" }}>
                <div style={{ fontSize: 44, marginBottom: 14 }}>📋</div>
                <h2 style={{ fontFamily: "'Georgia', serif", fontSize: 20, marginBottom: 8 }}>{t.noAnalysis}</h2>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#7a6e5a", marginBottom: 20 }}>{t.noAnalysisBody}</p>
                <Btn onClick={() => setTab("analyze")}>{t.goToIEP}</Btn>
              </div>
            ) : analysis.error ? (
              <Card style={{ textAlign: "center", padding: 40, background: "#fff8f0" }}>
                <div style={{ fontSize: 32, marginBottom: 10 }}>⚠️</div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#7a4a2a", marginBottom: 16 }}>{analysis.error}</p>
                <Btn onClick={() => setTab("analyze")}>{t.tryAgain}</Btn>
              </Card>
            ) : (
              <>
                <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 24, fontWeight: 700, marginBottom: 4 }}>{t.analysisTitle}</h1>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#7a6e5a", marginBottom: 20 }}>{t.analysisSubtitle}</p>
                <div className="results-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
                  <Card style={{ background: "#f0f7ec", border: "1px solid #c8dfc0", gridColumn: "1/-1" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                      <span style={{ fontSize: 20 }}>📄</span>
                      <h2 style={{ fontFamily: "'Georgia', serif", fontSize: 16, fontWeight: 600 }}>{t.committing}</h2>
                    </div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "#3a4a32", lineHeight: 1.7 }}>{analysis.summary}</p>
                  </Card>
                  <Card>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <span style={{ fontSize: 20 }}>🚩</span>
                      <h2 style={{ fontFamily: "'Georgia', serif", fontSize: 16, fontWeight: 600 }}>{t.flags}</h2>
                    </div>
                    {analysis.flags?.length > 0 ? analysis.flags.map((f, i) => (
                      <div key={i} style={{ background: "#fff8f0", border: "1px solid #f5d5a0", borderRadius: 12, padding: 13, marginBottom: 8 }}>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 12, color: "#9a5a0a", marginBottom: 3 }}>⚠️ {f.issue}</div>
                        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#5a5248", lineHeight: 1.6 }}>{f.detail}</div>
                      </div>
                    )) : (
                      <div style={{ background: "#f0f7ec", borderRadius: 10, padding: 14, fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#3a5a2a" }}>✅ {t.noFlags}</div>
                    )}
                  </Card>
                  <Card>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <span style={{ fontSize: 20 }}>📖</span>
                      <h2 style={{ fontFamily: "'Georgia', serif", fontSize: 16, fontWeight: 600 }}>{t.glossary}</h2>
                    </div>
                    {analysis.glossary?.map((g, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: 10 }}>
                        <span style={{ background: "#e8f0e3", color: "#3a5a2a", padding: "2px 9px", borderRadius: 20, fontSize: 11, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, flexShrink: 0 }}>{g.term}</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#5a5248", lineHeight: 1.6 }}>{g.plain}</span>
                      </div>
                    ))}
                  </Card>
                </div>
                <Card>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
                    <span style={{ fontSize: 20 }}>❓</span>
                    <div>
                      <h2 style={{ fontFamily: "'Georgia', serif", fontSize: 16, fontWeight: 600 }}>{t.questionsTitle}</h2>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#9a8e7e", marginTop: 2 }}>{t.questionsSubtitle}</p>
                    </div>
                  </div>
                  <div className="results-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                    {analysis.questions?.map((q, i) => (
                      <div key={i} style={{ display: "flex", gap: 10, padding: 13, background: CREAM, borderRadius: 10, border: "1px solid #ede8e0" }}>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 13, color: GREEN, flexShrink: 0 }}>{i + 1}.</span>
                        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#2d2a26", lineHeight: 1.6 }}>{q}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #ede8e0", display: "flex", justifyContent: "flex-end" }}>
                    <Btn onClick={() => setTab("chat")}>{t.askFollowUp} →</Btn>
                  </div>
                </Card>
              </>
            )}
          </div>
        )}

        {/* CHAT */}
        {activeTab === "chat" && (
          <div className="chat-grid" style={{ display: "grid", gridTemplateColumns: "1fr 250px", gap: 20 }}>
            <div>
              <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 24, fontWeight: 700, marginBottom: 4 }}>{t.chatTitle}</h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#7a6e5a", marginBottom: 18 }}>{hasContent ? t.chatWith : t.chatWithout}</p>
              <Card style={{ display: "flex", flexDirection: "column", height: 480 }}>
                <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, paddingBottom: 4 }}>
                  {chatMsgs.length === 0 ? (
                    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                      <div style={{ fontSize: 32, marginBottom: 10 }}>💬</div>
                      <p style={{ fontFamily: "'Georgia', serif", fontSize: 15, color: "#5a5248", marginBottom: 4 }}>{t.howHelp}</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#9a8e7e" }}>{t.tryExample}</p>
                    </div>
                  ) : chatMsgs.map((m, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                      <div style={{
                        maxWidth: "85%", padding: "11px 15px", fontFamily: "'DM Sans', sans-serif", fontSize: 14, lineHeight: 1.6, whiteSpace: "pre-wrap",
                        background: m.role === "user" ? GREEN : "white",
                        color: m.role === "user" ? "white" : "#2d2a26",
                        border: m.role === "user" ? "none" : "1px solid #ede8e0",
                        borderRadius: m.role === "user" ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                      }}>{m.content}</div>
                    </div>
                  ))}
                  {chatBusy && (
                    <div style={{ display: "flex" }}>
                      <div style={{ background: "white", border: "1px solid #ede8e0", borderRadius: "16px 16px 16px 4px", padding: "12px 16px", display: "flex", gap: 5 }}>
                        {[0, .2, .4].map((d, i) => (
                          <span key={i} style={{ animation: "pulse 1.5s ease-in-out infinite", animationDelay: `${d}s`, fontSize: 18 }}>●</span>
                        ))}
                      </div>
                    </div>
                  )}
                  <div ref={chatEnd} />
                </div>
                <div style={{ borderTop: "1px solid #ede8e0", paddingTop: 14, display: "flex", gap: 8, alignItems: "center" }}>
                  <input className="ci" value={chatInput} onChange={e => setChatIn(e.target.value)}
                    onKeyDown={e => e.key === "Enter" && sendChat()} placeholder={t.chatPlaceholder || ""} />
                  <button className="sb" onClick={sendChat} disabled={!chatInput.trim() || chatBusy}>
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                  </button>
                </div>
              </Card>
            </div>
            <div className="chat-starters">
              <h3 style={{ fontFamily: "'Georgia', serif", fontSize: 14, fontWeight: 600, marginBottom: 12 }}>{t.tryAsking}</h3>
              {(t.starters || EN.starters).map((q, i) => (
                <button key={i} className="sq" onClick={() => setChatIn(q)}>{q}</button>
              ))}
            </div>
          </div>
        )}

        {/* RIGHTS */}
        {activeTab === "rights" && (
          <div className="main-grid" style={{ display: "grid", gridTemplateColumns: "1fr 260px", gap: 20 }}>
            <div>
              <h1 style={{ fontFamily: "'Georgia', serif", fontSize: 24, fontWeight: 700, marginBottom: 6 }}>{t.rightsTitle}</h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: "#7a6e5a", lineHeight: 1.6, marginBottom: 20 }}>{t.rightsSubtitle}</p>
              {RIGHTS.map((r, i) => (
                <div key={i} className="rr" onClick={() => setOpenRight(openRight === i ? null : i)}>
                  <div style={{ padding: "13px 16px", display: "flex", justifyContent: "space-between", alignItems: "center", background: "white" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontWeight: 700, fontSize: 12, color: GREEN, width: 22 }}>#{i + 1}</span>
                      <span style={{ fontFamily: "'Georgia', serif", fontSize: 14, fontWeight: 600 }}>{r.title}</span>
                    </div>
                    <span style={{ color: "#9a8e7e", fontSize: 9, transform: openRight === i ? "rotate(180deg)" : "none", transition: "transform .2s" }}>▼</span>
                  </div>
                  {openRight === i && (
                    <div style={{ padding: "12px 16px 14px", background: "#f8fdf6", borderTop: "1px solid #ede8e0", fontFamily: "'DM Sans', sans-serif", fontSize: 13, lineHeight: 1.6, color: "#5a5248" }}>{r.body}</div>
                  )}
                </div>
              ))}
            </div>
            <div>
              <SideCard icon="⚖️" title={t.lawTitle} body={t.lawBody} bg="#f0f7ec" bd="#c8dfc0" tc="#3a5a2a" />
              <SideCard icon="🙋" title={t.bringTitle} body={t.bringBody} bg="#fff8f0" bd="#f5d5a0" />
              <div style={{ background: "white", borderRadius: 16, padding: 18, border: "1px solid #ede8e0" }}>
                <h3 style={{ fontFamily: "'Georgia', serif", fontSize: 14, fontWeight: 600, marginBottom: 10 }}>{t.phrasesTitle}</h3>
                {(t.phrases || EN.phrases).map((p, i) => (
                  <div key={i} style={{ padding: "7px 11px", background: CREAM, borderRadius: 7, fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#3a4a32", fontStyle: "italic", marginBottom: 5, border: "1px solid #ede8e0" }}>"{p}"</div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer style={{ borderTop: "1px solid #ede8e0", padding: "18px 20px", marginTop: 24 }}>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: "#9a8e7e", lineHeight: 1.6, maxWidth: 720, margin: "0 auto", textAlign: "center" }}>🌿 {t.disclaimer}</p>
      </footer>
    </div>
  );
}
