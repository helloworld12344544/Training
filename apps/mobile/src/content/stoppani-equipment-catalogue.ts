/**
 * Structured equipment catalogue from Jim Stoppani, "Мышцы и сила. Большая энциклопедия",
 * Эксмо, 2010, Chapter 4, pp. 31–45.
 *
 * The catalogue preserves the book's classification and terminology. Historical claims,
 * measurements and recommendations are not independently validated or endorsed.
 */
export type StoppaniEquipmentGroup =
  | "constant_resistance"
  | "variable_resistance"
  | "constant_velocity"
  | "nonstandard_or_new";

export type StoppaniEquipmentItem = {
  id: string;
  name: string;
  aliases: string[];
  group: StoppaniEquipmentGroup;
  subtype: string;
  description: string;
  sourcePages: string;
  sourceExamples?: string[];
  sourceLimitations?: string[];
  reviewStatus: "draft";
};

export const stoppaniEquipmentSource = {
  id: "stoppani-2010-equipment-ch4-p31-45",
  title: "Мышцы и сила. Большая энциклопедия",
  author: "Джим Стоппани",
  publisher: "Эксмо",
  year: 2010,
  isbn: "978-5-699-40344-8",
  sourcePages: "31–45",
  chapter: "Глава 4 — Оборудование для силовых тренировок",
  verificationStatus: "text_checked",
  note: "Извлечение сверено с текстовым слоем PDF. Иллюстрации и все размеры/исторические характеристики не проходили отдельную экспертную проверку."
} as const;

export const stoppaniEquipmentClassification = [
  {
    id: "constant-resistance",
    name: "Постоянное сопротивление",
    description: "Первая категория в книге: сопротивление создаётся массой предмета или весовым стеком и связано с преодолением силы тяжести. В эту группу автор включает свободные веса, некоторые простые тренажёры, вес тела и бытовые предметы.",
    sourcePages: "31–38"
  },
  {
    id: "variable-resistance",
    name: "Переменное сопротивление",
    description: "Категория включает управляемое и неуправляемое изменение сопротивления по ходу движения. В книге рассматриваются кулачковые и рычажные тренажёры, пружины, эластичные ленты и трубки.",
    sourcePages: "40–42"
  },
  {
    id: "constant-velocity",
    name: "Постоянная скорость",
    description: "Устройства поддерживают заданную скорость движения независимо от прикладываемой пользователем силы; автор называет их изокинетическими динамометрами.",
    sourcePages: "43"
  },
  {
    id: "nonstandard-new",
    name: "Нестандартные и новые устройства",
    description: "Отдельная группа в книге: вибрационные, электронные и компьютеризированные, пневматические, гидравлические тренажёры и гибкие мечи.",
    sourcePages: "43–45"
  }
] as const;

export const stoppaniEquipmentCatalogue: StoppaniEquipmentItem[] = [
  // Free weights and related equipment — pp. 31–34
  { id: "barbell-olympic", name: "Олимпийская штанга", aliases: ["Олимпийский гриф"], group: "constant_resistance", subtype: "free_weight", description: "Гриф для олимпийских дисков; в книге указан стандартный гриф массой 20 кг и длиной 7 футов, с насечкой в зоне хвата.", sourcePages: "31–32", reviewStatus: "draft" },
  { id: "barbell-standard", name: "Стандартная штанга", aliases: ["Штанга под стандартные диски"], group: "constant_resistance", subtype: "free_weight", description: "Штанга с секцией хвата и концами грифа диаметром около одного дюйма, предназначенная для стандартных дисков.", sourcePages: "32", reviewStatus: "draft" },
  { id: "barbell-fixed", name: "Штанга с фиксированным весом", aliases: ["Фиксированная штанга"], group: "constant_resistance", subtype: "free_weight", description: "Штанга, масса которой не изменяется.", sourcePages: "32", reviewStatus: "draft" },
  { id: "barbell-ez", name: "Изогнутая EZ-штанга", aliases: ["EZ-гриф", "W-гриф"], group: "constant_resistance", subtype: "free_weight", description: "Изогнутый гриф, позволяющий использовать положение кистей между супинированным и нейтральным хватом; автор указывает, что такая форма предназначена для уменьшения нагрузки на запястья.", sourcePages: "32", reviewStatus: "draft" },
  { id: "barbell-thick", name: "Толстый гриф", aliases: ["Толстая штанга", "Толстые гантели"], group: "constant_resistance", subtype: "free_weight", description: "Гриф или рукоятка увеличенного диаметра; в книге приведены варианты диаметром 2 и 3 дюйма.", sourcePages: "32", reviewStatus: "draft" },
  { id: "barbell-safety-squat", name: "Безопасный гриф для приседаний", aliases: ["Safety squat bar"], group: "constant_resistance", subtype: "free_weight", description: "Гриф с двумя короткими мягкими опорами, которые располагаются на плечах; атлет держится за вынесенные вперёд рукоятки.", sourcePages: "32", reviewStatus: "draft" },
  { id: "barbell-trap", name: "Трэп-гриф", aliases: ["Шестигранный гриф", "Trap bar"], group: "constant_resistance", subtype: "free_weight", description: "Гриф с ромбовидной или шестигранной центральной секцией; атлет стоит внутри и держится за боковые рукоятки.", sourcePages: "32", reviewStatus: "draft" },
  { id: "weight-plates", name: "Диски для штанги", aliases: ["Олимпийские диски", "Стандартные диски", "Обрезиненные диски"], group: "constant_resistance", subtype: "free_weight_accessory", description: "Съёмные пластины для изменения массы штанги или совместимого тренажёра. В книге отдельно перечислены олимпийские, стандартные и обрезиненные диски.", sourcePages: "32–33", reviewStatus: "draft" },
  { id: "barbell-collars", name: "Замки для грифа", aliases: ["Хомуты", "Зажимы для дисков"], group: "constant_resistance", subtype: "free_weight_accessory", description: "Фиксаторы, удерживающие диски на грифе штанги или регулируемой гантели.", sourcePages: "33", reviewStatus: "draft" },
  { id: "dumbbells", name: "Гантели", aliases: ["Неразборные гантели", "Регулируемые гантели"], group: "constant_resistance", subtype: "free_weight", description: "Короткие рукоятки с фиксированным или регулируемым набором дисков; в книге отмечены круглые и шестигранные наконечники.", sourcePages: "33", reviewStatus: "draft" },
  { id: "medicine-ball", name: "Медицинский мяч", aliases: ["Медбол"], group: "constant_resistance", subtype: "special_free_weight", description: "Тяжёлый мяч из кожи или резины; используется для бросков и имитации упражнений со штангой или гантелями.", sourcePages: "33", reviewStatus: "draft" },
  { id: "kettlebell", name: "Гиря", aliases: ["Kettlebell"], group: "constant_resistance", subtype: "special_free_weight", description: "Чугунный снаряд с массивной ручкой; автор приводит махи, рывки и взятие на грудь как распространённые варианты использования.", sourcePages: "33", reviewStatus: "draft" },
  { id: "neck-harness", name: "Сбруя для тренировки шеи", aliases: ["Шейная сбруя"], group: "constant_resistance", subtype: "special_free_weight_accessory", description: "Головная повязка с цепью, к которой крепятся диски для создания сопротивления в упражнениях для шеи.", sourcePages: "33", reviewStatus: "draft" },
  { id: "dip-belt", name: "Пояс для отягощений", aliases: ["Пояс с цепью"], group: "constant_resistance", subtype: "bodyweight_accessory", description: "Пояс с цепью для подвешивания дисков при упражнениях с весом тела, например отжиманиях и подтягиваниях.", sourcePages: "33", reviewStatus: "draft" },
  { id: "weighted-vest", name: "Жилет с отягощениями", aliases: ["Утяжелённый жилет"], group: "constant_resistance", subtype: "bodyweight_accessory", description: "Жилет с карманами для небольших грузов; в книге упоминается использование при упражнениях с весом тела, прыжках и беге.", sourcePages: "33", reviewStatus: "draft" },
  { id: "wrist-roller", name: "Ролик для запястий", aliases: ["Wrist roller"], group: "constant_resistance", subtype: "special_free_weight_accessory", description: "Рукоятка с верёвкой и подвешенным грузом; вращением рукоятки груз поднимают и опускают, тренируя сгибатели или разгибатели предплечья.", sourcePages: "33", reviewStatus: "draft" },
  { id: "arm-blaster", name: "Фиксатор рук для сгибаний", aliases: ["Arm blaster"], group: "constant_resistance", subtype: "special_free_weight_accessory", description: "Алюминиевая опора с ремнями, фиксирующая положение плеч при сгибании рук.", sourcePages: "34", reviewStatus: "draft" },

  // Benches, racks and unstable supports — pp. 34–38
  { id: "bench-flat-rack", name: "Горизонтальная скамья для жима", aliases: ["Скамья для жима лёжа"], group: "constant_resistance", subtype: "bench_and_rack", description: "Горизонтальная скамья с опорами для штанги.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-incline-rack", name: "Наклонная скамья для жима", aliases: ["Скамья для наклонного жима"], group: "constant_resistance", subtype: "bench_and_rack", description: "Скамья с наклоном; в книге указан угол 35–45 градусов и опоры для штанги.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-decline-rack", name: "Скамья для жима с обратным наклоном", aliases: ["Decline bench"], group: "constant_resistance", subtype: "bench_and_rack", description: "Скамья, в которой голова располагается ниже ног; в книге указан наклон 30–40 градусов.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-overhead", name: "Скамья для жима над головой", aliases: ["Скамья с вертикальной спинкой"], group: "constant_resistance", subtype: "bench_and_rack", description: "Сиденье с вертикальной спинкой и опорами для штанги за головой атлета.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-preacher", name: "Скамья для изолирующих сгибаний рук", aliases: ["Скамья Скотта", "Preacher bench"], group: "constant_resistance", subtype: "bench", description: "Скамья с наклонной площадкой для опоры верхних частей рук при сгибании рук со штангой.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-flat-adjustable", name: "Отдельностоящая горизонтальная скамья", aliases: ["Горизонтальная скамья"], group: "constant_resistance", subtype: "bench", description: "Нерегулируемая скамья для упражнений с гантелями сидя или лёжа.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-adjustable", name: "Скамья с регулируемым наклоном", aliases: ["Регулируемая скамья"], group: "constant_resistance", subtype: "bench", description: "Скамья, угол которой меняется от горизонтального до вертикального положения.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-decline-adjustable", name: "Скамья с регулируемым обратным наклоном", aliases: ["Регулируемая decline-скамья"], group: "constant_resistance", subtype: "bench", description: "Скамья, позволяющая расположить голову ниже ног.", sourcePages: "34", reviewStatus: "draft" },
  { id: "bench-back-support", name: "Скамья с опорой для поясницы", aliases: [], group: "constant_resistance", subtype: "bench", description: "Скамья с коротким сиденьем и низкой вертикальной опорой для поясницы; автор приводит жим над головой и трицепсовые экстензии как примеры.", sourcePages: "35", reviewStatus: "draft" },
  { id: "rack-power", name: "Силовая рама", aliases: ["Power rack"], group: "constant_resistance", subtype: "rack", description: "Четырёхстоечная конструкция с переставляемыми стопорами и страховочными стержнями для работы со штангой.", sourcePages: "35", reviewStatus: "draft" },
  { id: "rack-squat", name: "Стойка для приседаний", aliases: ["Squat rack"], group: "constant_resistance", subtype: "rack", description: "Стойка с регулируемыми опорами для штанги; отдельные модели снабжены страховочными горизонтальными балками.", sourcePages: "35", reviewStatus: "draft" },
  { id: "fitball", name: "Мяч для атлетических упражнений", aliases: ["Фитбол", "Мяч для фитнеса"], group: "constant_resistance", subtype: "unstable_support", description: "Надувной мяч, обеспечивающий катящуюся неустойчивую опору в упражнениях с отягощениями и весом тела.", sourcePages: "35", reviewStatus: "draft" },
  { id: "balance-dome", name: "Балансировочная полусфера", aliases: ["Балансировочная платформа"], group: "constant_resistance", subtype: "unstable_support", description: "Полусфера на устойчивом основании; в книге описана как неподвижная альтернатива фитболу для упражнений стоя.", sourcePages: "35", reviewStatus: "draft" },
  { id: "balance-disc", name: "Балансировочный диск", aliases: [], group: "constant_resistance", subtype: "unstable_support", description: "Небольшой диск из мягкой пластмассы, на котором можно стоять или сидеть.", sourcePages: "35", reviewStatus: "draft" },
  { id: "balance-board", name: "Балансировочная доска", aliases: [], group: "constant_resistance", subtype: "unstable_support", description: "Деревянное основание с закруглённым дном, которое качается при изменении положения тела.", sourcePages: "35–36", reviewStatus: "draft" },
  { id: "vertical-bench", name: "Вертикальная скамья для подъёмов ног", aliases: ["Вертикальная скамья"], group: "constant_resistance", subtype: "bodyweight_station", description: "Вертикальная опора с подушками для предплечий и спины, позволяющая выполнять упражнения в висе с опорой.", sourcePages: "38", reviewStatus: "draft" },
  { id: "back-extension-bench", name: "Скамья для разгибания спины", aliases: ["Гиперэкстензионная скамья"], group: "constant_resistance", subtype: "bodyweight_station", description: "Высокая короткая скамья с опорами для ног, используемая для разгибания спины.", sourcePages: "38", reviewStatus: "draft" },

  { id: "atlas-stones", name: "Камни Атласа", aliases: ["Atlas stones"], group: "constant_resistance", subtype: "strongman_implement", description: "Тяжёлые каменные или бетонные шары, которые на соревнованиях поднимают с земли и устанавливают на платформы.", sourcePages: "36", reviewStatus: "draft" },
  { id: "strongman-log", name: "Снаряд-бревно для силового экстрима", aliases: ["Strongman log"], group: "constant_resistance", subtype: "strongman_implement", description: "Тяжёлый цилиндрический снаряд с рукоятками; в книге описаны варианты с возможностью добавлять диски.", sourcePages: "36", reviewStatus: "draft" },
  { id: "tractor-tire", name: "Тракторная покрышка", aliases: ["Шина для флипа"], group: "constant_resistance", subtype: "strongman_implement", description: "Крупная покрышка, которую используют в соревнованиях по силовому экстриму для переворачивания или броска.", sourcePages: "36", reviewStatus: "draft" },
  { id: "chain-loading", name: "Тренировочные цепи", aliases: ["Цепи для штанги"], group: "variable_resistance", subtype: "variable_loading_accessory", description: "Цепи, прикрепляемые к грифу; по мере подъёма звенья отрываются от пола, и нагрузка постепенно увеличивается.", sourcePages: "37", reviewStatus: "draft" },
  { id: "keg", name: "Пивной бочонок", aliases: ["Кег"], group: "constant_resistance", subtype: "strongman_implement", description: "Неудобный предмет с ручками и неравномерно распределённой массой, приводимый в книге как снаряд для функциональной силовой работы.", sourcePages: "37", reviewStatus: "draft" },
  { id: "household-objects", name: "Бытовые предметы в качестве отягощений", aliases: ["Канистры", "Консервные банки", "Ведро с водой"], group: "constant_resistance", subtype: "improvised_load", description: "Обычные тяжёлые предметы, используемые вместо стандартных свободных весов; автор отмечает неудобство хвата и неравномерное распределение массы.", sourcePages: "36–37", reviewStatus: "draft" },
  { id: "bodyweight", name: "Вес собственного тела", aliases: ["Упражнения с собственным весом"], group: "constant_resistance", subtype: "bodyweight_resistance", description: "Масса тела используется как сопротивление в отжиманиях, подтягиваниях, отжиманиях на брусьях, приседаниях без отягощения и сгибаниях туловища.", sourcePages: "37", reviewStatus: "draft" },
  { id: "partner-resistance", name: "Вес тела партнёра", aliases: ["Парное сопротивление"], group: "constant_resistance", subtype: "partner_resistance", description: "Масса партнёра используется как внешнее сопротивление в тягах, жимах лёжа и приседаниях.", sourcePages: "37", reviewStatus: "draft" },
  { id: "pull-up-bar", name: "Перекладина", aliases: ["Турник"], group: "constant_resistance", subtype: "bodyweight_station", description: "Горизонтальный стержень на стойках, стене, в дверном проёме или на силовом тренажёре для упражнений с весом тела.", sourcePages: "37", reviewStatus: "draft" },
  { id: "parallel-bars", name: "Брусья", aliases: ["Параллельные брусья"], group: "constant_resistance", subtype: "bodyweight_station", description: "Параллельные опоры для отжиманий и упражнений с подъёмом ног; отдельные модели позволяют менять ширину хвата.", sourcePages: "37", reviewStatus: "draft" },

  // Linear and cable machines — pp. 38–40
  { id: "smith-machine", name: "Тренажёр Смита", aliases: ["Машина Смита"], group: "constant_resistance", subtype: "linear_machine", description: "Штанга, движущаяся по двум вертикальным направляющим, с несколькими положениями замков безопасности.", sourcePages: "38", reviewStatus: "draft" },
  { id: "leg-press-machine", name: "Тренажёр для жима ногами", aliases: ["Жим ногами"], group: "constant_resistance", subtype: "linear_machine", description: "Салазки движутся по двум направляющим; в книге описана модель с направляющими под углом 45 градусов и страховочным замком.", sourcePages: "38", reviewStatus: "draft" },
  { id: "hack-squat-machine", name: "Тренажёр для гакк-приседаний", aliases: ["Гакк-машина"], group: "constant_resistance", subtype: "linear_machine", description: "Подвижные салазки с опорами для спины и плеч движутся по наклонным направляющим; в книге указан диапазон угла 50–80 градусов.", sourcePages: "38", reviewStatus: "draft" },
  { id: "cable-machine", name: "Тросовый тренажёр с весовым стеком", aliases: ["Блочный тренажёр", "Cable machine"], group: "constant_resistance", subtype: "cable_machine", description: "Система тросов и блоков поднимает весовой стек; блоки меняют направление тяги, позволяя прикладывать усилие в разных направлениях.", sourcePages: "39", reviewStatus: "draft" },
  { id: "cable-carabiner", name: "Карабин для троса", aliases: [], group: "constant_resistance", subtype: "cable_attachment", description: "Фиксатор для присоединения рукояток к тросу.", sourcePages: "39", reviewStatus: "draft" },
  { id: "cable-lat-bar", name: "Широкая тяга для верхнего блока", aliases: ["Тяга-гриф для широчайших"], group: "constant_resistance", subtype: "cable_attachment", description: "Длинная рукоятка с загнутыми концами, преимущественно для тяги вниз.", sourcePages: "39", reviewStatus: "draft" },
  { id: "cable-neutral-grip", name: "Рукоятка для тяги нейтральным хватом", aliases: ["Тяга-гриф с нейтральным хватом"], group: "constant_resistance", subtype: "cable_attachment", description: "Рукоятка с перпендикулярными ручками на концах для нейтрального хвата.", sourcePages: "39", reviewStatus: "draft" },
  { id: "cable-ez-bar", name: "Изогнутая EZ-рукоятка для троса", aliases: ["EZ-гриф для блока"], group: "constant_resistance", subtype: "cable_attachment", description: "Изогнутая рукоятка с вращающейся втулкой; в книге указаны сгибания рук и трицепсовый жим вниз.", sourcePages: "39", reviewStatus: "draft" },
  { id: "cable-short-straight-bar", name: "Короткая прямая рукоятка для троса", aliases: ["Короткая прямая тяга"], group: "constant_resistance", subtype: "cable_attachment", description: "Короткий прямой гриф с вращающейся втулкой для разных упражнений на блоке.", sourcePages: "39", reviewStatus: "draft" },
  { id: "cable-parallel-grip", name: "Двойная рукоятка с параллельным хватом", aliases: ["Узкая параллельная рукоятка"], group: "constant_resistance", subtype: "cable_attachment", description: "Две параллельные рукоятки, предназначенные преимущественно для тяги вниз узким хватом.", sourcePages: "40", reviewStatus: "draft" },
  { id: "cable-v-bar", name: "Длинная универсальная V-образная рукоятка", aliases: ["V-образная тяга"], group: "constant_resistance", subtype: "cable_attachment", description: "Рукоятка с длинными ручками, которую автор связывает с уменьшением нагрузки на запястья при тяжёлом трицепсовом жиме вниз.", sourcePages: "40", reviewStatus: "draft" },
  { id: "cable-d-handle", name: "Одиночная D-образная рукоятка", aliases: ["D-образная ручка"], group: "constant_resistance", subtype: "cable_attachment", description: "Рукоятка для односторонних упражнений на тросовом тренажёре.", sourcePages: "40", reviewStatus: "draft" },
  { id: "cable-triceps-handle", name: "Рукоятка для трицепсового жима", aliases: [], group: "constant_resistance", subtype: "cable_attachment", description: "V- или U-образная рукоятка, которую автор преимущественно относит к трицепсовому жиму.", sourcePages: "40", reviewStatus: "draft" },
  { id: "cable-rope", name: "Канатная рукоятка для троса", aliases: ["Мягкая тяга-канат"], group: "constant_resistance", subtype: "cable_attachment", description: "Толстый канат с металлической втулкой для различных упражнений на блоке.", sourcePages: "40", reviewStatus: "draft" },
  { id: "cable-ankle-strap", name: "Манжета на лодыжку для троса", aliases: ["Ремень на лодыжку"], group: "constant_resistance", subtype: "cable_attachment", description: "Манжета, присоединяемая к тросу для упражнений ногами.", sourcePages: "40", reviewStatus: "draft" },

  // Variable resistance — pp. 40–42
  { id: "cam-machine", name: "Кулачковый тренажёр", aliases: ["Секторный тренажёр"], group: "variable_resistance", subtype: "cam_machine", description: "Кулачок меняет эффективное плечо и сопротивление по траектории. Автор описывает три формы кривой: восходящую и нисходящую, восходящую, нисходящую.", sourcePages: "40–41", sourceExamples: ["Cybex", "Body Masters", "Maxicam", "Nautilus", "Paramount"], reviewStatus: "draft" },
  { id: "lever-machine", name: "Рычажный тренажёр", aliases: ["Тренажёр с противовесом"], group: "variable_resistance", subtype: "lever_machine", description: "Рычаги и противовесы меняют сопротивление по траектории; в книге упоминаются модели с дисками и со стеком.", sourcePages: "41", sourceExamples: ["Hammer Strength"], reviewStatus: "draft" },
  { id: "spring-resistance", name: "Пружинное сопротивление", aliases: ["Пружинный эспандер"], group: "variable_resistance", subtype: "elastic_resistance", description: "Сопротивление пружины возрастает по мере её деформации и уменьшается при возвращении к исходной форме.", sourcePages: "41–42", sourceExamples: ["Bull Worker", "Chest Expander", "Grip Master"], reviewStatus: "draft" },
  { id: "elastic-band", name: "Эластичная лента или трубка", aliases: ["Резиновая лента", "Эспандер-лента"], group: "variable_resistance", subtype: "elastic_resistance", description: "Сопротивление создаётся растяжением материала и возрастает по мере увеличения длины. В таблице 4.1 приведены цветовые категории сопротивления; они относятся к описанию книги и не являются универсальным стандартом производителей.", sourcePages: "42", sourceLimitations: ["В книге указано ограничение растяжения до 100% удлинения; это историческое указание источника, его применимость нужно сверять с инструкцией конкретного изделия."], reviewStatus: "draft" },

  // Constant velocity and nonstandard devices — pp. 43–45
  { id: "isokinetic-dynamometer", name: "Изокинетический динамометр", aliases: ["Изокинетический тренажёр"], group: "constant_velocity", subtype: "isokinetic_device", description: "Компьютеризированное устройство, поддерживающее заданную скорость движения и измеряющее приложенную силу. В книге отмечены ограничения по типам движений и доступности.", sourcePages: "43", sourceLimitations: ["По описанию автора, такие устройства преимущественно используются в лабораториях и клиниках; доступны главным образом угловые движения в отдельных суставах."], reviewStatus: "draft" },
  { id: "vibration-platform", name: "Вибрационный тренажёр", aliases: ["Виброплатформа"], group: "nonstandard_or_new", subtype: "vibration_device", description: "Устройство, передающее механическую вибрацию телу; пользователь может менять частоту и амплитуду. В книге приведены исследования и авторские предположения о влиянии на силу, мощность и гормональные показатели.", sourcePages: "43", sourceLimitations: ["Утверждения о гормональных эффектах и приросте силы в издании 2010 года не являются проверенной современной рекомендацией MUSCLE MAP."], reviewStatus: "draft" },
  { id: "electronic-resistance-machine", name: "Электронный тренажёр с управляемым сопротивлением", aliases: ["Компьютеризированный резистивный тренажёр"], group: "nonstandard_or_new", subtype: "electronic_resistance", description: "Сопротивление создаётся системой ремней и шестерён, связанной с двигателем, и может программно изменяться по ходу движения.", sourcePages: "43–44", reviewStatus: "draft" },
  { id: "pneumatic-machine", name: "Пневматический тренажёр", aliases: [], group: "nonstandard_or_new", subtype: "pneumatic_resistance", description: "Сопротивление создаётся компрессором; автор отмечает возможность регулировать его во время движения.", sourcePages: "44", sourceLimitations: ["В книге указаны ограничения по фиксированной плоскости движения, стоимости и требованиям к размещению компрессора и шлангов."], reviewStatus: "draft" },
  { id: "hydraulic-machine", name: "Гидравлический тренажёр", aliases: [], group: "nonstandard_or_new", subtype: "hydraulic_resistance", description: "Рычаг соединён с гидравлическим поршнем, движущимся в заполненной маслом камере. По описанию автора, сопротивление создаётся в концентрической фазе.", sourcePages: "44", reviewStatus: "draft" },
  { id: "flexible-mace", name: "Гибкий меч", aliases: ["Flexi-bar"], group: "nonstandard_or_new", subtype: "inertial_oscillation_device", description: "Гибкий стержень из стекловолокна, который пользователь приводит в колебание и удерживает; автор описывает нагрузку от инерционных колебаний.", sourcePages: "44–45", sourceLimitations: ["В книге заявлено преимущественное воздействие на верхнюю часть тела и мышцы «ядра»; это описание автора, а не независимая оценка эффективности."], reviewStatus: "draft" }
];

export const stoppaniEquipmentCatalogueAudit = {
  totalItems: stoppaniEquipmentCatalogue.length,
  sourcePageRange: "31–45",
  groups: {
    constantResistance: stoppaniEquipmentCatalogue.filter(x => x.group === "constant_resistance").length,
    variableResistance: stoppaniEquipmentCatalogue.filter(x => x.group === "variable_resistance").length,
    constantVelocity: stoppaniEquipmentCatalogue.filter(x => x.group === "constant_velocity").length,
    nonstandardOrNew: stoppaniEquipmentCatalogue.filter(x => x.group === "nonstandard_or_new").length
  },
  editorialStatus: "draft",
  note: "Включает оборудование и аксессуары, перечисленные в главе 4; не является современной сравнительной оценкой тренажёров."
} as const;


/**
 * Legacy IDs from stoppani-hypertrophy-programs.ts mapped to this chapter-level registry.
 * Keep old exports for compatibility; new consumers should use stoppaniEquipmentCatalogue.
 */
export const stoppaniLegacyEquipmentIdMap = {
  "cam-based-machines": "cam-machine",
  "lever-machines": "lever-machine",
  "springs": "spring-resistance",
  "elastic-bands": "elastic-band",
  "isokinetic-dynamometers": "isokinetic-dynamometer",
  "vibration-platforms": "vibration-platform",
  "electronic-resistance": "electronic-resistance-machine",
  "pneumatic-resistance": "pneumatic-machine",
  "hydraulic-resistance": "hydraulic-machine",
  "flexible-mace": "flexible-mace"
} as const;
