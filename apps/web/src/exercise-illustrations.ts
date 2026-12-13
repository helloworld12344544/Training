import illustrationIndex from "./data/exercise-illustration-index.json";
import type { StoppaniExercise } from "../../mobile/src/data/stoppani-exercises";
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
export const exerciseImageMatch = (exercise: (typeof stoppaniExercises)[number]) => {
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
export const exerciseImages = (exercise: (typeof stoppaniExercises)[number]) => exerciseImageMatch(exercise)?.urls || [];
export const exerciseImage = (exercise: (typeof stoppaniExercises)[number]) => exerciseImages(exercise)[0];
