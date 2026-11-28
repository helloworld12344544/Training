import type { ContentSourceReference, ExerciseContent } from "../../../../packages/shared-types/src";

/**
 * Source-derived starter content from Jim Stoppani, "Мышцы и сила. Большая энциклопедия".
 * Chapter 20: calf muscles, printed/PDF pages 367–372.
 *
 * This is an editorial draft: exercise descriptions were extracted from page text.
 * Illustrations and all equipment-specific setup details still require visual review.
 */
export const stoppaniCalfSource: ContentSourceReference = {
  id: "stoppani-2010-calf-ch20",
  title: "Мышцы и сила. Большая энциклопедия",
  authors: ["Джим Стоппани"],
  publisher: "Эксмо",
  edition: "Русское издание",
  publicationYear: 2010,
  identifier: "ISBN 978-5-699-40344-8",
  sourceType: "textbook",
  locator: {
    page: "367–372",
    chapter: "Глава 20 — Икроножные мышцы",
    section: "Упражнения для икроножных мышц и камбаловидных мышц"
  },
  verificationStatus: "partially_checked",
  rightsNotes: "Оригинальные краткие формулировки MUSCLE MAP; не воспроизводить текст или иллюстрации книги."
};

const sourceId = stoppaniCalfSource.id;

export const stoppaniCalfExercises: ExerciseContent[] = [
  {
    id: "standing-calf-raise-machine",
    name: "Подъём на носки стоя в тренажёре",
    aliases: ["Standing calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Тренажёр для икроножных мышц"],
    difficulty: "beginner",
    summary: {
      simple: "Поднимай пятки, опираясь на носки, затем медленно опускай их.",
      practical: "Вариант упражнения для икроножных мышц с опорой плеч на подкладки тренажёра.",
      scientific: "В главе упражнение помещено в категорию для икроножных мышц."
    },
    setupSteps: [
      "Поставь носки на край платформы.",
      "Упрись плечами в подкладки тренажёра.",
      "Выпрями ноги и опусти пятки ниже уровня платформы."
    ],
    executionSteps: [
      "Поднимись на носках как можно выше.",
      "Задержись в верхнем положении на секунду, напрягая икроножные мышцы.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "gastrocnemius", role: "primary_mover", notes: "Книга относит упражнение к категории упражнений для икроножных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["standing-calf-raise-smith", "leg-press-calf-raise", "donkey-calf-raise"],
    limitations: ["Требуется подходящий тренажёр.", "Иллюстрацию и точную настройку тренажёра необходимо проверить отдельно."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "standing-calf-raise-smith",
    name: "Подъём на носки стоя в тренажёре Смита",
    aliases: ["Smith machine standing calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Тренажёр Смита"],
    difficulty: "intermediate",
    summary: {
      simple: "Со штангой на плечах поднимайся на носки и опускай пятки.",
      practical: "Книга описывает движение в тренажёре Смита с грифом на плечах и трапециевидных мышцах.",
      scientific: "В главе упражнение отнесено к упражнениям для икроножных мышц."
    },
    setupSteps: [
      "Встань под гриф тренажёра Смита.",
      "Возьми гриф хватом сверху примерно на ширине плеч.",
      "Освободи стопоры и расположи гриф на плечах и трапециевидных мышцах."
    ],
    executionSteps: [
      "Поднимись на носках как можно выше.",
      "Задержись на секунду в верхней точке.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "gastrocnemius", role: "primary_mover", notes: "Категория упражнения в главе — для икроножных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["standing-calf-raise-machine", "standing-calf-raise-power-rack"],
    limitations: ["Требуется тренажёр Смит.", "Нужна отдельная проверка безопасной настройки и страховочных ограничителей."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "standing-calf-raise-power-rack",
    name: "Подъём на носки стоя в силовой раме",
    aliases: ["Power rack standing calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Штанга", "Силовая рама"],
    difficulty: "intermediate",
    summary: {
      simple: "Поднимай пятки, удерживая штангу на плечах внутри силовой рамы.",
      practical: "Гриф устанавливается в раме немного ниже уровня плеч; движение выполняется на носках.",
      scientific: "Книга включает вариант в категорию упражнений для икроножных мышц."
    },
    setupSteps: [
      "Установи штангу в силовой раме немного ниже уровня плеч.",
      "Возьмись за гриф хватом сверху на ширине плеч.",
      "Приподними штангу на плечи и трапециевидные мышцы."
    ],
    executionSteps: [
      "Поднимись на носках как можно выше; гриф скользит вдоль стоек рамы.",
      "Задержись на секунду в верхнем положении.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "gastrocnemius", role: "primary_mover", notes: "Категория упражнения в главе — для икроножных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["standing-calf-raise-smith", "standing-calf-raise-machine"],
    limitations: ["Требуется силовая рама и корректно выставленные ограничители.", "Проверить требования к страховке перед публикацией."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "leg-press-calf-raise",
    name: "Подъём на носки в жиме ногами",
    aliases: ["Leg press calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Тренажёр для жима ногами"],
    difficulty: "intermediate",
    summary: {
      simple: "Удерживая ноги на платформе тренажёра, поднимай и опускай пятки.",
      practical: "Книга предлагает расположить стопы так, чтобы пятки находились ниже опоры, а движение выполнять за счёт подъёма на носки.",
      scientific: "Упражнение находится в категории для икроножных мышц."
    },
    setupSteps: [
      "Сядь в тренажёр для жима ногами.",
      "Поставь стопы на нижнюю часть платформы так, чтобы пятки свисали ниже неё.",
      "Выпрями ноги и отведи носки к голеням, растягивая икроножные мышцы.",
      "Освободи платформу от стопоров, но не отстёгивай страховочные фиксаторы."
    ],
    executionSteps: [
      "Подними платформу, отталкивая её носками.",
      "Задержись на секунду в верхнем положении.",
      "Вернись в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "gastrocnemius", role: "primary_mover", notes: "Категория упражнения в главе — для икроножных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["standing-calf-raise-machine", "donkey-calf-raise"],
    limitations: ["Необходимо отдельно проверить совместимость конкретной модели жимового тренажёра и страховочных фиксаторов."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "donkey-calf-raise",
    name: "Подъём на носки «осликом»",
    aliases: ["Donkey calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Специальный тренажёр для подъёма на носки"],
    difficulty: "intermediate",
    summary: {
      simple: "Наклони корпус вперёд и поднимайся на носках под сопротивлением тренажёра.",
      practical: "В описании книги туловище расположено примерно параллельно полу, предплечья опираются на подушку, а поясница — под опорную подушку.",
      scientific: "Книга относит упражнение к категории для икроножных мышц."
    },
    setupSteps: [
      "Встань на платформу специального тренажёра.",
      "Наклони туловище так, чтобы оно располагалось параллельно полу.",
      "Поставь предплечья на опорную подушку и расположи подушку для спины на пояснице.",
      "Опусти пятки для растяжения икроножных мышц."
    ],
    executionSteps: [
      "Поднимись на носках, поднимая опорную подушку.",
      "Задержись на секунду в верхнем положении.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "gastrocnemius", role: "primary_mover", notes: "Категория упражнения в главе — для икроножных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["standing-calf-raise-machine", "leg-press-calf-raise"],
    limitations: ["Требуется специальный тренажёр.", "Иллюстрацию и положение опор необходимо сверить визуально."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "seated-calf-raise-machine",
    name: "Подъём на носки сидя в тренажёре",
    aliases: ["Seated calf raise machine"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Тренажёр для подъёма на носки сидя"],
    difficulty: "beginner",
    summary: {
      simple: "Сидя, поднимай пятки, опираясь носками на платформу.",
      practical: "Книга относит этот вариант к упражнениям для камбаловидных мышц.",
      scientific: "Это классификация внутри главы Стоппани; она не заменяет отдельную биомеханическую проверку."
    },
    setupSteps: [
      "Сядь в тренажёр и поставь носки на платформу, оставив пятки за её краем.",
      "Расположи подушки на коленях и освободи вес.",
      "Опусти пятки, чтобы растянуть мышцы голени."
    ],
    executionSteps: [
      "Подними пятки как можно выше, упираясь носками в платформу.",
      "Задержись на секунду в верхней точке.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "soleus", role: "primary_mover", notes: "Книга помещает упражнение в раздел для камбаловидных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["seated-calf-raise-dumbbells", "seated-calf-raise-power-rack"],
    limitations: ["Требуется специальный тренажёр."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "seated-calf-raise-dumbbells",
    name: "Подъём на носки сидя с гантелями",
    aliases: ["Dumbbell seated calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Горизонтальная скамья", "Две гантели", "Платформа или устойчивый блок"],
    difficulty: "beginner",
    summary: {
      simple: "Сидя на скамье с гантелями на коленях, поднимай пятки.",
      practical: "В книге описана постановка стоп на платформу или блок и удержание гантелей на коленях.",
      scientific: "Книга включает вариант в категорию упражнений для камбаловидных мышц."
    },
    setupSteps: [
      "Сядь на горизонтальную скамью, поставив ноги примерно на ширине бёдер.",
      "Поставь стопы на платформу или блок перед собой.",
      "Положи по гантели на каждое колено и придерживай их руками.",
      "Опусти пятки ниже опоры."
    ],
    executionSteps: [
      "Подними пятки, упираясь носками в платформу.",
      "Задержись на секунду в верхнем положении.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "soleus", role: "primary_mover", notes: "Книга помещает упражнение в раздел для камбаловидных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["seated-calf-raise-machine", "seated-calf-raise-power-rack"],
    limitations: ["Платформа или блок должны быть устойчивыми; отдельная проверка безопасности оборудования требуется."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  },
  {
    id: "seated-calf-raise-power-rack",
    name: "Подъём на носки сидя в силовой раме",
    aliases: ["Power rack seated calf raise"],
    category: "strength",
    movementPattern: "Подошвенное сгибание голеностопа",
    equipment: ["Горизонтальная скамья", "Силовая рама", "Штанга", "Платформа или блок"],
    difficulty: "advanced",
    summary: {
      simple: "Сидя со штангой на бёдрах, поднимай пятки на опоре.",
      practical: "Книга описывает вариант со скамьёй и платформой внутри силовой рамы; гриф располагается на бёдрах.",
      scientific: "Книга относит этот вариант к упражнениям для камбаловидных мышц."
    },
    setupSteps: [
      "Поставь горизонтальную скамью в силовую раму.",
      "Установи платформу или блок перед скамьёй.",
      "Выставь стопоры так, чтобы гриф находился на уровне коленей или немного ниже в положении сидя.",
      "Сядь и положи гриф на бёдра; подушечки пальцев поставь на платформу, пятки оставь на полу."
    ],
    executionSteps: [
      "Подними пятки, упираясь носками в платформу.",
      "Задержись на секунду в верхней точке.",
      "Опусти пятки в исходное положение."
    ],
    commonErrors: [],
    muscleInvolvement: [
      { muscleId: "soleus", role: "primary_mover", notes: "Книга помещает упражнение в раздел для камбаловидных мышц.", sourceIds: [sourceId] }
    ],
    regressions: [],
    progressions: [],
    alternatives: ["seated-calf-raise-machine", "seated-calf-raise-dumbbells"],
    limitations: ["Требуется точная настройка силовой рамы и ограничителей.", "Не публиковать как инструкцию для самостоятельного выполнения до отдельной проверки безопасности."],
    sourceIds: [sourceId],
    reviewStatus: "draft",
    contentVersion: 1
  }
];
