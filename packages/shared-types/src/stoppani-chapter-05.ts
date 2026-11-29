import type { TrainingSplit } from "./index.js";

/**
 * High-level split taxonomy summarized from Jim Stoppani, chapter 5.
 * These are source examples for education, not personalized training plans.
 * Historical programming claims require a separate contemporary evidence review.
 */
const stoppaniSource = {
  sourceId: "stoppani-muscle-strength-2010",
  title: "Мышцы и сила: большая энциклопедия",
  authorOrOrganization: "Джим Стоппани",
  edition: "Эксмо, 2010",
  publicationYear: 2010,
  printedPage: 47,
  pdfPage: 47,
  extractionQuality: "text",
  reviewNotes:
    "Chapter 5, pp. 47–82. First-pass source extraction; tables and pages 64–77 still require image-by-image verification.",
} as const;

export const stoppaniChapter05Splits: TrainingSplit[] = [
  {
    id: "stoppani-ch05-full-body",
    name: "Тренировка всего тела",
    description:
      "Основные мышечные группы тренируются в рамках одной сессии; автор описывает этот вариант как базовый для начального этапа и для более частой практики.",
    trainingDaysPerWeek: 3,
    muscleGroupDistribution: [
      {
        dayLabel: "Каждая тренировка",
        muscleGroups: [
          "chest",
          "shoulders",
          "back",
          "quadriceps",
          "hamstrings",
          "biceps",
          "triceps",
          "forearms",
          "calves",
          "abdominals",
        ],
        notes:
          "В таблицах 5.1–5.2 приведены примеры упражнений и подходов; не переносить их как универсальную программу.",
      },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 47, pdfPage: 47, sectionOrFigure: "Тренировка всего тела; таблицы 5.1–5.2" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
  {
    id: "stoppani-ch05-upper-lower",
    name: "Верхняя / нижняя части тела",
    description:
      "Тело разделяется на верхние и нижние мышечные группы; частота зависит от числа тренировочных дней и восстановления.",
    trainingDaysPerWeek: 4,
    muscleGroupDistribution: [
      { dayLabel: "Верх", muscleGroups: ["chest", "back", "shoulders", "trapezius", "biceps", "triceps"] },
      { dayLabel: "Низ", muscleGroups: ["quadriceps", "hamstrings", "calves", "abdominals"] },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 48, pdfPage: 48, sectionOrFigure: "Тренировка верхней и нижней частей тела; таблица 5.3" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
  {
    id: "stoppani-ch05-two-day",
    name: "Двухдневный сплит",
    description:
      "Две разные тренировки чередуют группы верхней части тела и ноги; в примере руки объединяются с тренировкой ног.",
    trainingDaysPerWeek: 4,
    muscleGroupDistribution: [
      { dayLabel: "Тренировка A", muscleGroups: ["chest", "back", "shoulders", "trapezius", "abdominals"] },
      { dayLabel: "Тренировка B", muscleGroups: ["quadriceps", "hamstrings", "calves", "biceps", "triceps"] },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 49, pdfPage: 49, sectionOrFigure: "Двухдневный сплит; таблица 5.4" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
  {
    id: "stoppani-ch05-three-day",
    name: "Трёхдневный сплит",
    description:
      "Мышечные группы распределяются между тремя раздельными тренировками; автор приводит несколько вариантов сочетания групп.",
    trainingDaysPerWeek: 3,
    muscleGroupDistribution: [
      { dayLabel: "Ноги", muscleGroups: ["quadriceps", "hamstrings", "calves"] },
      { dayLabel: "Толкающие движения", muscleGroups: ["chest", "shoulders", "triceps"] },
      { dayLabel: "Тяговые движения", muscleGroups: ["back", "biceps"] },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 52, pdfPage: 52, sectionOrFigure: "Трёхдневный сплит; таблица 5.5" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
  {
    id: "stoppani-ch05-four-day",
    name: "Четырёхдневный сплит",
    description:
      "Четыре тренировочных дня позволяют разделить большие и вспомогательные группы либо объединять противоположные группы.",
    trainingDaysPerWeek: 4,
    muscleGroupDistribution: [
      { dayLabel: "Понедельник", muscleGroups: ["chest", "triceps", "abdominals"] },
      { dayLabel: "Вторник", muscleGroups: ["quadriceps", "hamstrings", "calves"] },
      { dayLabel: "Четверг", muscleGroups: ["shoulders", "trapezius", "abdominals"] },
      { dayLabel: "Пятница", muscleGroups: ["back", "biceps", "forearms"] },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 53, pdfPage: 53, sectionOrFigure: "Четырёхдневный сплит; таблицы 5.6–5.7" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
  {
    id: "stoppani-ch05-five-day",
    name: "Пятидневный сплит",
    description:
      "Большинство крупных мышечных групп получает отдельный тренировочный день; руки могут быть объединены в один день.",
    trainingDaysPerWeek: 5,
    muscleGroupDistribution: [
      { dayLabel: "Понедельник", muscleGroups: ["chest", "abdominals"] },
      { dayLabel: "Вторник", muscleGroups: ["quadriceps", "hamstrings", "calves"] },
      { dayLabel: "Среда", muscleGroups: ["back"] },
      { dayLabel: "Четверг", muscleGroups: ["shoulders", "trapezius", "abdominals"] },
      { dayLabel: "Пятница", muscleGroups: ["triceps", "biceps", "forearms"] },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 56, pdfPage: 56, sectionOrFigure: "Пятидневный сплит; таблица 5.8" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
  {
    id: "stoppani-ch05-two-a-day",
    name: "Две тренировки в день",
    description:
      "Продвинутый вариант с двумя отдельными сессиями в день; пример разделяет группы между утренней и вечерней тренировкой.",
    trainingDaysPerWeek: 5,
    sessionsPerDay: 2,
    muscleGroupDistribution: [
      { dayLabel: "Утро", muscleGroups: ["chest", "quadriceps", "shoulders", "back"] },
      { dayLabel: "Вечер", muscleGroups: ["triceps", "abdominals", "hamstrings", "calves", "trapezius", "biceps", "forearms"] },
    ],
    sourceReferences: [{ ...stoppaniSource, printedPage: 56, pdfPage: 56, sectionOrFigure: "Сплит с двумя тренировками в день; таблица 5.9" }],
    isExampleFromSource: true,
    reviewStatus: "source_checked",
  },
];
