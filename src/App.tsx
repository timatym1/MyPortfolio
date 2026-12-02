import { useMemo, useState } from "react";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Check,
  Copy, Database, Github, Layers3, Menu, MessageCircle, Play,
  Radio, Sparkles, Terminal, X, Zap
} from "lucide-react";

type Project = {
  id: string; index: string; name: string; type: string; year: string;
  intro: string; challenge: string; solution: string; outcome: string;
  stack: string[]; href: string; mark: string;
};

const projects: Project[] = [
  {
    id: "qamqor", index: "01", name: "Qamqor AI", type: "AI PRODUCT / CIVIC TECH", year: "2025",
    intro: "Making local problems visible, understandable, and easier to act on.",
    challenge: "Reports about campus issues can become scattered, repetitive, and difficult to prioritise. The challenge was to turn separate signals into a shared, useful picture.",
    solution: "A map-led reporting experience with public submissions, supporting reports, moderation, and AI-assisted categorisation and duplicate discovery.",
    outcome: "An end-to-end product exploration connecting a React interface, API, database, mapping, and model-assisted workflows.",
    stack: ["React", "TypeScript", "Express", "SQLite", "Google GenAI", "Leaflet"],
    href: "https://github.com/timatym1/Qamqor-ai", mark: "Q"
  },
  {
    id: "hr", index: "02", name: "HR Specialist Bot", type: "AUTOMATION / TELEGRAM", year: "2025",
    intro: "A recruitment workflow that lives where conversations already happen.",
    challenge: "Candidate intake, vacancy publishing, matching, and interview coordination can involve too many disconnected manual steps.",
    solution: "A Telegram bot that guides candidate onboarding, supports vacancy management, connects candidate profiles to roles, and helps coordinate interviews.",
    outcome: "A modular Python workflow with persistent state, relational storage, scheduled tasks, and admin-facing operations.",
    stack: ["Python", "aiogram", "PostgreSQL", "SQLAlchemy", "Redis", "Docker"],
    href: "https://github.com/timatym1/hr-specialist-bot", mark: "H"
  },
  {
    id: "data", index: "03", name: "Data Analysis Project", type: "DATA / EXPLORATION", year: "2024",
    intro: "Turning inconsistent raw records into a dataset that can answer better questions.",
    challenge: "Real-world datasets rarely arrive ready for analysis. Missing values, inconsistent formats, and unusual observations can hide the signal.",
    solution: "A Python workflow covering collection, cleaning, type conversion, feature engineering, exploratory analysis, and visualisation.",
    outcome: "A repeatable analysis process that makes data quality decisions visible before drawing conclusions.",
    stack: ["Python", "Pandas", "NumPy", "BeautifulSoup", "Matplotlib", "Seaborn"],
    href: "https://github.com/timatym1/Data-Analysis-MyAnimeList-", mark: "D"
  }
];

const examples = [
  "A student reports that the library Wi-Fi has been unstable for two days.",
  "We need to shortlist candidates for a junior Python role.",
  "Clean this dataset and explain which values need attention."
];

function analyseRequest(value: string) {
  const text = value.toLowerCase();
  const data = /data|dataset|csv|missing|values|clean|analysis|analyse|анализ|дерек/.test(text);
  const hiring = /candidate|candidates|hire|hiring|recruit|vacancy|resume|cv|interview|кандидат|вакансия/.test(text);
  const civic = /campus|library|wifi|wi-fi|issue|report|problem|broken|student|университет|кітапхана|мәселе/.test(text);
  const route = data ? "DATA ANALYSIS" : hiring ? "WORKFLOW AUTOMATION" : civic ? "CIVIC SUPPORT" : "GENERAL ASSISTANT";
  const intent = data ? "Prepare and inspect a dataset" : hiring ? "Coordinate a recruitment task" : civic ? "Understand and route a local issue" : "Clarify the request before taking action";
  const steps = data
    ? ["Inspect schema and data types", "Flag missing or inconsistent values", "Prepare a reproducible analysis"]
    : hiring
    ? ["Extract role and candidate requirements", "Check required profile information", "Route to the matching workflow"]
    : civic
    ? ["Identify issue category and location", "Check for similar reports", "Send to the relevant review queue"]
    : ["Identify the user's goal", "Ask for missing context", "Choose the safest next action"];
  return { route, intent, steps };
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [prompt, setPrompt] = useState(examples[0]);
  const [submittedPrompt, setSubmittedPrompt] = useState(examples[0]);
  const [ran, setRan] = useState(true);
  const [cleaning, setCleaning] = useState([true, true, false]);
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState("ALL");

  const analysis = useMemo(() => analyseRequest(submittedPrompt), [submittedPrompt]);
  const visibleProjects = projects.filter(p => filter === "ALL" || p.type.includes(filter));
  const cleanedCount = cleaning.filter(Boolean).length;
  const email = "temirulanx@gmail.com";

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); setCopied(true); window.setTimeout(() => setCopied(false), 1600); }
    catch { window.location.href = "mailto:" + email; }
  };

  return (
    <div className="portfolio">
      <div className="noise" aria-hidden="true" />
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Temirulan home">T<span>/</span></a>
        <div className="topbar-mid"><span className="status-dot" /> AVAILABLE FOR INTERESTING BUILDS</div>
        <button className="menu-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle menu">{mobileOpen ? <X /> : <Menu />}</button>
        <nav className={mobileOpen ? "nav-links open" : "nav-links"}>
          <a href="#work" onClick={() => setMobileOpen(false)}>WORK <span>01</span></a>
          <a href="#playground" onClick={() => setMobileOpen(false)}>PLAYGROUND <span>02</span></a>
          <a href="#about" onClick={() => setMobileOpen(false)}>ABOUT <span>03</span></a>
          <a className="nav-contact" href="#contact" onClick={() => setMobileOpen(false)}>LET'S TALK <ArrowUpRight size={14}/></a>
        </nav>
      </header>

      <main id="home">
        <section className="hero page-pad">
          <div className="hero-topline"><span>INDEPENDENT DEVELOPER / KAZAKHSTAN</span><span>PORTFOLIO — 2026</span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-mark">✳</span> BUILDING AT THE EDGE OF AI & SOFTWARE</div>
              <h1>Ideas into<br/><span className="hero-outline">intelligent</span><br/>things<span className="hero-dot">.</span></h1>
              <div className="hero-bottom">
                <p>I'm <strong>Temirulan</strong> — an aspiring AI engineer exploring how intelligent systems, thoughtful software, and useful data can solve real problems.</p>
                <a className="circle-cta" href="#work" aria-label="Explore work"><ArrowDownRight size={24}/></a>
              </div>
            </div>
            <div className="hero-visual" aria-label="Abstract system architecture illustration">
              <div className="visual-head"><span>FIG. 001 / SYSTEM MAP</span><span>43° 14' N · 76° 56' E</span></div>
              <div className="visual-canvas">
                <div className="visual-grid" />
                <div className="visual-orbit orbit-a" /><div className="visual-orbit orbit-b" /><div className="visual-orbit orbit-c" />
                <div className="visual-core"><span>AI</span><i /></div>
                <div className="visual-node n1"><span>INPUT</span></div><div className="visual-node n2"><span>MODEL</span></div><div className="visual-node n3"><span>OUTPUT</span></div>
                <svg className="visual-lines" viewBox="0 0 500 500" aria-hidden="true"><path d="M90 145 L250 250 L410 150 M250 250 L390 380 M250 250 L95 380" /></svg>
                <span className="visual-coord coord-a">01 / CONTEXT</span><span className="visual-coord coord-b">02 / REASONING</span><span className="visual-coord coord-c">03 / ACTION</span>
              </div>
              <div className="visual-foot"><span>FROM SIGNAL TO SYSTEM</span><span className="visual-live"><i/> LOCAL / ONLINE</span></div>
            </div>
          </div>
          <div className="hero-footer"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>AI ENGINEERING · PRODUCT THINKING · DATA</span></div>
        </section>

        <div className="marquee"><div className="marquee-track"><span>THINK DEEPLY</span><b>✳</b><span>BUILD USEFULLY</span><b>✳</b><span>LEARN CONSTANTLY</span><b>✳</b><span>THINK DEEPLY</span><b>✳</b><span>BUILD USEFULLY</span><b>✳</b><span>LEARN CONSTANTLY</span><b>✳</b></div></div>

        <section className="work page-pad" id="work">
          <div className="section-top"><span>01 — SELECTED WORK</span><span>THINGS MADE / LESSONS LEARNED</span></div>
          <div className="section-heading"><h2>Selected<br/><em>experiments.</em></h2><p>Not just what I built — but the problem behind it, the decisions inside it, and what I learned along the way.</p></div>
          <div className="work-toolbar">
            <div className="filter-tabs" aria-label="Filter projects">
              {["ALL", "AI PRODUCT", "AUTOMATION", "DATA"].map(f => <button key={f} className={filter === f ? "active" : ""} onClick={() => setFilter(f)}>{f}</button>)}
            </div>
            <span>03 PROJECTS / 03 DOMAINS</span>
          </div>
          <div className="project-grid">
            {visibleProjects.map(p => (
              <article className={"project-card project-" + p.id} key={p.id}>
                <div className="project-card-top"><span>{p.index} / {p.type}</span><span>{p.year}</span></div>
                <div className={"project-art art-" + p.id}>
                  {p.id === "qamqor" ? <><div className="art-map-lines"/><div className="map-pin pin-one"/><div className="map-pin pin-two"/><div className="map-pin pin-three"/><div className="art-label">CAMPUS / SIGNAL MAP</div><div className="art-stats"><b>01</b><span>REPORT<br/>FLOW</span></div></> :
                  p.id === "hr" ? <><div className="art-halo halo-one"/><div className="art-halo halo-two"/><div className="art-hub"><Layers3 size={31}/></div><div className="art-pill pill-a">CANDIDATE</div><div className="art-pill pill-b">ROLE</div><div className="art-pill pill-c">MATCH</div><div className="art-label">WORKFLOW / CONNECTED</div></> :
                  <><div className="data-graph">{[30,58,42,78,49,88,61,95,70,48,83,56,100,67,42,76,53,89].map((n,i)=><i key={i} style={{height:n+"%"}} />)}</div><div className="art-label">DATASET / TRANSFORMED</div><div className="art-stats"><b>↗</b><span>RAW →<br/>INSIGHT</span></div></>}
                </div>
                <div className="project-card-body"><div className="project-name-row"><h3>{p.name}</h3><span className="project-mark">{p.mark}</span></div><p>{p.intro}</p><div className="project-stack">{p.stack.slice(0,4).map(s=><span key={s}>{s}</span>)}</div><button className="case-button" onClick={() => setActiveProject(p)}>EXPLORE PROJECT <ArrowUpRight size={16}/></button></div>
              </article>
            ))}
          </div>
          <div className="work-bottom"><span>MORE BUILDS IN PROGRESS</span><a href="https://github.com/timatym1" target="_blank" rel="noreferrer">VIEW GITHUB <ArrowUpRight size={14}/></a></div>
        </section>

        <section className="playground page-pad" id="playground">
          <div className="section-top"><span>02 — INTERACTIVE PLAYGROUND</span><span>LOCAL DEMO / NO API REQUIRED</span></div>
          <div className="playground-heading"><div><div className="eyebrow"><Sparkles size={14}/> SYSTEMS, MADE VISIBLE</div><h2>Give it a signal.<br/><em>See the system think.</em></h2></div><p>A tiny routing prototype inspired by the kinds of workflows I like building. Change the input and watch the request move through a simple decision pipeline.</p></div>
          <div className="playground-shell">
            <div className="playground-bar"><span><Terminal size={14}/> SIGNAL ROUTER / v0.1</span><span className="window-dots"><i/><i/><i/></span><span>DEMO ENVIRONMENT</span></div>
            <div className="playground-content">
              <div className="play-input">
                <label htmlFor="signal-input">01 / INCOMING REQUEST</label>
                <textarea id="signal-input" value={prompt} onChange={e => {setPrompt(e.target.value);setRan(false);}} maxLength={240} placeholder="Describe a request or a problem..." />
                <div className="prompt-examples"><span>TRY AN EXAMPLE</span>{examples.map((e,i)=><button key={i} onClick={()=>{setPrompt(e);setSubmittedPrompt(e);setRan(true);}}>0{i+1}</button>)}</div>
                <button className="run-button" onClick={()=>{setSubmittedPrompt(prompt);setRan(true);}}><Play size={14} fill="currentColor"/> RUN ROUTER <ArrowUpRight size={15}/></button>
                <span className="demo-note">Illustrative rule-based demo — not a live AI model.</span>
              </div>
              <div className="pipeline">
                <div className="pipeline-head"><span>02 / PROCESSING PIPELINE</span><span className="pipeline-status"><i/> {ran ? "COMPLETE" : "INPUT CHANGED"}</span></div>
                <div className="pipeline-steps">
                  {["RECEIVE", "CLASSIFY", "ROUTE"].map((s,i)=><div className="pipeline-step" key={s}><span className="step-num">0{i+1}</span><div><b>{s}</b><small>{i===0?"Text received":i===1?"Intent signals detected":"Workflow selected"}</small></div><Check size={14}/></div>)}
                </div>
                <div className="route-result"><span>SELECTED ROUTE</span><strong>{analysis.route}</strong><p>{analysis.intent}</p></div>
                <div className="next-steps"><span>PROPOSED NEXT STEPS</span>{analysis.steps.map((s,i)=><div key={s}><b>0{i+1}</b>{s}</div>)}</div>
              </div>
            </div>
            <div className="playground-foot"><span><i/> RUNS ENTIRELY IN YOUR BROWSER</span><span>INPUT IS NOT SENT TO A SERVER</span></div>
          </div>
        </section>

        <section className="data-lab page-pad">
          <div className="section-top"><span>03 — DATA LAB</span><span>INTERACTIVE DATA CLEANING</span></div>
          <div className="data-lab-grid">
            <div className="data-lab-copy"><div className="eyebrow"><Database size={14}/> SMALL DATA, CLEAR DECISIONS</div><h2>Clean the noise.<br/><em>Keep the signal.</em></h2><p>Data work is more than making charts. Explore how common cleaning steps change a small illustrative dataset before analysis.</p><div className="clean-controls">
              {[["Missing values","Fill empty fields"],["Normalise formats","Standardise categories"],["Flag outliers","Mark unusual values"]].map(([name,desc],i)=><label className="clean-toggle" key={name}><span><b>{name}</b><small>{desc}</small></span><input type="checkbox" checked={cleaning[i]} onChange={e=>setCleaning(old=>old.map((v,j)=>i===j?e.target.checked:v))}/><i/></label>)}
            </div></div>
            <div className="data-console">
              <div className="console-top"><span><Terminal size={14}/> SAMPLE.CSV</span><span>PREVIEW / 05 ROWS</span></div>
              <div className="data-table-wrap"><table><thead><tr><th>ID</th><th>CATEGORY</th><th>SCORE</th><th>STATUS</th></tr></thead><tbody>
                <tr><td>001</td><td>Support</td><td>84</td><td><span className="cell-ok">VALID</span></td></tr>
                <tr><td>002</td><td>{cleaning[1]?"Research":"research "}</td><td>76</td><td><span className="cell-ok">VALID</span></td></tr>
                <tr><td>003</td><td>Support</td><td>{cleaning[0]?"— → 68":"—"}</td><td><span className={cleaning[0]?"cell-fixed":"cell-warn"}>{cleaning[0]?"FILLED":"MISSING"}</span></td></tr>
                <tr><td>004</td><td>Analysis</td><td className={cleaning[2]?"cell-alert":""}>{cleaning[2]?"142 ⚑":"142"}</td><td><span className={cleaning[2]?"cell-warn":"cell-ok"}>{cleaning[2]?"FLAGGED":"VALID"}</span></td></tr>
                <tr><td>005</td><td>Research</td><td>91</td><td><span className="cell-ok">VALID</span></td></tr>
              </tbody></table></div>
              <div className="console-metrics"><div><span>ACTIVE STEPS</span><b>{cleanedCount}<small> / 3</small></b></div><div><span>ROWS REVIEWED</span><b>05</b></div><div><span>DATA QUALITY</span><b>{cleanedCount===3?"IMPROVED":cleanedCount===0?"RAW":"IN REVIEW"}</b></div></div>
              <p className="console-caption">Illustrative sample only. Values and transformations are shown to explain the workflow, not to report project results.</p>
            </div>
          </div>
        </section>

        <section className="about page-pad" id="about">
          <div className="section-top"><span>04 — THE PERSON BEHIND THE BUILDS</span><span>ABOUT / 2026</span></div>
          <div className="about-grid"><h2>Curiosity is<br/>the <em>engine.</em></h2><div className="about-text"><p className="about-lead">I’m interested in the space between a difficult problem and a useful solution.</p><p>My work so far has moved through AI-assisted applications, workflow automation, and exploratory data analysis. I enjoy understanding how a system behaves, where it can fail, and how to make it clearer for the person using it.</p><p>I’m still learning, still experimenting, and building a stronger foundation in AI engineering one project at a time.</p><div className="principles"><span><Zap size={15}/> BUILD WITH INTENT</span><span><Radio size={15}/> STAY CURIOUS</span><span><Layers3 size={15}/> THINK IN SYSTEMS</span></div></div></div>
        </section>

        <section className="contact page-pad" id="contact">
          <div className="contact-top"><span>05 — OPEN CHANNEL</span><span>GOOD IDEAS START WITH A MESSAGE</span></div>
          <div className="contact-main"><div><div className="eyebrow"><span className="eyebrow-mark">✳</span> HAVE SOMETHING INTERESTING?</div><h2>Let's build<br/><em>what's next.</em></h2></div><div className="contact-side"><p>Open to thoughtful conversations, collaborative experiments, and opportunities to learn by building.</p><button className="email-button" onClick={copyEmail}><span>{copied ? "COPIED TO CLIPBOARD" : email}</span>{copied ? <Check size={18}/> : <Copy size={18}/>}</button><div className="social-links"><a href="https://github.com/timatym1" target="_blank" rel="noreferrer"><Github size={16}/> GITHUB <ArrowUpRight size={13}/></a><a href="https://t.me/timatym1" target="_blank" rel="noreferrer"><MessageCircle size={16}/> TELEGRAM <ArrowUpRight size={13}/></a><a href={"mailto:"+email}><ArrowUpRight size={16}/> EMAIL</a></div></div></div>
          <footer className="footer"><a className="brand" href="#home">T<span>/</span></a><span>DESIGNED TO THINK / BUILT TO LEARN</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 TEMIRULAN</span></footer>
        </section>
      </main>

      {activeProject && <div className="modal-overlay" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActiveProject(null);}}><section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-name"><div className="modal-head"><span>PROJECT FILE / {activeProject.index}</span><button onClick={()=>setActiveProject(null)} aria-label="Close project"><X size={20}/></button></div><div className="modal-body"><span className="eyebrow">{activeProject.type} / {activeProject.year}</span><h2 id="modal-name">{activeProject.name}</h2><p className="modal-intro">{activeProject.intro}</p><div className="modal-section"><span>THE CHALLENGE</span><p>{activeProject.challenge}</p></div><div className="modal-section"><span>THE APPROACH</span><p>{activeProject.solution}</p></div><div className="modal-section"><span>WHAT IT EXPLORES</span><p>{activeProject.outcome}</p></div><div className="modal-tags">{activeProject.stack.map(s=><span key={s}>{s}</span>)}</div><a className="modal-github" href={activeProject.href} target="_blank" rel="noreferrer">OPEN SOURCE REPOSITORY <ArrowUpRight size={16}/></a></div></section></div>}
    </div>
  );
}

export default App;
