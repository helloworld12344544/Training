import { useEffect, useMemo, useState } from "react";
import { stoppaniExercises } from "../../mobile/src/data/stoppani-exercises";
import { stoppaniExerciseNotes } from "../../mobile/src/data/stoppani-exercise-notes";
import { stoppaniExerciseAnatomyDraft } from "../../mobile/src/data/stoppani-exercise-anatomy";
import illustrationIndex from "./data/exercise-illustration-index.json";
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

type IllustrationRecord = { id:string; name:string; aliases:string[]; equipment:string[]; muscles:string[]; pattern:string; images:Record<string,string> };
const illustrationRecords = illustrationIndex.exercises as IllustrationRecord[];
const imageBase = "https://raw.githubusercontent.com/hitmanrepo/open-exercise-illustrations/main/";
const muscleTargets: Record<string,string[]> = {
  "Грудь":["chest"], "Плечи":["shoulders"], "Спина":["back","lats"], "Трицепсы":["triceps"],
  "Бицепсы":["biceps"], "Предплечья":["forearms"], "Квадрицепсы":["quads"],
  "Задняя поверхность бедра и ягодицы":["hamstrings","glutes"], "Икры":["calves"],
  "Пресс и корпус":["core","obliques"], "Трапециевидные мышцы":["traps","shoulders"],
  "Всё тело":["quads","glutes","chest","back","shoulders","core"]
};
const equipmentTargets: Record<string,string[]> = {
  barbell:["barbell"], dumbbell:["dumbbell"], cable:["cable","cable-machine"], machine:["machine","cable-machine"],
  bench:["bench"], smith_machine:["smith-machine","machine"], leg_press_machine:["leg-press-machine","machine"],
  calf_raise_machine:["machine"], stability_ball:["stability-ball"], stability_ball_or_medicine_ball:["stability-ball","medicine-ball"],
  bodyweight_station:["pull-up-bar","dip-bars"], t_bar_or_t_bar_machine:["t-bar","machine"], kettlebell:["kettlebell"]
};
const patternTargets: Record<string,string[]> = {
  push:["push"], raise_fly_or_rotation:["raise","fly","shoulder"], shoulder_horizontal_adduction:["fly","crossover","chest"],
  pull_or_olympic_lift:["row","pull","deadlift"], elbow_extension:["triceps"], elbow_flexion:["curl"],
  wrist_flexion:["wrist"], wrist_extension:["wrist"], grip_hold:["grip","carry"], loaded_carry:["carry"],
  squat:["squat"], lunge:["lunge","split-squat"], knee_extension:["leg-extension","squat"],
  hip_hinge:["deadlift","hinge"], hip_extension:["hip-thrust","glute-bridge"], knee_flexion:["leg-curl"],
  ankle_plantar_flexion:["calf-raise"], trunk_flexion:["crunch","sit-up"], deadlift:["deadlift"]
};
const translatedHints: Record<string,string[]> = {
  "жим":["bench-press","chest-press","push-up"], "разведение":["fly","reverse-fly","lateral-raise"],
  "сведение":["fly","crossover"], "отжимания":["push-up","dip"], "тяга":["row","pulldown","pull-up"],
  "подъём":["raise","curl"], "подъем":["raise","curl"], "сгибание":["curl","leg-curl"],
  "разгибание":["extension"], "присед":["squat"], "выпад":["lunge"], "становая":["deadlift"],
  "скручивание":["crunch"], "планка":["plank"], "шраги":["shrug"], "пулловер":["pullover"],
  "икры":["calf"], "бицепс":["biceps","curl"], "трицепс":["triceps"], "запясть":["wrist"]
};
const normalizeText = (value:string) => value.toLowerCase().replace(/ё/g,"е").replace(/[^a-zа-я0-9]+/g," ");
const exerciseImageMatch = (exercise: (typeof stoppaniExercises)[number]) => {
  const targets = muscleTargets[exercise.group] || [];
  const eq = exercise.equipment.flatMap(item=>equipmentTargets[item]||[item.replaceAll("_","-")]);
  const hints = Object.entries(translatedHints).filter(([word])=>normalizeText(exercise.name).includes(word)).flatMap(([,values])=>values);
  const pattern = patternTargets[exercise.movementPattern] || [];
  let best: IllustrationRecord | undefined, bestScore = -1;
  for (const candidate of illustrationRecords) {
    const haystack = normalizeText([candidate.id,candidate.name,...candidate.aliases,...candidate.equipment].join(" "));
    const muscles = candidate.muscles;
    let score = targets.reduce((n,t)=>n+(muscles.includes(t)?7:0),0);
    score += eq.reduce((n,t)=>n+(candidate.equipment.includes(t)||haystack.includes(t)?3:0),0);
    score += hints.reduce((n,t)=>n+(haystack.includes(t)?5:0),0);
    score += pattern.reduce((n,t)=>n+(haystack.includes(t)?2:0),0);
    if (candidate.images.start || candidate.images.hold || candidate.images.main) score += 1;
    if (score > bestScore) { best = candidate; bestScore = score; }
  }
  if (!best) return null;
  const paths = Object.values(best.images).filter(Boolean).slice(0,3);
  return { name:best.name, score:bestScore, urls:paths.map(path=>imageBase+path) };
};
const exerciseImages = (exercise: (typeof stoppaniExercises)[number]) => exerciseImageMatch(exercise)?.urls || [];
const exerciseImage = (exercise: (typeof stoppaniExercises)[number]) => exerciseImages(exercise)[0];

const plans = [
  { title: "Верх тела", meta: "ГРУДЬ · СПИНА · ПЛЕЧИ", time: "45–55 МИН", image: photos.strength, tag: "СИЛА" },
  { title: "Низ тела", meta: "КВАДРИЦЕПСЫ · ЯГОДИЦЫ · БИЦЕПСЫ БЁДЕР", time: "40–50 МИН", image: photos.legs, tag: "БАЗА" },
  { title: "Всё тело", meta: "ВСЁ ТЕЛО · МЫШЦЫ КОРПУСА", time: "30–40 МИН", image: photos.back, tag: "ЭФФЕКТИВНО" },
];


function App() {
  const [activeFilter, setActiveFilter] = useState("Все");
  const [query, setQuery] = useState("");
  const [equipmentFilter, setEquipmentFilter] = useState("Все");
  const [catalogPage, setCatalogPage] = useState(1);
  const catalogPageSize = 24;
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
  const equipmentFilters = ["Все", ...Array.from(new Set(stoppaniExercises.flatMap((item) => item.equipment))).sort()];
  const filtered = useMemo(() => stoppaniExercises.filter((item) => {
    const term = query.trim().toLowerCase();
    return (activeFilter === "Все" || item.group === activeFilter) &&
      (equipmentFilter === "Все" || item.equipment.includes(equipmentFilter)) &&
      (!term || [item.name, item.group, item.category, ...item.equipment].join(" ").toLowerCase().includes(term));
  }), [activeFilter, equipmentFilter, query]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / catalogPageSize));
  const visibleExercises = filtered.slice((catalogPage - 1) * catalogPageSize, catalogPage * catalogPageSize);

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
          <button className="header-cta" onClick={() => window.location.assign("/?workspace=1")}>Открыть кабинет <ArrowUpRight size={15} /></button>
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
              {filters.map((filter) => <button key={filter} className={activeFilter === filter ? "filter active" : "filter"} onClick={() => { setActiveFilter(filter); setCatalogPage(1); }}>{filter}</button>)}
            </div>
            <div className="library-tools-right"><label className="equipment-filter"><span>ОБОРУДОВАНИЕ</span><select value={equipmentFilter} onChange={(e) => { setEquipmentFilter(e.target.value); setCatalogPage(1); }} aria-label="Фильтр по оборудованию">{equipmentFilters.map((item) => <option key={item} value={item}>{item === "Все" ? "Любое" : equipmentNames[item] || item}</option>)}</select></label><label className="search-box"><Search size={17} /><input value={query} onChange={(e) => { setQuery(e.target.value); setCatalogPage(1); }} placeholder="Найти упражнение..." /><kbd>⌘ K</kbd></label></div>
          </div>
          <div className="exercise-grid">
            {visibleExercises.map((exercise, index) => (
              <article className="exercise-card exercise-compact" key={exercise.id}>
                <div className="exercise-image">{exerciseImage(exercise) ? <img src={exerciseImage(exercise)} alt={exercise.name} loading="lazy" /> : <div className="exercise-image-pending"><Dumbbell size={25} /><span>ИЛЛЮСТРАЦИЯ ГОТОВИТСЯ</span></div>}<span className="exercise-number">{String((catalogPage - 1) * catalogPageSize + index + 1).padStart(3, "0")}</span></div>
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
          <div className="library-bottom"><span>ПОКАЗАНО {visibleExercises.length} ИЗ {filtered.length} · ВСЕГО {stoppaniExercises.length} УПРАЖНЕНИЙ</span><div className="catalog-pagination"><button disabled={catalogPage === 1} onClick={() => setCatalogPage((page) => Math.max(1, page - 1))}>Назад</button><span>{catalogPage} / {pageCount}</span><button disabled={catalogPage === pageCount} onClick={() => setCatalogPage((page) => Math.min(pageCount, page + 1))}>Дальше</button></div><span>12 МЫШЕЧНЫХ ГРУПП</span></div>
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
            {exerciseImages(selectedExercise).length ? <div className="exercise-reference-gallery">{exerciseImages(selectedExercise).map((src,i)=><figure key={src}><img className="exercise-book-photo" src={src} alt={selectedExercise.name+" — "+(i===0?"исходное положение":"конечное положение")} loading="lazy"/><figcaption>{i===0?"ИСХОДНОЕ ПОЛОЖЕНИЕ":i===1?"КОНЕЧНОЕ ПОЛОЖЕНИЕ":"ДОПОЛНИТЕЛЬНЫЙ КАДР"}</figcaption></figure>)}<p className="exercise-image-credit">Иллюстрация-ориентир: {exerciseImageMatch(selectedExercise)?.name}. Это близкий пример из открытого набора, а не подтверждённая фотография именно данного варианта упражнения.</p></div> : <div className="exercise-book-photo-pending"><Dumbbell size={30}/><span>Иллюстрация не найдена</span></div>}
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