/**
 * Stable anatomical structure identifiers for the MUSCLE MAP prototype.
 * Functional summaries are editorial orientation, not clinical or coaching advice.
 * Region keys are future 3D mapping targets, not existing mesh identifiers.
 */
export type AnatomyMuscle = {id:string;name:string;region:string;functionSummary:string;regionKey:string;meshBindingStatus:"planned_no_3d_mesh_yet";reviewStatus:"anatomy_reference_review_required"};
export const anatomyMuscles:AnatomyMuscle[]=[
  {
    "id": "pectoralis_major_clavicular",
    "name": "Большая грудная — ключичная часть",
    "region": "chest",
    "functionSummary": "Горизонтальное приведение плеча; верхние волокна могут участвовать в сгибании плеча.",
    "regionKey": "chest_pectoralis_major_clavicular",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "pectoralis_major_sternocostal",
    "name": "Большая грудная — грудино-рёберная часть",
    "region": "chest",
    "functionSummary": "Горизонтальное приведение и приведение плеча; вклад зависит от угла и траектории.",
    "regionKey": "chest_pectoralis_major_sternocostal",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "deltoid_anterior",
    "name": "Дельтовидная — передняя часть",
    "region": "shoulder",
    "functionSummary": "Сгибание и внутреннее вращение плеча; участие в горизонтальном приведении.",
    "regionKey": "shoulder_deltoid_anterior",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "deltoid_middle",
    "name": "Дельтовидная — средняя часть",
    "region": "shoulder",
    "functionSummary": "Отведение плеча; вклад зависит от плоскости движения.",
    "regionKey": "shoulder_deltoid_middle",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "deltoid_posterior",
    "name": "Дельтовидная — задняя часть",
    "region": "shoulder",
    "functionSummary": "Разгибание и горизонтальное отведение плеча; наружное вращение может сопровождать движение.",
    "regionKey": "shoulder_deltoid_posterior",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "triceps_long_head",
    "name": "Трёхглавая мышца плеча — длинная головка",
    "region": "arm",
    "functionSummary": "Разгибание локтя; пересекает плечевой сустав и может участвовать в разгибании/приведении плеча.",
    "regionKey": "arm_triceps_long",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "triceps_lateral_head",
    "name": "Трёхглавая мышца плеча — латеральная головка",
    "region": "arm",
    "functionSummary": "Разгибание локтя.",
    "regionKey": "arm_triceps_lateral",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "triceps_medial_head",
    "name": "Трёхглавая мышца плеча — медиальная головка",
    "region": "arm",
    "functionSummary": "Разгибание локтя; активна в широком диапазоне усилий.",
    "regionKey": "arm_triceps_medial",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "biceps_long_head",
    "name": "Двуглавая мышца плеча — длинная головка",
    "region": "arm",
    "functionSummary": "Сгибание локтя и супинация предплечья; пересекает плечевой сустав.",
    "regionKey": "arm_biceps_long",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "biceps_short_head",
    "name": "Двуглавая мышца плеча — короткая головка",
    "region": "arm",
    "functionSummary": "Сгибание локтя и супинация предплечья; участвует в движениях плеча.",
    "regionKey": "arm_biceps_short",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "brachialis",
    "name": "Плечевая мышца",
    "region": "arm",
    "functionSummary": "Сгибание локтя независимо от положения пронации/супинации.",
    "regionKey": "arm_brachialis",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "brachioradialis",
    "name": "Плечелучевая мышца",
    "region": "forearm",
    "functionSummary": "Сгибание локтя, особенно при нейтральном положении предплечья.",
    "regionKey": "forearm_brachioradialis",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "trapezius_upper",
    "name": "Трапециевидная — верхняя часть",
    "region": "back",
    "functionSummary": "Подъём и вращение лопатки вверх; стабилизация плечевого пояса.",
    "regionKey": "back_trapezius_upper",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "trapezius_middle",
    "name": "Трапециевидная — средняя часть",
    "region": "back",
    "functionSummary": "Ретракция и стабилизация лопатки.",
    "regionKey": "back_trapezius_middle",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "trapezius_lower",
    "name": "Трапециевидная — нижняя часть",
    "region": "back",
    "functionSummary": "Депрессия и вращение лопатки вверх; стабилизация.",
    "regionKey": "back_trapezius_lower",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "latissimus_dorsi",
    "name": "Широчайшая мышца спины",
    "region": "back",
    "functionSummary": "Разгибание, приведение и внутреннее вращение плеча.",
    "regionKey": "back_latissimus_dorsi",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "rhomboids",
    "name": "Ромбовидные мышцы",
    "region": "back",
    "functionSummary": "Ретракция и вращение лопатки вниз; стабилизация её положения.",
    "regionKey": "back_rhomboids",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "serratus_anterior",
    "name": "Передняя зубчатая мышца",
    "region": "torso",
    "functionSummary": "Протракция и вращение лопатки вверх; удержание лопатки у грудной клетки.",
    "regionKey": "torso_serratus_anterior",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "rotator_cuff",
    "name": "Вращательная манжета плеча — группа",
    "region": "shoulder",
    "functionSummary": "Центрация головки плечевой кости и контроль вращения; группа включает четыре мышцы.",
    "regionKey": "shoulder_rotator_cuff",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "erector_spinae",
    "name": "Разгибатели позвоночника — группа",
    "region": "back",
    "functionSummary": "Разгибание позвоночника и сопротивление сгибанию; состав группы требует дальнейшей детализации.",
    "regionKey": "back_erector_spinae",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "multifidus",
    "name": "Многораздельные мышцы",
    "region": "back",
    "functionSummary": "Сегментарная стабилизация и контроль движений позвоночника.",
    "regionKey": "back_multifidus",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "rectus_abdominis",
    "name": "Прямая мышца живота",
    "region": "core",
    "functionSummary": "Сгибание туловища и контроль положения таза.",
    "regionKey": "core_rectus_abdominis",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "external_oblique",
    "name": "Наружная косая мышца живота",
    "region": "core",
    "functionSummary": "Ротация и боковое сгибание туловища; двусторонняя работа помогает сгибанию.",
    "regionKey": "core_external_oblique",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "internal_oblique",
    "name": "Внутренняя косая мышца живота",
    "region": "core",
    "functionSummary": "Ротация и боковое сгибание туловища; направление зависит от стороны сокращения.",
    "regionKey": "core_internal_oblique",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "transversus_abdominis",
    "name": "Поперечная мышца живота",
    "region": "core",
    "functionSummary": "Участие в управлении брюшным давлением и стабилизации туловища.",
    "regionKey": "core_transversus_abdominis",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "quadratus_lumborum",
    "name": "Квадратная мышца поясницы",
    "region": "core",
    "functionSummary": "Боковое сгибание туловища и стабилизация пояснично-тазовой области.",
    "regionKey": "core_quadratus_lumborum",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "iliopsoas",
    "name": "Подвздошно-поясничная мышца",
    "region": "hip",
    "functionSummary": "Сгибание бедра; вклад зависит от положения таза и бедра.",
    "regionKey": "hip_iliopsoas",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "gluteus_maximus",
    "name": "Большая ягодичная мышца",
    "region": "hip",
    "functionSummary": "Разгибание и наружное вращение бедра; отдельные волокна участвуют в отведении/приведении.",
    "regionKey": "hip_gluteus_maximus",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "gluteus_medius_minimus",
    "name": "Средняя и малая ягодичные мышцы — группа",
    "region": "hip",
    "functionSummary": "Отведение бедра и стабилизация таза в одноопорных положениях.",
    "regionKey": "hip_gluteus_medius_minimus",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "adductor_magnus",
    "name": "Большая приводящая мышца",
    "region": "hip",
    "functionSummary": "Приведение бедра; задняя часть может участвовать в разгибании бедра.",
    "regionKey": "hip_adductor_magnus",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "rectus_femoris",
    "name": "Четырёхглавая мышца бедра — прямая мышца",
    "region": "thigh",
    "functionSummary": "Разгибание колена и сгибание бедра.",
    "regionKey": "thigh_rectus_femoris",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "vastus_lateralis",
    "name": "Четырёхглавая мышца бедра — латеральная широкая",
    "region": "thigh",
    "functionSummary": "Разгибание колена.",
    "regionKey": "thigh_vastus_lateralis",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "vastus_medialis",
    "name": "Четырёхглавая мышца бедра — медиальная широкая",
    "region": "thigh",
    "functionSummary": "Разгибание колена; контроль надколенника — не сводится к отдельной изолированной функции.",
    "regionKey": "thigh_vastus_medialis",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "vastus_intermedius",
    "name": "Четырёхглавая мышца бедра — промежуточная широкая",
    "region": "thigh",
    "functionSummary": "Разгибание колена.",
    "regionKey": "thigh_vastus_intermedius",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "hamstrings_group",
    "name": "Задняя группа мышц бедра — группа",
    "region": "thigh",
    "functionSummary": "Сгибание колена и разгибание бедра; конкретный вклад зависит от мышцы и упражнения.",
    "regionKey": "thigh_hamstrings",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "gastrocnemius_medial",
    "name": "Икроножная мышца — медиальная головка",
    "region": "lower_leg",
    "functionSummary": "Подошвенное сгибание стопы и участие в сгибании колена.",
    "regionKey": "lowerleg_gastrocnemius_medial",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "gastrocnemius_lateral",
    "name": "Икроножная мышца — латеральная головка",
    "region": "lower_leg",
    "functionSummary": "Подошвенное сгибание стопы и участие в сгибании колена.",
    "regionKey": "lowerleg_gastrocnemius_lateral",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "soleus",
    "name": "Камбаловидная мышца",
    "region": "lower_leg",
    "functionSummary": "Подошвенное сгибание стопы; не пересекает коленный сустав.",
    "regionKey": "lowerleg_soleus",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "tibialis_posterior",
    "name": "Задняя большеберцовая мышца",
    "region": "lower_leg",
    "functionSummary": "Подошвенное сгибание и инверсия стопы; поддержка свода стопы.",
    "regionKey": "lowerleg_tibialis_posterior",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "forearm_flexors",
    "name": "Сгибатели запястья и пальцев — группа",
    "region": "forearm",
    "functionSummary": "Сгибание запястья/пальцев и участие в хвате; точный состав уточняется отдельно.",
    "regionKey": "forearm_flexors",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "forearm_extensors",
    "name": "Разгибатели запястья и пальцев — группа",
    "region": "forearm",
    "functionSummary": "Разгибание запястья/пальцев и стабилизация запястья при хвате.",
    "regionKey": "forearm_extensors",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "intrinsic_hand",
    "name": "Мышцы кисти — группа",
    "region": "hand",
    "functionSummary": "Тонкая настройка положения пальцев и стабилизация хвата.",
    "regionKey": "hand_intrinsic",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "foot_intrinsics",
    "name": "Внутренние мышцы стопы — группа",
    "region": "foot",
    "functionSummary": "Локальная стабилизация стопы и управление пальцами.",
    "regionKey": "foot_intrinsics",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "hip_flexors_group",
    "name": "Сгибатели бедра — группа",
    "region": "hip",
    "functionSummary": "Сгибание бедра; точный состав зависит от конкретного движения.",
    "regionKey": "hip_flexors_group",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "core_stabilizers_group",
    "name": "Мышцы корпуса — функциональная группа",
    "region": "core",
    "functionSummary": "Обобщающая категория для стабилизации туловища; не является одной анатомической мышцей.",
    "regionKey": "core_stabilizers_group",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "scapular_stabilizers_group",
    "name": "Стабилизаторы лопатки — функциональная группа",
    "region": "shoulder",
    "functionSummary": "Обобщающая категория мышц, управляющих положением лопатки.",
    "regionKey": "shoulder_scapular_stabilizers",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "pelvic_stabilizers_group",
    "name": "Мышцы тазового пояса — функциональная группа",
    "region": "hip",
    "functionSummary": "Обобщающая категория стабилизаторов таза; состав зависит от задачи.",
    "regionKey": "hip_pelvic_stabilizers",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "calf_foot_group",
    "name": "Мышцы голени и стопы — функциональная группа",
    "region": "lower_leg",
    "functionSummary": "Составная группа; конкретные мышцы следует уточнять по упражнению.",
    "regionKey": "lowerleg_calf_foot",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  },
  {
    "id": "grip_group",
    "name": "Мышцы хвата — функциональная группа",
    "region": "forearm",
    "functionSummary": "Функциональная категория, включающая мышцы предплечья и кисти.",
    "regionKey": "forearm_grip",
    "meshBindingStatus": "planned_no_3d_mesh_yet",
    "reviewStatus": "anatomy_reference_review_required"
  }
];
export const anatomyMuscleById:Record<string,AnatomyMuscle>=Object.fromEntries(anatomyMuscles.map(m=>[m.id,m]));
