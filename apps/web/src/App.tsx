import { useMemo, useState } from "react";
import {
  Activity, ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, BookOpen,
  Check, ChevronDown, ChevronRight, CirclePlay, Dumbbell, Menu, Search,
  ShieldCheck, Sparkles, Target, X, Zap
} from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1800&q=88",
  strength: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?auto=format&fit=crop&w=900&q=85",
  legs: "https://images.unsplash.com/photo-1579758629938-03607ccdbaba?auto=format&fit=crop&w=900&q=85",
  back: "https://images.unsplash.com/photo-1598971639058-fab3c3109a00?auto=format&fit=crop&w=900&q=85",
  chest: "https://images.unsplash.com/photo-1534368270820-9de3d8053204?auto=format&fit=crop&w=900&q=85",
  anatomy: "https://images.unsplash.com/photo-1611672585731-fa10603fb9e0?auto=format&fit=crop&w=1200&q=85",
};

const exercises = [
  { name: "Barbell bench press", group: "Chest", level: "Intermediate", image: photos.chest, detail: "Horizontal push · Compound" },
  { name: "Lat pulldown", group: "Back", level: "Beginner", image: photos.back, detail: "Vertical pull · Compound" },
  { name: "Goblet squat", group: "Legs", level: "Beginner", image: photos.legs, detail: "Squat · Compound" },
  { name: "Dumbbell shoulder press", group: "Shoulders", level: "Intermediate", image: photos.strength, detail: "Vertical push · Compound" },
  { name: "Romanian deadlift", group: "Legs", level: "Intermediate", image: photos.legs, detail: "Hip hinge · Compound" },
  { name: "Cable row", group: "Back", level: "Beginner", image: photos.back, detail: "Horizontal pull · Compound" },
];

const plans = [
  { title: "Upper body", meta: "CHEST · BACK · SHOULDERS", time: "45–55 MIN", image: photos.strength, tag: "STRENGTH" },
  { title: "Lower body", meta: "QUADS · GLUTES · HAMSTRINGS", time: "40–50 MIN", image: photos.legs, tag: "FOUNDATION" },
  { title: "Full body", meta: "TOTAL BODY · CORE", time: "30–40 MIN", image: photos.back, tag: "EFFICIENT" },
];

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMuscle, setActiveMuscle] = useState("Chest");
  const [toast, setToast] = useState("");
  const filters = ["All", "Chest", "Back", "Legs", "Shoulders"];
  const filtered = useMemo(() => exercises.filter((item) =>
    (activeFilter === "All" || item.group === activeFilter) &&
    (item.name.toLowerCase().includes(query.toLowerCase()) || item.group.toLowerCase().includes(query.toLowerCase()))
  ), [activeFilter, query]);

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  };

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMobileOpen(false);
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="Muscle Map home">
          <span className="brand-mark"><Activity size={19} strokeWidth={2.6} /></span>
          <span className="brand-word">MUSCLE<span>MAP</span></span>
        </a>
        <nav className={mobileOpen ? "nav nav-open" : "nav"}>
          <button onClick={() => goTo("anatomy")}>Anatomy</button>
          <button onClick={() => goTo("training")}>Training</button>
          <button onClick={() => goTo("library")}>Exercise library</button>
          <button onClick={() => goTo("method")}>Our method</button>
        </nav>
        <div className="top-actions">
          <button className="login-link" onClick={() => notify("Personal workspace is coming soon.")}>Log in</button>
          <button className="header-cta" onClick={() => goTo("training")}>Explore platform <ArrowUpRight size={15} /></button>
        </div>
        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Toggle navigation">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line" /> ANATOMY MEETS TRAINING</div>
            <h1>Know your body.<br /><em>Own your</em> progress.</h1>
            <p className="hero-copy">A smarter way to understand your muscles, build better training plans and see the science behind every rep.</p>
            <div className="hero-buttons">
              <button className="button-primary" onClick={() => goTo("anatomy")}>Explore anatomy <ArrowRight size={17} /></button>
              <button className="button-ghost" onClick={() => goTo("library")}><CirclePlay size={18} /> Browse exercises</button>
            </div>
            <div className="hero-proof">
              <div className="proof-item"><strong>234</strong><span>EXERCISES INDEXED</span></div>
              <div className="proof-divider" />
              <div className="proof-item"><strong>49</strong><span>ANATOMY STRUCTURES</span></div>
              <div className="proof-divider" />
              <div className="proof-item"><strong>01</strong><span>CONNECTED SYSTEM</span></div>
            </div>
          </div>
          <div className="hero-side-note"><span>01 / 04</span><span className="side-note-line" /> BUILT AROUND YOU</div>
          <div className="hero-scroll" onClick={() => goTo("anatomy")}>SCROLL TO EXPLORE <ArrowDownRight size={15} /></div>
        </section>

        <section className="intro-section section-wrap" id="anatomy">
          <div className="section-kicker">01 — THE HUMAN BODY</div>
          <div className="intro-grid">
            <div>
              <h2>Training starts with<br /><em>understanding.</em></h2>
            </div>
            <div className="intro-copy">
              <p>Your body is a system. Every movement is a conversation between muscles, joints and the nervous system. MUSCLE MAP helps you see how it all connects.</p>
              <button className="text-link" onClick={() => notify("Interactive 3D anatomy is in the next development milestone.")}>Discover the anatomy system <ArrowUpRight size={16} /></button>
            </div>
          </div>
          <div className="anatomy-feature">
            <div className="anatomy-photo">
              <img src={photos.anatomy} alt="Athlete studying muscular anatomy and movement" />
              <div className="image-label"><span className="pulse-dot" /> ANATOMY / EXPLORER</div>
              <div className="anatomy-overlay">
                <span className="anatomy-crosshair">+</span>
                <span className="anatomy-tag tag-one">PECTORALIS MAJOR <b>01</b></span>
                <span className="anatomy-tag tag-two">DELTOID <b>02</b></span>
                <span className="anatomy-tag tag-three">RECTUS ABDOMINIS <b>03</b></span>
              </div>
            </div>
            <div className="anatomy-panel">
              <div className="panel-top"><span>BODY SYSTEM / 001</span><span className="live-dot">● EXPLORER</span></div>
              <div className="anatomy-panel-content">
                <div className="mini-overline">SELECT A REGION</div>
                <h3>{activeMuscle}<br /><em>muscle group</em></h3>
                <p>{activeMuscle === "Chest" ? "Pushing strength, shoulder control and upper-body movement begin with the muscles of the chest." : activeMuscle === "Back" ? "The back supports posture, pulling strength and control of the shoulder complex." : activeMuscle === "Legs" ? "The lower body creates force, absorbs load and drives almost every athletic movement." : "The shoulder complex connects the arm to the trunk and contributes to a huge range of motion."}</p>
                <div className="muscle-select">
                  {["Chest", "Back", "Shoulders", "Legs"].map((muscle) => (
                    <button key={muscle} className={activeMuscle === muscle ? "muscle-chip selected" : "muscle-chip"} onClick={() => setActiveMuscle(muscle)}>
                      {muscle}<ChevronRight size={14} />
                    </button>
                  ))}
                </div>
                <div className="panel-foot"><span>ANATOMY DATASET</span><span>PREVIEW 01.0</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="training-section" id="training">
          <div className="section-wrap">
            <div className="section-kicker">02 — TRAIN WITH INTENTION</div>
            <div className="section-heading-row">
              <div><h2>Build strength.<br /><em>Build a system.</em></h2></div>
              <p>Thoughtful training plans that connect exercises, muscle groups and measurable progress. Start with a structure, then make it yours.</p>
            </div>
            <div className="plan-grid">
              {plans.map((plan, index) => (
                <article className="plan-card" key={plan.title}>
                  <div className="plan-image"><img src={plan.image} alt={plan.title + " training"} /><span className="plan-index">0{index + 1}</span><span className="plan-tag">{plan.tag}</span></div>
                  <div className="plan-info"><div><h3>{plan.title}</h3><p>{plan.meta}</p></div><span className="plan-time">{plan.time}</span></div>
                  <button className="plan-link" onClick={() => notify(plan.title + " plan preview is coming soon.")}>Explore plan <ArrowUpRight size={16} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="library-section section-wrap" id="library">
          <div className="section-kicker">03 — THE EXERCISE INDEX</div>
          <div className="section-heading-row library-heading">
            <div><h2>Every movement<br /><em>has a purpose.</em></h2></div>
            <p>Explore the growing exercise catalogue. Search by movement or muscle group and start connecting the dots.</p>
          </div>
          <div className="library-toolbar">
            <div className="filter-row">
              {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
            </div>
            <label className="search-box"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search exercises..." /><kbd>⌘ K</kbd></label>
          </div>
          <div className="exercise-grid">
            {filtered.map((exercise, index) => (
              <article className="exercise-card" key={exercise.name}>
                <div className="exercise-image"><img src={exercise.image} alt={exercise.name} /><span className="exercise-number">0{index + 1}</span><button aria-label={"Open " + exercise.name} onClick={() => notify(exercise.name + " detail view is being built.")}><ArrowUpRight size={17} /></button></div>
                <div className="exercise-info"><div className="exercise-meta"><span>{exercise.group}</span><span>{exercise.level}</span></div><h3>{exercise.name}</h3><p>{exercise.detail}</p></div>
              </article>
            ))}
            {filtered.length === 0 && <div className="no-results">No exercises found. Try another search.</div>}
          </div>
          <div className="library-bottom"><span>SHOWING {filtered.length} OF {exercises.length} FEATURED MOVEMENTS</span><button className="text-link" onClick={() => notify("Full 234-exercise catalogue connection is in progress.")}>View full library <ArrowRight size={16} /></button></div>
        </section>

        <section className="method-section" id="method">
          <div className="section-wrap method-wrap">
            <div className="section-kicker">04 — THE MUSCLE MAP METHOD</div>
            <div className="method-grid">
              <div><h2>Less guessing.<br /><em>More knowing.</em></h2><p className="method-lead">We bring anatomy, exercise knowledge and training data into one clear experience.</p><button className="button-primary" onClick={() => notify("The personal workspace is coming soon.")}>Get early access <ArrowRight size={17} /></button></div>
              <div className="method-points">
                <div className="method-point"><span>01</span><div><h3>Understand</h3><p>Learn which muscles and structures contribute to each movement.</p></div><Target /></div>
                <div className="method-point"><span>02</span><div><h3>Train</h3><p>Build sessions around goals, movement patterns and available equipment.</p></div><Dumbbell /></div>
                <div className="method-point"><span>03</span><div><h3>Measure</h3><p>Track sessions and make progress visible over time.</p></div><BarChart3 /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bottom-cta section-wrap">
          <div className="cta-mark"><Zap size={24} /></div>
          <div><div className="section-kicker">YOUR BODY. YOUR BLUEPRINT.</div><h2>Make your next move<br /><em>your best one.</em></h2></div>
          <button className="button-primary" onClick={() => goTo("training")}>Explore MUSCLE MAP <ArrowUpRight size={17} /></button>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark"><Activity size={18} /></span><span className="brand-word">MUSCLE<span>MAP</span></span></a>
        <span className="footer-copy">ANATOMY MEETS TRAINING © 2026</span>
        <div className="footer-links"><button onClick={() => goTo("anatomy")}>Anatomy</button><button onClick={() => goTo("library")}>Library</button><button onClick={() => goTo("method")}>About</button></div>
      </footer>
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
    </div>
  );
}

export default App;