import { useMemo, useState } from "react";
import { Activity, ArrowLeft, BarChart3, BookOpen, Check, ChevronRight, Dumbbell, Plus, Save, Search, Trash2 } from "lucide-react";
import { stoppaniExercises } from "../../mobile/src/data/stoppani-exercises";
import { stoppaniExerciseNotes } from "../../mobile/src/data/stoppani-exercise-notes";
import { exerciseImages, exerciseImageMatch } from "./exercise-illustrations";
import { AnatomyViewer } from "./AnatomyViewer";

import { stoppaniExerciseAnatomyDraft } from "../../mobile/src/data/stoppani-exercise-anatomy";
import { anatomyMuscles } from "../../mobile/src/data/anatomy-muscles";

type Tab = "overview" | "anatomy" | "coach" | "builder" | "history" | "analytics";
type LogSet = { exerciseId: string; exerciseName: string; sets: number; reps: number; weight: number };
type Workout = { id: string; date: string; title: string; entries: LogSet[] };
const STORAGE_KEY = "muscle-map-workouts-v1";
const readWorkouts = (): Workout[] => {
  try { const raw = localStorage.getItem(STORAGE_KEY); return raw ? JSON.parse(raw) as Workout[] : []; }
  catch { return []; }
};
const regions = [
  { id: "chest", label: "Грудь" }, { id: "back", label: "Спина" },
  { id: "shoulder", label: "Плечи" }, { id: "arm", label: "Руки" },
  { id: "forearm", label: "Предплечья" }, { id: "core", label: "Корпус" },
  { id: "hip", label: "Таз и ягодицы" }, { id: "thigh", label: "Бёдра" },
  { id: "lower_leg", label: "Голени" }, { id: "torso", label: "Туловище" },
  { id: "hand", label: "Кисть" }, { id: "foot", label: "Стопа" }
];
const formatDate = (date: string) => new Date(date).toLocaleDateString("ru-RU", { day: "numeric", month: "long", year: "numeric" });

export default function Workspace() {
  const [tab, setTab] = useState<Tab>("coach");
  const [workouts, setWorkouts] = useState<Workout[]>(readWorkouts);
  const [region, setRegion] = useState("chest");
  const [muscleId, setMuscleId] = useState("pectoralis_major_clavicular");
  const [selectedBodyPart, setSelectedBodyPart] = useState<{id:string;name:string;system:string;kind:string;region:string;description?:string}|null>(null);
  const [exerciseSearch, setExerciseSearch] = useState("");
  const [guideSearch, setGuideSearch] = useState("");
  const [guideExerciseId, setGuideExerciseId] = useState(stoppaniExercises[0]?.id ?? "");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [planTitle, setPlanTitle] = useState("Моя тренировка");
  const [draftSets, setDraftSets] = useState<Record<string, { sets: number; reps: number; weight: number }>>({});
  const [notice, setNotice] = useState("");
  const muscles = anatomyMuscles.filter(m => m.region === region);
  const selectedMuscle = anatomyMuscles.find(m => m.id === muscleId) ?? muscles[0];
  const linkedExerciseIds = useMemo(() => Object.entries(stoppaniExerciseAnatomyDraft)
    .filter(([, a]) => [...a.primaryMuscleIds, ...a.secondaryMuscleIds, ...a.stabilizerMuscleIds].includes(muscleId))
    .map(([id]) => id), [muscleId]);
  const linkedExercises = stoppaniExercises.filter(e => linkedExerciseIds.includes(e.id));
  const availableExercises = stoppaniExercises.filter(e => !exerciseSearch.trim() ||
    [e.name, e.group, e.category, ...e.equipment].join(" ").toLowerCase().includes(exerciseSearch.toLowerCase()));
  const totalVolume = workouts.reduce((sum, w) => sum + w.entries.reduce((v, e) => v + e.sets * e.reps * e.weight, 0), 0);
  const weekStart = new Date(); weekStart.setDate(weekStart.getDate() - 6); weekStart.setHours(0,0,0,0);
  const recentWorkouts = workouts.filter(w => new Date(w.date) >= weekStart);
  const weeklyVolume = recentWorkouts.reduce((sum, w) => sum + w.entries.reduce((v,e) => v + e.sets*e.reps*e.weight,0),0);
  const persist = (next: Workout[]) => { setWorkouts(next); localStorage.setItem(STORAGE_KEY, JSON.stringify(next)); };
  const toggleExercise = (id: string) => setSelectedIds(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const addToPlan = () => {
    if (!selectedIds.length) { setNotice("Сначала выбери упражнения в каталоге."); return; }
    setNotice("Упражнения добавлены в план.");
    setTab("builder");
  };
  const saveWorkout = () => {
    const entries = selectedIds.map(id => {
      const exercise = stoppaniExercises.find(e => e.id === id)!;
      const values = draftSets[id] ?? { sets: 3, reps: 10, weight: 0 };
      return { exerciseId: id, exerciseName: exercise.name, ...values };
    });
    if (!entries.length) { setNotice("Добавь хотя бы одно упражнение."); return; }
    persist([{ id: crypto.randomUUID(), date: new Date().toISOString(), title: planTitle.trim() || "Тренировка", entries }, ...workouts]);
    setSelectedIds([]); setDraftSets({}); setNotice("Тренировка сохранена в журнале.");
    setTab("history");
  };
  const removeWorkout = (id: string) => persist(workouts.filter(w => w.id !== id));
  const nav: { id: Tab; label: string; icon: typeof Activity }[] = [
    { id: "overview", label: "Обзор", icon: Activity }, { id: "anatomy", label: "Анатомия", icon: BookOpen }, { id: "coach", label: "Как выполнять", icon: Activity },
    { id: "builder", label: "Конструктор", icon: Dumbbell }, { id: "history", label: "Журнал", icon: Save },
    { id: "analytics", label: "Аналитика", icon: BarChart3 }
  ];
  return <div className="mm-workspace">
    <header className="mm-topbar">
      <a className="mm-brand" href="/"><span className="mm-brand-mark"><Activity size={19}/></span>MUSCLE<span>MAP</span></a>
      <div className="mm-top-note">ТРЕНИРОВОЧНАЯ СИСТЕМА</div>
      <a className="mm-back" href="/"> <ArrowLeft size={16}/> На главную</a>
    </header>
    <div className="mm-layout">
      <aside className="mm-sidebar">
        <div className="mm-side-label">РАБОЧЕЕ ПРОСТРАНСТВО</div>
        {nav.map(item => { const Icon = item.icon; return <button key={item.id} className={tab===item.id?"mm-nav active":"mm-nav"} onClick={()=>{setTab(item.id);setNotice("");}}><Icon size={17}/>{item.label}<ChevronRight size={15}/></button>; })}
        <div className="mm-sidebar-foot"><span className="mm-status-dot"/> ДАННЫЕ СОХРАНЯЮТСЯ ЛОКАЛЬНО</div>
      </aside>
      <main className="mm-main">
        {notice && <div className="mm-notice"><Check size={16}/>{notice}<button onClick={()=>setNotice("")}>×</button></div>}
        {tab==="overview" && <>
          <div className="mm-eyebrow">MUSCLE MAP / WORKSPACE</div><h1>Тренируйся <em>осознанно.</em></h1>
          <p className="mm-lead">Твоя рабочая зона: изучай анатомию, собирай программу и фиксируй фактическую нагрузку.</p>
          <div className="mm-stats">
            <article><span>ТРЕНИРОВОК ВСЕГО</span><strong>{workouts.length}</strong><small>Записано в журнале</small></article>
            <article><span>ЗА ПОСЛЕДНИЕ 7 ДНЕЙ</span><strong>{recentWorkouts.length}</strong><small>Тренировочных сессий</small></article>
            <article><span>ОБЪЁМ ЗА 7 ДНЕЙ</span><strong>{Math.round(weeklyVolume).toLocaleString("ru-RU")} <i>кг</i></strong><small>Подходы × повторы × вес</small></article>
          </div>
          <div className="mm-home-grid">
            <button className="mm-action-card" onClick={()=>setTab("anatomy")}><BookOpen/><span>01 / ИЗУЧАЙ</span><b>Анатомия мышц</b><small>Функции и связанные упражнения</small><ChevronRight/></button>
            <button className="mm-action-card" onClick={()=>setTab("builder")}><Dumbbell/><span>02 / СОЗДАВАЙ</span><b>Конструктор тренировок</b><small>Выбери упражнения и параметры</small><ChevronRight/></button>
            <button className="mm-action-card" onClick={()=>setTab("history")}><BarChart3/><span>03 / АНАЛИЗИРУЙ</span><b>Журнал и прогресс</b><small>История и тренировочный объём</small><ChevronRight/></button>
          </div>
          <section className="mm-panel"><div className="mm-panel-head"><div><span>ПОСЛЕДНЯЯ АКТИВНОСТЬ</span><h2>Недавние тренировки</h2></div><button onClick={()=>setTab("history")}>Весь журнал <ChevronRight size={15}/></button></div>
            {workouts.length ? workouts.slice(0,3).map(w=><div className="mm-history-row" key={w.id}><div><b>{w.title}</b><small>{formatDate(w.date)} · {w.entries.length} упражнений</small></div><strong>{Math.round(w.entries.reduce((v,e)=>v+e.sets*e.reps*e.weight,0)).toLocaleString("ru-RU")} кг</strong></div>) : <div className="mm-empty">Пока нет записей. Создай первую тренировку в конструкторе.</div>}
          </section>
        </>}
        {tab==="anatomy" && <>
          <div className="mm-eyebrow">01 / АНАТОМИЯ</div><h1>Изучи <em>структуру.</em></h1><p className="mm-lead">Выбери область и конкретную мышцу. Связанные упражнения берутся из текущей анатомической карты проекта.</p>
          <div className="mm-region-tabs">{regions.map(r=><button key={r.id} className={region===r.id?"active":""} onClick={()=>{setRegion(r.id);const first=anatomyMuscles.find(m=>m.region===r.id);if(first)setMuscleId(first.id);}}>{r.label}</button>)}</div>
          <section className="mm-panel mm-body-atlas">
            <div className="mm-panel-head"><div><span>ИНТЕРАКТИВНАЯ 3D-МОДЕЛЬ</span><h2>Выбери структуру тела</h2></div>
              <span className="mm-body-model-label">МУЖСКАЯ МЫШЕЧНАЯ МОДЕЛЬ</span>
            </div>
            <div className="mm-body-viewer"><AnatomyViewer onSelect={(name)=>setSelectedBodyPart({id:name,name,system:"muscles",kind:"muscle",region:"Анатомическая модель"})} /></div>
            <div className="mm-body-help">Вращай модель мышью, приближай колесом и нажимай на отдельные элементы мышечной геометрии. Названия берутся из объектов 3D-файла; связь с каталогом упражнений будет проверяться отдельно.</div>
            {selectedBodyPart ? <div className="mm-body-selection"><div><span>ВЫБРАННАЯ СТРУКТУРА</span><h3>{selectedBodyPart.name}</h3><p>{selectedBodyPart.description||"Описание для этой структуры в источнике не предоставлено."}</p><small>{selectedBodyPart.kind} · {selectedBodyPart.region} · ID объекта: {selectedBodyPart.id}</small></div><button onClick={()=>setSelectedBodyPart(null)}>Сбросить выбор</button></div> : <div className="mm-body-selection mm-body-empty">Нажми на мышцу на 3D-модели, чтобы увидеть её название и анатомические сведения.</div>}
            <details className="mm-attribution"><summary>Источники и лицензии 3D-модели</summary><p>Анатомическая геометрия адаптирована из BodyParts3D (© Database Center for Life Science, CC BY 4.0). Используется GLB-модель мышц из проекта Human Autonomy.</p><a href="https://github.com/Nirmitee-tech/human-autonomy" target="_blank" rel="noreferrer">Исходный проект и полная атрибуция</a></details>
          </section>
          <div className="mm-anatomy-grid"><div className="mm-panel mm-muscle-list"><span>АНАТОМИЧЕСКИЕ СТРУКТУРЫ</span>{muscles.map(m=><button key={m.id} className={muscleId===m.id?"active":""} onClick={()=>setMuscleId(m.id)}>{m.name}<ChevronRight size={15}/></button>)}</div>
            <div className="mm-panel mm-muscle-detail">{selectedMuscle ? <><div className="mm-eyebrow">АНАТОМИЧЕСКАЯ КАРТА / {selectedMuscle.region.toUpperCase()}</div><h2>{selectedMuscle.name}</h2><p>{selectedMuscle.functionSummary}</p><div className="mm-caution">Функциональное описание является справочной информацией. Анатомическая карта требует экспертной проверки.</div><div className="mm-mesh-status">3D-МОДЕЛЬ: {selectedMuscle.meshBindingStatus==="planned_no_3d_mesh_yet"?"ГЕОМЕТРИЯ ЕЩЁ НЕ ПОДКЛЮЧЕНА":"ПОДКЛЮЧЕНА"}</div><h3>Связанные упражнения <span>{linkedExercises.length}</span></h3>{linkedExercises.length?linkedExercises.map(e=><div className="mm-linked-exercise" key={e.id}><div><b>{e.name}</b><small>{e.group} · стр. {e.page??"не указана"}</small></div><button onClick={()=>{toggleExercise(e.id);setNotice(selectedIds.includes(e.id)?"Убрано из плана":"Добавлено в план");}}> <Plus size={16}/> В план</button></div>):<div className="mm-empty">В текущей карте пока нет упражнений, связанных с этой мышцей.</div>}</>:<div className="mm-empty">Для этой области пока нет структур.</div>}</div>
          </div>
        </>}
        {tab==="coach" && <>
          <div className="mm-eyebrow">РУКОВОДСТВО / ТЕХНИКА</div>
          <h1>Научись делать <em>правильно.</em></h1>
          <p className="mm-lead">Начни отсюда. Выбери упражнение слева и повторяй шаги справа. Когда освоишь технику, добавь его в свою тренировку. В карточках честно отмечено, где описание ещё требует проверки.</p>
          <section className="mm-panel mm-guide-panel">
            <label className="mm-search"><Search size={16}/><input value={guideSearch} onChange={e=>setGuideSearch(e.target.value)} placeholder="Найти упражнение, например жим гантелей"/></label>
            <div className="mm-guide-start"><b>Как пользоваться</b><span>1. Найди упражнение</span><span>2. Прочитай исходное положение</span><span>3. Разбери движение</span><span>4. Добавь его в план</span></div><div className="mm-guide-layout">
              <div className="mm-guide-results">
                {stoppaniExercises.filter(e=>!guideSearch.trim()||[e.name,e.group,e.category].join(" ").toLowerCase().includes(guideSearch.toLowerCase())).slice(0,120).map(e=><button key={e.id} className={guideExerciseId===e.id?"active":""} onClick={()=>setGuideExerciseId(e.id)}><span><b>{e.name}</b><small>{e.group} · стр. {e.page??"—"}</small></span><ChevronRight size={15}/></button>)}
              </div>
              {(() => { const exercise=stoppaniExercises.find(e=>e.id===guideExerciseId); const note=exercise?stoppaniExerciseNotes[exercise.id]:undefined; return <article className="mm-guide-detail">
                {exercise ? <>
                  <span className="mm-eyebrow">{exercise.group.toUpperCase()} / {exercise.category.toUpperCase()}</span>
                  <h2>{exercise.name}</h2>
                  <div className="mm-guide-visual mm-guide-gallery">{exerciseImages(exercise).length ? <div className="mm-guide-image-pair">{exerciseImages(exercise).map((src,i)=><figure key={src}><img src={src} alt={exercise.name+" — "+(i===0?"исходное положение":"конечное положение")} loading="lazy"/><figcaption>{i===0?"СТАРТ":"ФИНИШ"}</figcaption></figure>)}</div> : <><Dumbbell size={34}/><span>Иллюстрация не найдена</span></>}<small>Иллюстрация-ориентир из CC0-набора: {exerciseImageMatch(exercise)?.name}. Это близкий пример, а не подтверждённая демонстрация точного варианта.</small></div>
                  {note ? <>
                    <h3>1. Исходное положение</h3><ol>{note.setup.map((line,i)=><li key={i}>{line}</li>)}</ol>
                    <h3>2. Выполнение</h3><ol>{note.execution.map((line,i)=><li key={i}>{line}</li>)}</ol>
                    <div className="mm-guide-review"><b>Статус инструкции</b><p>{note.reviewNote}</p><small>Источник: Джим Стоппани, «Мышцы и сила», стр. {note.sourcePage}. Текст проверен по извлечённому тексту; иллюстрация-ориентир взята из открытого набора и требует сверки с точным вариантом.</small></div>
                  </> : <div className="mm-empty">Проверенная пошаговая инструкция для этого упражнения пока не внесена.</div>}
                  <button className="mm-primary" onClick={()=>{toggleExercise(exercise.id);setNotice(selectedIds.includes(exercise.id)?"Убрано из плана":"Добавлено в план");}}><Plus size={16}/>{selectedIds.includes(exercise.id)?"Убрать из плана":"Добавить в мою тренировку"}</button>
                </> : <div className="mm-empty">Упражнение не найдено.</div>}
              </article>; })()}
            </div>
          </section>
        </>}
        {tab==="builder" && <>
          <div className="mm-eyebrow">02 / КОНСТРУКТОР</div><h1>Собери свою <em>тренировку.</em></h1><p className="mm-lead">Добавляй упражнения из каталога, задавай подходы, повторения и рабочий вес. Сохранение происходит на этом устройстве.</p>
          <div className="mm-builder-layout"><section className="mm-panel"><div className="mm-panel-head"><div><span>БИБЛИОТЕКА / {stoppaniExercises.length} УПРАЖНЕНИЙ</span><h2>Добавить упражнения</h2></div></div><label className="mm-search"><Search size={16}/><input value={exerciseSearch} onChange={e=>setExerciseSearch(e.target.value)} placeholder="Название, группа или оборудование"/></label><div className="mm-picker-list">{availableExercises.slice(0,100).map(e=><button key={e.id} className={selectedIds.includes(e.id)?"selected":""} onClick={()=>toggleExercise(e.id)}><span><b>{e.name}</b><small>{e.group} · {e.category}</small></span>{selectedIds.includes(e.id)?<Check size={17}/>:<Plus size={17}/>}</button>)}</div></section>
            <section className="mm-panel"><div className="mm-panel-head"><div><span>ТВОЙ ПЛАН / {selectedIds.length} ПОЗИЦИЙ</span><h2>Параметры нагрузки</h2></div></div><label className="mm-field-label">Название тренировки<input value={planTitle} onChange={e=>setPlanTitle(e.target.value)} /></label>{selectedIds.length?selectedIds.map(id=>{const e=stoppaniExercises.find(x=>x.id===id)!;const v=draftSets[id]??{sets:3,reps:10,weight:0};return <div className="mm-set-editor" key={id}><b>{e.name}</b><div className="mm-number-fields">{(["sets","reps","weight"] as const).map(k=><label key={k}>{k==="sets"?"Подходы":k==="reps"?"Повторы":"Вес, кг"}<input type="number" min="0" value={v[k]} onChange={ev=>setDraftSets(old=>({...old,[id]:{...v,[k]:Math.max(0,Number(ev.target.value))}}))}/></label>)}</div></div>;}):<div className="mm-empty">Выбери упражнения слева. Они появятся здесь.</div>}<button className="mm-primary" onClick={saveWorkout}><Save size={16}/> Сохранить тренировку</button></section>
          </div>
        </>}
        {tab==="history" && <>
          <div className="mm-eyebrow">03 / ЖУРНАЛ</div><h1>Фиксируй <em>результат.</em></h1><p className="mm-lead">История занятий хранится в localStorage браузера. Данные не отправляются на сервер.</p>
          <section className="mm-panel">{workouts.length?workouts.map(w=><article className="mm-workout-card" key={w.id}><div className="mm-panel-head"><div><span>{formatDate(w.date)}</span><h2>{w.title}</h2></div><button className="mm-danger" onClick={()=>removeWorkout(w.id)}><Trash2 size={16}/> Удалить</button></div><div className="mm-workout-table"><div className="mm-table-head"><span>УПРАЖНЕНИЕ</span><span>ПОДХОДЫ</span><span>ПОВТОРЫ</span><span>ВЕС</span><span>ОБЪЁМ</span></div>{w.entries.map(e=><div className="mm-table-row" key={e.exerciseId}><span>{e.exerciseName}</span><span>{e.sets}</span><span>{e.reps}</span><span>{e.weight} кг</span><b>{(e.sets*e.reps*e.weight).toLocaleString("ru-RU")} кг</b></div>)}</div></article>) : <div className="mm-empty">Журнал пуст. Сохрани тренировку в конструкторе, чтобы увидеть её здесь.</div>}</section>
        </>}
        {tab==="analytics" && <>
          <div className="mm-eyebrow">04 / АНАЛИТИКА</div><h1>Смотри на <em>динамику.</em></h1><p className="mm-lead">Базовые показатели рассчитываются из сохранённых тренировок. Это фактический объём, а не оценка качества программы.</p>
          <div className="mm-stats"><article><span>ОБЩИЙ ОБЪЁМ</span><strong>{Math.round(totalVolume).toLocaleString("ru-RU")} <i>кг</i></strong><small>За всё время</small></article><article><span>СРЕДНИЙ ОБЪЁМ</span><strong>{workouts.length?Math.round(totalVolume/workouts.length).toLocaleString("ru-RU"):"0"} <i>кг</i></strong><small>На одну тренировку</small></article><article><span>ЗА 7 ДНЕЙ</span><strong>{Math.round(weeklyVolume).toLocaleString("ru-RU")} <i>кг</i></strong><small>{recentWorkouts.length} тренировок</small></article></div>
          <section className="mm-panel"><div className="mm-panel-head"><div><span>ПОСЛЕДНИЕ 7 ДНЕЙ</span><h2>Тренировочный объём по дням</h2></div></div><div className="mm-bars">{Array.from({length:7},(_,i)=>{const day=new Date();day.setDate(day.getDate()-(6-i));day.setHours(0,0,0,0);const next=new Date(day);next.setDate(next.getDate()+1);const value=workouts.filter(w=>new Date(w.date)>=day&&new Date(w.date)<next).reduce((s,w)=>s+w.entries.reduce((v,e)=>v+e.sets*e.reps*e.weight,0),0);const max=Math.max(1,...workouts.map(w=>w.entries.reduce((v,e)=>v+e.sets*e.reps*e.weight,0)));return <div className="mm-bar-col" key={i}><b>{Math.round(value).toLocaleString("ru-RU")}</b><div className="mm-bar-track"><i style={{height:`${Math.max(value?6:0,value/max*100)}%`}}/></div><span>{day.toLocaleDateString("ru-RU",{weekday:"short"})}</span></div>;})}</div></section>
        </>}
      </main>
    </div>
  </div>;
}
