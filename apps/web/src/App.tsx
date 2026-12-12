import { useEffect, useMemo, useState } from "react";
import { stoppaniExercises } from "../../mobile/src/data/stoppani-exercises";
import { stoppaniExerciseNotes } from "../../mobile/src/data/stoppani-exercise-notes";
import { stoppaniExerciseAnatomyDraft } from "../../mobile/src/data/stoppani-exercise-anatomy";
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

const equipmentNames: Record<string, string> = {
  barbell: "штанга", dumbbell: "гантели", cable: "блок", machine: "тренажёр",
  bench: "скамья", incline_bench: "наклонная скамья", bodyweight_or_unspecified: "собственный вес",
  bodyweight_station: "брусья / перекладина", stability_ball_or_medicine_ball: "фитбол",
  ez_bar: "EZ-гриф", straight_bar: "прямой гриф", kettlebell: "гиря"
};

const exerciseImage = (group: string) => {
  if (group === "Грудь") return photos.chest;
  if (group === "Спина" || group === "Трапециевидные мышцы") return photos.back;
  if (["Плечи", "Трицепсы", "Бицепсы", "Предплечья"].includes(group)) return photos.strength;
  return photos.legs;
};

const plans = [
  { title: "Верх тела", meta: "ГРУДЬ · СПИНА · ПЛЕЧИ", time: "45–55 МИН", image: photos.strength, tag: "СИЛА" },
  { title: "Низ тела", meta: "КВАДРИЦЕПСЫ · ЯГОДИЦЫ · БИЦЕПСЫ БЁДЕР", time: "40–50 МИН", image: photos.legs, tag: "БАЗА" },
  { title: "Всё тело", meta: "ВСЁ ТЕЛО · МЫШЦЫ КОРПУСА", time: "30–40 МИН", image: photos.back, tag: "ЭФФЕКТИВНО" },
];


type ExerciseRecord = (typeof stoppaniExercises)[number];

function ExerciseDiagram({ exercise, compact = false }: { exercise: ExerciseRecord; compact?: boolean }) {
  const name = exercise.name.toLowerCase();
  const isFly = /развед|свед|бабочк|скрещ/.test(name);
  const isPull = /тяг|подтяг|пуловер/.test(name);
  const isLeg = /присед|разгибан.*ног|сгибан.*ног|выпад|икр/.test(name);
  const isCurl = /сгибан.*рук|подъ[её]м.*гантел|бицепс/.test(name);
  const isCable = exercise.equipment.some((item) => item === "cable");
  const isDumbbell = exercise.equipment.some((item) => item === "dumbbell");
  const movement = isFly ? "СВЕДЕНИЕ РУК" : isPull ? "ТЯГОВОЕ ДВИЖЕНИЕ" : isLeg ? "ДВИЖЕНИЕ НОГ" : isCurl ? "СГИБАНИЕ РУК" : "ЖИМОВОЕ ДВИЖЕНИЕ";
  const equipment = isCable ? "ТРОСОВЫЙ БЛОК" : isDumbbell ? "ГАНТЕЛИ" : exercise.equipment.map((item) => equipmentNames[item] || item).join(" · ").toUpperCase();
  return (
    <div className={compact ? "exercise-diagram exercise-diagram-compact" : "exercise-diagram"} aria-label={"Схема упражнения: " + exercise.name}>
      <div className="exercise-diagram-head"><span>СХЕМА ДВИЖЕНИЯ</span><span>{exercise.group.toUpperCase()}</span></div>
      <svg viewBox="0 0 520 250" role="img" aria-hidden="true">
        <defs><marker id="movement-arrow" markerWidth="8" markerHeight="8" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#c8f169"/></marker></defs>
        <path d="M30 210 H490" stroke="#39443a" strokeWidth="2"/>
        <path d="M72 210 V78 M72 78 H448" stroke="#4a554b" strokeWidth="5" strokeLinecap="round" fill="none"/>
        <path d="M110 185 L165 185 L180 210 M165 185 L155 210" stroke="#657166" strokeWidth="8" strokeLinecap="round" fill="none"/>
        <circle cx="205" cy="82" r="18" fill="#d4d9ce"/>
        <path d="M205 102 L244 150 L292 160" stroke="#d4d9ce" strokeWidth="17" strokeLinecap="round" fill="none"/>
        <path d="M244 150 L222 190 L188 190" stroke="#d4d9ce" strokeWidth="13" strokeLinecap="round" fill="none"/>
        <path d="M292 160 L330 190" stroke="#d4d9ce" strokeWidth="13" strokeLinecap="round" fill="none"/>
        {isFly ? <path d="M245 125 L190 90 M245 125 L300 90" stroke="#d4d9ce" strokeWidth="12" strokeLinecap="round" fill="none"/> :
          isPull ? <path d="M245 125 L195 155 M245 125 L295 155" stroke="#d4d9ce" strokeWidth="12" strokeLinecap="round" fill="none"/> :
          <path d="M245 125 L205 70 M245 125 L285 70" stroke="#d4d9ce" strokeWidth="12" strokeLinecap="round" fill="none"/>}
        {isCable ? <><path d="M448 78 L{ }" stroke="none"/><path d="M448 78 L300 90" stroke="#9ba69a" strokeWidth="2" strokeDasharray="5 5"/><circle cx="448" cy="78" r="7" fill="#c8f169"/></> :
          isDumbbell ? <><rect x="176" y="58" width="28" height="9" rx="3" fill="#c8f169"/><rect x="286" y="58" width="28" height="9" rx="3" fill="#c8f169"/></> :
          <path d="M135 55 H365 M150 44 V66 M350 44 V66" stroke="#c8f169" strokeWidth="6" strokeLinecap="round"/>}
        <path d={isFly ? "M170 65 Q245 10 320 65" : isPull ? "M320 45 Q365 100 310 145" : "M175 130 Q130 75 180 35"} stroke="#c8f169" strokeWidth="4" strokeDasharray="7 6" fill="none" markerEnd="url(#movement-arrow)"/>
      </svg>
      <div className="exercise-diagram-foot"><strong>{movement}</strong><span>{equipment || "ОБОРУДОВАНИЕ ПО КАРТОЧКЕ"}</span></div>
      <small>Условная схема. Не заменяет видеоинструкцию и проверку техники.</small>
    </div>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("Все");
  const [query, setQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMuscle, setActiveMuscle] = useState("Грудь");
  const [toast, setToast] = useState("");
  const [selectedExercise, setSelectedExercise] = useState<(typeof stoppaniExercises)[number] | null>(null);
  const selectedNote = selectedExercise ? stoppaniExerciseNotes[selectedExercise.id] : undefined;
  const selectedAnatomy = selectedExercise ? stoppaniExerciseAnatomyDraft[selectedExercise.id] : undefined;
  useEffect(() => {
    if (!selectedExercise) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedExercise(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedExercise]);
  const filters = ["Все", ...Array.from(new Set(stoppaniExercises.map((item) => item.group)))];
  const filtered = useMemo(() => stoppaniExercises.filter((item) => {
    const term = query.trim().toLowerCase();
    return (activeFilter === "Все" || item.group === activeFilter) &&
      (!term || [item.name, item.group, item.category, ...item.equipment].join(" ").toLowerCase().includes(term));
  }), [activeFilter, query]);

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
        <a className="brand" href="#top" aria-label="На главную MUSCLE MAP">
          <span className="brand-mark"><Activity size={19} strokeWidth={2.6} /></span>
          <span className="brand-word">MUSCLE<span>MAP</span></span>
        </a>
        <nav className={mobileOpen ? "nav nav-open" : "nav"}>
          <button onClick={() => goTo("anatomy")}>Анатомия</button>
          <button onClick={() => goTo("training")}>Тренировки</button>
          <button onClick={() => goTo("library")}>Упражнения</button>
          <button onClick={() => goTo("method")}>Наш подход</button>
        </nav>
        <div className="top-actions">
          <button className="login-link" onClick={() => notify("Личный кабинет появится на следующем этапе.")}>Войти</button>
          <button className="header-cta" onClick={() => goTo("training")}>О платформе <ArrowUpRight size={15} /></button>
        </div>
        <button className="mobile-menu" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Открыть меню">
          {mobileOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main id="top">
        <section className="hero">
          <div className="hero-image" />
          <div className="hero-shade" />
          <div className="hero-content">
            <div className="eyebrow"><span className="eyebrow-line" /> АНАТОМИЯ И ТРЕНИРОВКИ</div>
            <h1>Знай своё тело.<br /><em>Управляй</em> прогрессом.</h1>
            <p className="hero-copy">Понятная система анатомии и тренировок: изучай мышцы, подбирай упражнения и выстраивай прогресс.</p>
            <div className="hero-buttons">
              <button className="button-primary" onClick={() => goTo("anatomy")}>Изучить анатомию <ArrowRight size={17} /></button>
              <button className="button-ghost" onClick={() => goTo("library")}><CirclePlay size={18} /> Каталог упражнений</button>
            </div>
            <div className="hero-proof">
              <div className="proof-item"><strong>{stoppaniExercises.length}</strong><span>ЗАПИСЕЙ В КАТАЛОГЕ</span></div>
              <div className="proof-divider" />
              <div className="proof-item"><strong>49</strong><span>АНАТОМИЧЕСКИХ СТРУКТУР</span></div>
              <div className="proof-divider" />
              <div className="proof-item"><strong>12</strong><span>ГРУПП УПРАЖНЕНИЙ</span></div>
            </div>
          </div>
          <div className="hero-side-note"><span>01 / 04</span><span className="side-note-line" /> СИСТЕМА ДЛЯ ТЕБЯ</div>
          <div className="hero-scroll" onClick={() => goTo("anatomy")}>ЛИСТАЙ, ЧТОБЫ ИЗУЧИТЬ <ArrowDownRight size={15} /></div>
        </section>

        <section className="intro-section section-wrap" id="anatomy">
          <div className="section-kicker">01 — ТЕЛО ЧЕЛОВЕКА</div>
          <div className="intro-grid">
            <div>
              <h2>Тренировки начинаются<br /><em>с понимания.</em></h2>
            </div>
            <div className="intro-copy">
              <p>Твоё тело — единая система. В каждом движении работают мышцы, суставы и нервная система. MUSCLE MAP помогает понять, как всё это связано.</p>
              <button className="text-link" onClick={() => notify("Интерактивная 3D-анатомия — следующий этап разработки.")}>Изучить анатомию <ArrowUpRight size={16} /></button>
            </div>
          </div>
          <div className="anatomy-feature">
            <div className="anatomy-photo">
              <img src={photos.anatomy} alt="Анатомическая модель мышц человека" />
              <div className="image-label"><span className="pulse-dot" /> АНАТОМИЯ / ОБЗОР</div>
              <div className="anatomy-overlay">
                <span className="anatomy-crosshair">+</span>
                <span className="anatomy-tag tag-one">БОЛЬШАЯ ГРУДНАЯ МЫШЦА <b>01</b></span>
                <span className="anatomy-tag tag-two">ДЕЛЬТОВИДНАЯ МЫШЦА <b>02</b></span>
                <span className="anatomy-tag tag-three">ПРЯМАЯ МЫШЦА ЖИВОТА <b>03</b></span>
              </div>
            </div>
            <div className="anatomy-panel">
              <div className="panel-top"><span>СТРОЕНИЕ ТЕЛА / 001</span><span className="live-dot">● ОБЗОР</span></div>
              <div className="anatomy-panel-content">
                <div className="mini-overline">ВЫБЕРИ ГРУППУ МЫШЦ</div>
                <h3>{activeMuscle}<br /><em>группа мышц</em></h3>
                <p>{activeMuscle === "Грудь" ? "Мышцы груди участвуют в жимовых движениях, помогают управлять плечевым поясом и двигать руками." : activeMuscle === "Спина" ? "Мышцы спины поддерживают осанку, обеспечивают тяговые движения и стабилизируют плечевой пояс." : activeMuscle === "Ноги" ? "Мышцы ног создают усилие, принимают нагрузку и участвуют почти во всех спортивных движениях." : "Мышцы плечевого пояса обеспечивают широкий диапазон движений рук и помогают стабилизировать суставы."}</p>
                <div className="muscle-select">
                  {["Грудь", "Спина", "Плечи", "Ноги"].map((muscle) => (
                    <button key={muscle} className={activeMuscle === muscle ? "muscle-chip selected" : "muscle-chip"} onClick={() => setActiveMuscle(muscle)}>
                      {muscle}<ChevronRight size={14} />
                    </button>
                  ))}
                </div>
                <div className="panel-foot"><span>АНАТОМИЧЕСКАЯ БАЗА</span><span>ПРЕДПРОСМОТР 01.0</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="training-section" id="training">
          <div className="section-wrap">
            <div className="section-kicker">02 — ТРЕНИРУЙСЯ ОСОЗНАННО</div>
            <div className="section-heading-row">
              <div><h2>Развивай силу.<br /><em>Выстрой систему.</em></h2></div>
              <p>Продуманные программы объединяют упражнения, мышечные группы и измеримый прогресс.</p>
            </div>
            <div className="plan-grid">
              {plans.map((plan, index) => (
                <article className="plan-card" key={plan.title}>
                  <div className="plan-image"><img src={plan.image} alt={plan.title + " тренировка"} /><span className="plan-index">0{index + 1}</span><span className="plan-tag">{plan.tag}</span></div>
                  <div className="plan-info"><div><h3>{plan.title}</h3><p>{plan.meta}</p></div><span className="plan-time">{plan.time}</span></div>
                  <button className="plan-link" onClick={() => notify(plan.title + "  — подробности скоро появятся.")}>Открыть программу <ArrowUpRight size={16} /></button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="library-section section-wrap" id="library">
          <div className="section-kicker">03 — КАТАЛОГ УПРАЖНЕНИЙ</div>
          <div className="section-heading-row library-heading">
            <div><h2>Каждое движение<br /><em>имеет цель.</em></h2></div>
            <p>В каталоге собраны упражнения по мышечным группам, типам движений и оборудованию. Найди нужное и изучи варианты выполнения.</p>
          </div>
          <div className="library-toolbar">
            <div className="filter-row">
              {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => setActiveFilter(filter)}>{filter}</button>)}
            </div>
            <label className="search-box"><Search size={17} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Найти упражнение..." /><kbd>⌘ K</kbd></label>
          </div>
          <div className="exercise-grid">
            {filtered.map((exercise, index) => (
              <article className="exercise-card exercise-compact" key={exercise.id}>
                <div className="exercise-image"><ExerciseDiagram exercise={exercise} compact /><span className="exercise-number">{String(index + 1).padStart(2, "0")}</span></div>
                <div className="exercise-info">
                  <div className="exercise-meta"><span>{exercise.group}</span><span>{exercise.category}</span></div>
                  <h3>{exercise.name}</h3>
                  <p>{exercise.equipment.map((item) => equipmentNames[item] || item).join(" · ") || "Оборудование не указано"}</p>
                  <button className="exercise-details-link" onClick={() => setSelectedExercise(exercise)}>Подробнее <ArrowUpRight size={14} /></button>
                </div>
              </article>
            ))}
            {filtered.length === 0 && <div className="no-results">Ничего не найдено. Попробуй изменить запрос.</div>}
          </div>
          <div className="library-bottom"><span>ПОКАЗАНО {filtered.length} ИЗ {stoppaniExercises.length} УПРАЖНЕНИЙ</span><span>КАТАЛОГ ПО МАТЕРИАЛАМ ДЖИМА СТОППАНИ</span></div>
        </section>

        <section className="method-section" id="method">
          <div className="section-wrap method-wrap">
            <div className="section-kicker">04 — ПОДХОД MUSCLE MAP</div>
            <div className="method-grid">
              <div><h2>Меньше догадок.<br /><em>Больше понимания.</em></h2><p className="method-lead">Мы объединяем анатомию, знания об упражнениях и данные тренировок в одной понятной системе.</p><button className="button-primary" onClick={() => notify("Личный кабинет появится на следующем этапе.")}>Получить ранний доступ <ArrowRight size={17} /></button></div>
              <div className="method-points">
                <div className="method-point"><span>01</span><div><h3>Понимай</h3><p>Узнавай, какие мышцы и структуры участвуют в каждом движении.</p></div><Target /></div>
                <div className="method-point"><span>02</span><div><h3>Тренируйся</h3><p>Составляй тренировки с учётом целей, типов движений и доступного оборудования.</p></div><Dumbbell /></div>
                <div className="method-point"><span>03</span><div><h3>Отслеживай</h3><p>Записывай занятия и наблюдай за прогрессом.</p></div><BarChart3 /></div>
              </div>
            </div>
          </div>
        </section>

        <section className="bottom-cta section-wrap">
          <div className="cta-mark"><Zap size={24} /></div>
          <div><div className="section-kicker">ТВОЁ ТЕЛО. ТВОЙ ПЛАН.</div><h2>Сделай следующий шаг<br /><em>лучшим.</em></h2></div>
          <button className="button-primary" onClick={() => goTo("training")}>Открыть MUSCLE MAP <ArrowUpRight size={17} /></button>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark"><Activity size={18} /></span><span className="brand-word">MUSCLE<span>MAP</span></span></a>
        <span className="footer-copy">АНАТОМИЯ И ТРЕНИРОВКИ © 2026</span>
        <div className="footer-links"><button onClick={() => goTo("anatomy")}>Анатомия</button><button onClick={() => goTo("library")}>Упражнения</button><button onClick={() => goTo("method")}>О проекте</button></div>
      </footer>
      {selectedExercise && (
        <div className="exercise-modal-backdrop" role="presentation" onClick={() => setSelectedExercise(null)}>
          <section className="exercise-modal" role="dialog" aria-modal="true" aria-labelledby="exercise-modal-title" onClick={(event) => event.stopPropagation()}>
            <button className="exercise-modal-close" onClick={() => setSelectedExercise(null)} aria-label="Закрыть"><X size={20} /></button>
            <div className="section-kicker">КАТАЛОГ УПРАЖНЕНИЙ / {selectedExercise.group.toUpperCase()}</div>
            <h2 id="exercise-modal-title">{selectedExercise.name}</h2>
            <p className="exercise-modal-meta">{selectedExercise.category} · стр. {selectedExercise.page ?? "не указана"}</p>
            <ExerciseDiagram exercise={selectedExercise} />
            <div className="exercise-modal-section">
              <h3>Оборудование</h3>
              <p>{selectedExercise.equipment.map((item) => equipmentNames[item] || item).join(" · ") || "Не указано"}</p>
            </div>
            <div className="exercise-modal-section">
              <h3>Исходное положение</h3>
              {selectedNote?.setup.length ? <ul>{selectedNote.setup.map((line, i) => <li key={i}>{line}</li>)}</ul> : <p className="exercise-modal-empty">Проверенная инструкция для этого варианта пока не добавлена. Мы не подставляем сюда текст от другого варианта.</p>}
            </div>
            <div className="exercise-modal-section">
              <h3>Выполнение</h3>
              {selectedNote?.execution.length ? <ul>{selectedNote.execution.map((line, i) => <li key={i}>{line}</li>)}</ul> : <p className="exercise-modal-empty">Описание движения ожидает отдельной сверки с книгой.</p>}
            </div>
            {selectedExercise.group === "Грудь" && (
              <>
                <div className="exercise-modal-section">
                  <h3>Как контролировать движение</h3>
                  <ul>
                    {(/развед|свед|скрещ/i.test(selectedExercise.name) ? [
                      "Сохраняй небольшой и почти неизменный сгиб локтей на протяжении всего повторения.",
                      "Двигай плечом, а не превращай упражнение в жим сгибанием и разгибанием локтей.",
                      "Не опускай руки глубже комфортной амплитуды: растяжение не должно переходить в боль."
                    ] : [
                      "Сохраняй устойчивое положение стоп, таза и верхней части спины.",
                      "Опускай вес подконтрольно, без отбива от груди и резкого провала в нижней точке.",
                      "Поднимай вес по естественной траектории, не сталкивая гантели и не переразгибая локти с усилием."
                    ]).map((line, i) => <li key={i}>{line}</li>)}
                  </ul>
                </div>
                <div className="exercise-modal-section">
                  <h3>Дыхание</h3>
                  <p>{/развед|свед|скрещ/i.test(selectedExercise.name)
                    ? "Вдох при контролируемом разведении рук, выдох при сведении. Не задерживай дыхание надолго."
                    : "Вдох при опускании веса, выдох во время выжимания. Не задерживай дыхание на всё повторение."}</p>
                </div>
                <div className="exercise-modal-section">
                  <h3>Частые ошибки</h3>
                  <ul>
                    {(/развед|свед|скрещ/i.test(selectedExercise.name) ? [
                      "Слишком большой вес и превращение движения в рывок.",
                      "Чрезмерное разгибание локтей или изменение их угла в каждом повторении.",
                      "Слишком глубокое опускание рук и дискомфорт в передней части плеча."
                    ] : [
                      "Отбивать штангу от груди или резко опускать гантели.",
                      "Поднимать плечи к ушам и терять устойчивое положение лопаток.",
                      "Использовать вес, с которым невозможно контролировать опускание.",
                      "Помогать движению чрезмерным прогибом поясницы или отрывом таза от скамьи."
                    ]).map((line, i) => <li key={i}>{line}</li>)}
                  </ul>
                </div>
                <div className="exercise-coaching-note">
                  <strong>Подсказки MUSCLE MAP, не цитата из книги.</strong>
                  Это общие рекомендации по безопасному контролю жимовых и изолирующих движений. Начинай с лёгкого веса. Для жима штанги используй страховочные упоры или помощь страхующего. При острой боли останови упражнение.
                </div>
              </>
            )}
            {selectedNote?.sourceContext && <p className="exercise-modal-source">{selectedNote.sourceContext}</p>}
            {selectedNote?.reviewNote && <p className="exercise-modal-source">{selectedNote.reviewNote}</p>}
            <div className="exercise-modal-section">
              <h3>Работающие мышцы</h3>
              {selectedAnatomy ? <>
                <p><strong>Основные:</strong> {selectedAnatomy.primary.join(", ")}</p>
                <p><strong>Дополнительные:</strong> {selectedAnatomy.secondary.join(", ")}</p>
                <p><strong>Стабилизаторы:</strong> {selectedAnatomy.stabilizers.join(", ")}</p>
                <p className="exercise-modal-draft">Черновая анатомическая гипотеза. Требуется экспертная проверка.</p>
              </> : <p className="exercise-modal-empty">Анатомическая привязка пока не подготовлена.</p>}
            </div>
            <p className="exercise-modal-source">Источник: Джим Стоппани, «Мышцы и сила», стр. {selectedNote?.sourcePage ?? selectedExercise.page ?? "не указана"}.</p>
          </section>
        </div>
      )}
      {toast && <div className="toast"><Check size={16} />{toast}</div>}
    </div>
  );
}

export default App;