/** Editorial exercise-to-muscle mapping. Hypotheses only; expert review required. */
export type ExerciseAnatomyDraft = {
 primary:string[]; secondary:string[]; stabilizers:string[];
 primaryMuscleIds:string[]; secondaryMuscleIds:string[]; stabilizerMuscleIds:string[];
 jointActions:string[]; contraction:string; confidence:"draft"; reviewStatus:"anatomy_hypothesis_requires_expert_review"
};
export const stoppaniExerciseAnatomyDraft:Record<string,ExerciseAnatomyDraft>={
  "chest.жим-на-горизонтальноi-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-на-наклонноi-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-на-скамье-с-обратным-наклоном": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-на-горизонтальноi-скамье-в-тренажeре-смита": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-на-наклонноi-скамье-в-тренажeре-смита": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-на-скамье-с-обратным-наклоном-в-тренажeре-смита": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-гантелеi-на-горизонтальноi-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-гантелеi-на-наклонноi-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-гантелеi-на-скамье-с-обратным-наклоном": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-гантели-одноi-рукоi-на-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-гантелеi-на-фитболе": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-гантелеi-неiтральным-хватом-на-горизонтальноi-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-от-груди-в-тренажeре": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.наклонныi-жим-от-груди-в-тренажeре": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.жим-на-тросовом-тренажeре-одноi-рукоi": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.разведение-гантелей-на-наклонной-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.разведение-гантелей-на-скамье-с-обратным-наклоном": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.разведение-гантелеi-на-горизонтальноi-наклонноi-и-обратнонаклонноi-скамье": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.разведение-гантелеi-на-фитболе": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.разведение-рук-на-тросовом-тренажeре": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.скрещивание-рук-на-блоках": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.скрещивание-рук-на-нижнем-блоке": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.сведение-рук-в-тренажeре-бабочка": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.разведение-рук-в-тренажeре": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение плеча; стабилизация лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.отжимания-от-пола": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.отжимания-в-наклоне": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.отжимания-в-обратном-наклоне": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.отжимания-на-фитболе": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.силовые-отжимания": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.отжимания-на-брусьях": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "chest.пулловер-с-гантелью": {
    "primary": [
      "Большая грудная мышца"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Трёхглавая мышца плеча"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Передняя зубчатая мышца",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное приведение/сгибание плеча; разгибание локтя; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "serratus_anterior",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-штанги-над-головоi-сидя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-штанги-из-за-головы-сидя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-штанги-над-головоi-стоя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-штанги-над-головоi-в-тренажeре-смита": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-штанги-за-головоi-в-тренажeре-смита": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-гантелеi-над-головоi-сидя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-гантелеi-над-головоi-неiтральным-хватом-сидя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-арнольда": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-гантелеi-над-головоi-стоя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.жим-над-головоi-в-тренажeре-сидя": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение или сгибание плеча; разгибание локтя; вращение лопатки вверх"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.тяга-штанги-к-подбородку": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча; подъём/вращение лопатки; сгибание локтя"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.тяга-гантелеi-к-подбородку": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча; подъём/вращение лопатки; сгибание локтя"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "shoulders.тяга-к-подбородку-в-тренажeре-смита": {
    "primary": [
      "Дельтовидная мышца (пучок зависит от траектории)"
    ],
    "secondary": [
      "Трёхглавая мышца плеча",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча; подъём/вращение лопатки; сгибание локтя"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "core_stabilizers_group"
    ]
  },
  "back.тяга-штанги-к-животу-прямым-хватом-и-хватом-снизу": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-штанги-к-животу-лeжа-грудью-на-наклонноi-скамье": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-штанги-в-наклоне-в-тренажeре-смита-односторонниi-вариант-в-смите": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-штанги-в-силовоi-раме": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.т-образная-тяга-т-образная-тяга-с-упором-грудью": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-гантелеi-в-наклоне": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-гантели-одноi-рукоi-с-опороi": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-гантелеi-на-наклонноi-скамье": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.рывковая-тяга-гантели": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-сидя-на-тросовом-тренажeре-односторонниi-вариант": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.односторонняя-тяга-в-наклоне-на-тросовом-тренажeре": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.односторонняя-тяга-на-наклонноi-скамье-с-обратным-наклоном-на-тросовом-тренажeре": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-с-верхнего-блока-на-наклонноi-скамье": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-в-тренажeре-с-упором-грудью": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.подтягивание-прямым-хватом": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.подтягивание-обратным-хватом": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-верхнего-блока-к-груди-прямым-и-обратным-хватом": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-верхнего-блока-за-голову": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.односторонняя-тяга-верхнего-блока": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.пулловер-прямыми-руками-лeжа-на-горизонтальноi-скамье": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание/приведение плеча; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.пулловер-прямыми-руками-на-скамье-с-обратным-наклоном": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание/приведение плеча; контроль лопатки"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-вниз-прямыми-руками-односторонняя-тяга-вниз": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.тяга-гантели-назад-прямоi-рукоi": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.становая-тяга-на-прямых-ногах": {
    "primary": [
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра",
      "Разгибатели позвоночника"
    ],
    "secondary": [
      "Широчайшие мышцы спины (стабилизация)",
      "Трапециевидные мышцы",
      "Мышцы хвата"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "gluteus_maximus",
      "hamstrings_group",
      "erector_spinae"
    ],
    "secondaryMuscleIds": [
      "latissimus_dorsi",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower",
      "grip_group"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.наклоны-со-штангоi": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "back.разгибание-спины-на-тренажeре-разгибание-спины-лeжа-супермен": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
  "triceps.жим-штанги-лeжа-узким-хватом-прямым-и-обратным-хватом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.жим-гантелеi-лeжа-неiтральным-хватом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.отжимания-на-брусьях-с-акцентом-на-трицепсы": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.обратные-отжимания-от-скамьи": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.жим-в-тренажeре": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.отжимания-узкоi-постановкоi-рук": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.жим-вниз-на-верхнем-блоке-прямоi-рукояткоi-канатом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.односторонниi-жим-вниз-на-блоке-прямым-и-обратным-хватом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.отведение-руки-с-гантелью-назад": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.отведение-руки-назад-на-тросовом-тренажeре": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-со-штангоi-лeжа-на-горизонтальноi-скамье-и-на-скамье-с-обратным-наклоном": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-с-гантелями-лeжа-односторонниi-вариант": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-на-нижнем-блоке-лeжа": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-штанги-над-головоi-сидя": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-гантели-над-головоi-двумя-руками-и-одноi-рукоi": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-над-головоi-на-наклонноi-скамье": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.разгибание-над-головоi-на-тросовом-тренажeре": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-со-штангоi-стоя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-с-гантелями-стоя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.попеременное-сгибание-рук-с-гантелями-стоя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-с-гантелями-сидя-попеременныi-вариант": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-с-гантелями-на-наклонноi-скамье-попеременныi-вариант": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-со-штангоi-сидя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-на-блоке-стоя-и-лeжа": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.одностороннее-сгибание-на-блоке-стоя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-на-блоке-лeжа-на-наклонноi-скамье": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.одностороннее-сгибание-на-верхнем-блоке-стоя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.концентрированное-сгибание-одноi-руки-на-блоке-сидя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.концентрированное-сгибание-на-блоке-лeжа": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.изолированное-сгибание-рук-со-штангоi": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.изолированное-сгибание-одноi-руки-с-гантелью": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-на-скамье-скотта": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.концентрированное-сгибание-руки-с-гантелью": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-гантелеi-вдоль-тела-молоток-попеременныi-вариант-и-вариант-сидя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-на-блоке-с-канатом-молоток": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-со-штангоi-обратным-хватом": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "biceps.сгибание-рук-на-блоке-обратным-хватом": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
  "forearms.сгибание-запястиi-со-штангоi": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Сгибание запястья"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.сгибание-запястья-с-гантелью": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Сгибание запястья"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.сгибание-запястиi-стоя-со-штангоi-за-спиноi": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Сгибание запястья"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.сгибание-запястиi-со-штангоi-обратным-хватом": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Разгибание запястья"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.сгибание-запястья-с-гантелью-обратным-хватом": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Разгибание запястья"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.сгибание-запястиi-стоя-со-штангоi-обратным-хватом": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Разгибание запястья"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.удержание-дисков-для-штанги": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Изометрическое удержание хвата; стабилизация запястья и плечевого пояса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.вис-на-перекладине-одноi-рукоi": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Изометрическое удержание хвата; стабилизация запястья и плечевого пояса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "forearms.прогулка-фермера-с-тяжeлыми-гантелями": {
    "primary": [
      "Сгибатели и разгибатели запястья и пальцев (по типу хвата)"
    ],
    "secondary": [
      "Плечелучевая мышца",
      "Мышцы кисти"
    ],
    "stabilizers": [
      "Стабилизаторы плечевого пояса и корпуса (в переносках/висах)"
    ],
    "jointActions": [
      "Изометрическое удержание хвата; стабилизация запястья и плечевого пояса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "forearm_flexors",
      "forearm_extensors"
    ],
    "secondaryMuscleIds": [
      "brachioradialis",
      "intrinsic_hand"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-со-штангоi-на-спине": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-со-штангоi-спереди": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-в-тренажeре-смита": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-с-гантелями": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-на-одноi-ноге-вариант-с-заднеi-ногоi-на-опоре": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-с-прыжком": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.гакк-приседание-со-штангоi": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-джефферсона": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-зерчера": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.жим-ногами": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.жим-одноi-ногоi": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.жим-ногами-на-горизонтальном-тренажeре": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседания-гаккеншмидта": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.выпады": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.выпады-с-ходьбоi": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.приседание-в-выпаде": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.степ-подъeм-на-платформу": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание коленного и тазобедренного суставов; стабилизация таза"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.разгибание-ног-в-тренажeре": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "quadriceps.разгибание-ног-на-тросовом-тренажeре": {
    "primary": [
      "Четырёхглавая мышца бедра"
    ],
    "secondary": [
      "Большая ягодичная мышца",
      "Большая приводящая мышца"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы голени и стопы",
      "Разгибатели позвоночника и мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание и разгибание коленного и тазобедренного суставов"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius"
    ],
    "secondaryMuscleIds": [
      "gluteus_maximus",
      "adductor_magnus"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "calf_foot_group",
      "erector_spinae",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.римская-становая-тяга": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.римская-становая-тяга-с-гантелями": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.подъeм-туловища": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание коленного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.обратное-разгибание-бедер": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.подъeм-ног-на-тросовом-тренажeре": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.сгибание-ног-на-тренажeре-лeжа": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.сгибание-ног-с-гантелью-лeжа": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.сгибание-ног-на-тренажeре-сидя": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.сгибание-ног-на-тренажeре-стоя": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "hamstrings-glutes.сгибание-ног-на-тросовом-тренажeре": {
    "primary": [
      "Задняя группа мышц бедра",
      "Большая ягодичная мышца"
    ],
    "secondary": [
      "Большая приводящая мышца",
      "Мышцы-разгибатели позвоночника (в зависимости от варианта)"
    ],
    "stabilizers": [
      "Средняя и малая ягодичные мышцы",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание тазобедренного сустава; при вариантах сгибания ног — сгибание колена"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "hamstrings_group",
      "gluteus_maximus"
    ],
    "secondaryMuscleIds": [
      "adductor_magnus",
      "erector_spinae"
    ],
    "stabilizerMuscleIds": [
      "gluteus_medius_minimus",
      "core_stabilizers_group"
    ]
  },
  "calves.подъeм-на-носки-в-положении-стоя": {
    "primary": [
      "Икроножная мышца (стоя) или камбаловидная мышца (с согнутым коленом)"
    ],
    "secondary": [
      "Задняя большеберцовая мышца",
      "Длинные сгибатели пальцев"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral",
      "soleus"
    ],
    "secondaryMuscleIds": [
      "tibialis_posterior",
      "forearm_flexors"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-в-силовоi-раме-в-положении-стоя": {
    "primary": [
      "Икроножная мышца (стоя) или камбаловидная мышца (с согнутым коленом)"
    ],
    "secondary": [
      "Задняя большеберцовая мышца",
      "Длинные сгибатели пальцев"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral",
      "soleus"
    ],
    "secondaryMuscleIds": [
      "tibialis_posterior",
      "forearm_flexors"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-в-тренажeре-смита": {
    "primary": [
      "Икроножная мышца (стоя) или камбаловидная мышца (с согнутым коленом)"
    ],
    "secondary": [
      "Задняя большеберцовая мышца",
      "Длинные сгибатели пальцев"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral",
      "soleus"
    ],
    "secondaryMuscleIds": [
      "tibialis_posterior",
      "forearm_flexors"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.жим-стопами-на-тренажeре": {
    "primary": [
      "Икроножная мышца (стоя) или камбаловидная мышца (с согнутым коленом)"
    ],
    "secondary": [
      "Задняя большеберцовая мышца",
      "Длинные сгибатели пальцев"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral",
      "soleus"
    ],
    "secondaryMuscleIds": [
      "tibialis_posterior",
      "forearm_flexors"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-осликом": {
    "primary": [
      "Икроножная мышца (стоя) или камбаловидная мышца (с согнутым коленом)"
    ],
    "secondary": [
      "Задняя большеберцовая мышца",
      "Длинные сгибатели пальцев"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral",
      "soleus"
    ],
    "secondaryMuscleIds": [
      "tibialis_posterior",
      "forearm_flexors"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-в-тренажeре-в-положении-сидя": {
    "primary": [
      "Камбаловидная мышца"
    ],
    "secondary": [
      "Икроножная мышца (вспомогательно)"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "soleus"
    ],
    "secondaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-в-положении-сидя-с-гантелями": {
    "primary": [
      "Камбаловидная мышца"
    ],
    "secondary": [
      "Икроножная мышца (вспомогательно)"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "soleus"
    ],
    "secondaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-в-силовоi-раме-в-положении-сидя": {
    "primary": [
      "Камбаловидная мышца"
    ],
    "secondary": [
      "Икроножная мышца (вспомогательно)"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "soleus"
    ],
    "secondaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "calves.подъeм-на-носки-в-тренажeре-смита-в-положении-сидя": {
    "primary": [
      "Камбаловидная мышца"
    ],
    "secondary": [
      "Икроножная мышца (вспомогательно)"
    ],
    "stabilizers": [
      "Мышцы стопы и голеностопа"
    ],
    "jointActions": [
      "Подошвенное сгибание голеностопного сустава"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "soleus"
    ],
    "secondaryMuscleIds": [
      "gastrocnemius_medial",
      "gastrocnemius_lateral"
    ],
    "stabilizerMuscleIds": [
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "core.сгибание-туловища": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-с-прямыми-ногами": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-на-наклонноi-скамье": {
    "primary": [
      "Наружная и внутренняя косые мышцы живота"
    ],
    "secondary": [
      "Квадратная мышца поясницы"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Боковое сгибание туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "quadratus_lumborum"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-на-фитболе": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-на-фитболе-с-подбрасыванием-медицинского-мяча": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-на-тросовом-тренажeре": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-на-тросовом-тренажeре-стоя": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.группировка-на-скамье": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.группировка-из-положения-лeжа-с-гантелью": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.обратное-сгибание-туловища": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.обратное-сгибание-туловища-на-фитболе": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.подъeм-таза": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.подъeм-согнутых-ног-на-вертикальноi-скамье": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.подъeм-прямых-ног-на-вертикальноi-скамье": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.подтягивание-коленеi-к-груди-на-фитболе": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-со-скручиванием": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-с-вытягиванием-рук": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.сгибание-туловища-с-поворотом": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Вращение/сопротивление вращению туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.наклоны-в-стороны-в-положении-стоя-с-гантелью": {
    "primary": [
      "Наружная и внутренняя косые мышцы живота"
    ],
    "secondary": [
      "Квадратная мышца поясницы"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Боковое сгибание туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "quadratus_lumborum"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.наклоны-в-стороны-в-положении-стоя-на-тросовом-тренажeре": {
    "primary": [
      "Наружная и внутренняя косые мышцы живота"
    ],
    "secondary": [
      "Квадратная мышца поясницы"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Боковое сгибание туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "quadratus_lumborum"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.махи-ногами-в-положении-лeжа-на-боку": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.русские-скручивания": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Вращение/сопротивление вращению туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.повороты-с-медицинским-мячом-в-положении-стоя": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Вращение/сопротивление вращению туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.подъeм-ног-в-положении-лeжа": {
    "primary": [
      "Прямая мышца живота (контроль заднего наклона таза)"
    ],
    "secondary": [
      "Подвздошно-поясничная мышца",
      "Прямая мышца бедра"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis"
    ],
    "secondaryMuscleIds": [
      "iliopsoas",
      "rectus_femoris"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.ножницы": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.перекладывание-фитбола": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Сгибание туловища и/или задний наклон таза; стабилизация пояснично-тазового комплекса"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.упражнение-дровосек-с-гантелью": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Вращение/сопротивление вращению туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "core.упражнение-дровосек-на-тросовом-тренажeре": {
    "primary": [
      "Прямая мышца живота и/или косые мышцы живота (по направлению движения)"
    ],
    "secondary": [
      "Поперечная мышца живота",
      "Сгибатели бедра (в подъёмах ног)"
    ],
    "stabilizers": [
      "Многораздельные мышцы",
      "Разгибатели позвоночника",
      "Мышцы тазового пояса"
    ],
    "jointActions": [
      "Вращение/сопротивление вращению туловища"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_abdominis",
      "external_oblique",
      "internal_oblique"
    ],
    "secondaryMuscleIds": [
      "transversus_abdominis",
      "hip_flexors_group"
    ],
    "stabilizerMuscleIds": [
      "multifidus",
      "erector_spinae",
      "pelvic_stabilizers_group"
    ]
  },
  "full_body.становая-тяга-со-штангой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.рывок-со-штангой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.толчок-со-штангой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.взятие-на-грудь-со-штангой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.взятие-на-грудь-с-виса-со-штангой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.толчковая-тяга-с-подрывом": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.подрыв-с-виса": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.швунг-жимовой-со-штангой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.приседание-со-штангой-над-головой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.становая-тяга-с-гантелями": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.толчок-гантелей": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.рывок-гантелей": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.взятие-гантелей-на-грудь": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.взятие-гантелей-на-грудь-с-виса": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.швунг-жимовой-с-гантелями": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.приседание-с-гантелями-над-головой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.подъем-гантелей-к-подмышкам": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.приседание-прыжок-жим": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Динамическое концентрическое ускорение; эксцентрическое торможение и изометрическая фиксация в приёме/стабилизации.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.приседание-с-гантелями-и-жим-над-головой": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.отжимание-в-упоре-и-тяга-с-гантелями": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.становая-тяга-и-тяга-гантелей-к-подбородку": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "full_body.пулловер-и-жим-гантелей": {
    "primary": [
      "Квадрицепсы",
      "Большая ягодичная мышца",
      "Задняя группа мышц бедра"
    ],
    "secondary": [
      "Разгибатели позвоночника",
      "Широчайшие мышцы спины",
      "Дельтовидные мышцы",
      "Трёхглавая мышца плеча",
      "Трапециевидные мышцы"
    ],
    "stabilizers": [
      "Мышцы корпуса",
      "Мышцы хвата",
      "Мышцы стоп и голеностопа"
    ],
    "jointActions": [
      "Комбинация разгибания колена и тазобедренного сустава; движения плечевого пояса и локтей зависят от варианта"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "rectus_femoris",
      "vastus_lateralis",
      "vastus_medialis",
      "vastus_intermedius",
      "gluteus_maximus",
      "hamstrings_group"
    ],
    "secondaryMuscleIds": [
      "erector_spinae",
      "latissimus_dorsi",
      "deltoid_anterior",
      "deltoid_middle",
      "deltoid_posterior",
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head",
      "trapezius_upper",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "core_stabilizers_group",
      "grip_group",
      "calf_foot_group",
      "foot_intrinsics"
    ]
  },
  "shoulders.тяга-к-подбородку-на-тросовом-тренажeре": {
    "primary": [
      "Средняя часть дельтовидной мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Длинная головка двуглавой мышцы плеча",
      "Плечевая мышца"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча; подъём лопатки; сгибание локтя."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_middle",
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "biceps_long_head",
      "brachialis"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-штанги": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание плеча; удержание локтя почти разогнутым."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-гантелеi": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание плеча; удержание локтя почти разогнутым."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-на-тросовом-тренажeре": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание плеча; удержание локтя почти разогнутым."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-гантели-одноi-рукоi": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Одностороннее сгибание плеча; стабилизация туловища от вращения."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-одноi-рукоi-на-тросовом-тренажeре": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Одностороннее сгибание плеча; стабилизация туловища от вращения."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-штанги-в-наклоне-сидя": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание плеча; положение туловища на наклонной скамье меняет направление нагрузки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.фронтальныi-подъeм-штанги-в-обратном-наклоне": {
    "primary": [
      "Передняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Ключичная часть большой грудной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Сгибание плеча из положения лёжа лицом вниз; стабилизация лопатки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_anterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "pectoralis_major_clavicular"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-гантелеi-через-стороны": {
    "primary": [
      "Средняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча во фронтальной плоскости; вращение лопатки вверх по мере подъёма руки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_middle"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-гантели-через-сторону-одноi-рукоi": {
    "primary": [
      "Средняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча во фронтальной плоскости; вращение лопатки вверх по мере подъёма руки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_middle"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-гантелеi-через-стороны-сидя": {
    "primary": [
      "Средняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча во фронтальной плоскости; вращение лопатки вверх по мере подъёма руки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_middle"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-через-сторону-одноi-рукоi-на-тросовом-тренажeре-варианты-положения-относительно-блока": {
    "primary": [
      "Средняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча во фронтальной плоскости; вращение лопатки вверх по мере подъёма руки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_middle"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-через-стороны-в-тренажeре": {
    "primary": [
      "Средняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Отведение плеча во фронтальной плоскости; вращение лопатки вверх по мере подъёма руки."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_middle"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-гантелеi-через-стороны-в-наклоне": {
    "primary": [
      "Задняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Ромбовидные мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное отведение плеча; контроль положения лопаток."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "rhomboids"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-гантели-одноi-рукоi-через-сторону-в-наклоне": {
    "primary": [
      "Задняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Ромбовидные мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное отведение плеча; контроль положения лопаток."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "rhomboids"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-гантелеi-через-стороны-на-наклонноi-скамье": {
    "primary": [
      "Задняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Ромбовидные мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное отведение плеча; контроль положения лопаток."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "rhomboids"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.обратное-разведение-рук-на-тросовом-тренажeре-стоя": {
    "primary": [
      "Задняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Ромбовидные мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Горизонтальное отведение плеча; контроль положения лопаток."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "rhomboids"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "shoulders.подъeм-прямоi-руки-с-гантелью-из-положения-лeжа": {
    "primary": [
      "Задняя часть дельтовидной мышцы"
    ],
    "secondary": [
      "Средняя часть дельтовидной мышцы",
      "Средняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Движение плеча в плоскости, заданной положением тела на скамье; точную плоскость требуется сверить с иллюстрацией."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "deltoid_posterior"
    ],
    "secondaryMuscleIds": [
      "deltoid_middle",
      "trapezius_middle"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-со-штангоi": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-со-штангоi-за-спиноi": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-в-тренажeре-смита": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-за-спиноi-в-тренажeре-смита": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-с-гантелями": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-с-гантелями-сидя": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-с-гантелями-лeжа-на-наклонноi-скамье": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-на-тросовом-тренажeре": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём лопаток; контролируемое опускание лопаток под нагрузкой."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-одноi-рукоi-в-тренажeре-смита": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Односторонний подъём лопатки; сопротивление боковому наклону и вращению туловища."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.рывковыi-шраг-со-штангоi": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Быстрый подъём плечевого пояса и лопаток; стабилизация туловища."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-с-гантелью-одноi-рукоi": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Односторонний подъём лопатки; стабилизация туловища от бокового наклона."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-одноi-рукоi-на-тросовом-тренажeре": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Односторонний подъём лопатки против натяжения троса; стабилизация туловища."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.шраг-на-наклонноi-скамье-на-тросовом-тренажeре": {
    "primary": [
      "Верхняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Односторонний подъём лопатки с опорой туловища; контроль плечевого пояса."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_upper"
    ],
    "secondaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
  "traps.подъeм-гантелеi-с-разведенными-руками": {
    "primary": [
      "Средняя часть трапециевидной мышцы",
      "Нижняя часть трапециевидной мышцы"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Ромбовидные мышцы",
      "Верхняя часть трапециевидной мышцы"
    ],
    "stabilizers": [
      "Мышцы вращательной манжеты плеча",
      "Стабилизаторы лопатки",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Подъём рук в стороны и вверх с участием вращения и стабилизации лопаток; точное распределение нагрузки требует проверки иллюстрации."
    ],
    "contraction": "Концентрическая фаза — подъём против сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация положения.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "rhomboids",
      "trapezius_upper"
    ],
    "stabilizerMuscleIds": [
      "rotator_cuff",
      "scapular_stabilizers_group",
      "core_stabilizers_group"
    ]
  },
"back.тяга-штанги-к-животу-хватом-снизу": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.тяга-штанги-одной-рукой-в-наклоне-в-тренажере-смита": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание тазобедренных суставов; стабилизация позвоночника"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.т-образная-тяга-с-упором-грудью": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.тяга-одной-рукой-на-тросовом-тренажере-сидя": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.тяга-верхнего-блока-к-груди-обратным-хватом": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.тяга-вниз-одной-рукой": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.разгибание-спины-лeжа": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"back.разгибание-спины-супермен": {
    "primary": [
      "Широчайшая мышца спины",
      "Ромбовидные мышцы",
      "Средняя/нижняя часть трапециевидной мышцы (по траектории)"
    ],
    "secondary": [
      "Задняя часть дельтовидной мышцы",
      "Двуглавая мышца плеча",
      "Плечевая мышца",
      "Плечелучевая мышца"
    ],
    "stabilizers": [
      "Разгибатели позвоночника",
      "Мышцы корпуса",
      "Мышцы вращательной манжеты плеча"
    ],
    "jointActions": [
      "Разгибание плеча; ретракция/депрессия лопаток; сгибание локтя (в тягах)"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "latissimus_dorsi",
      "rhomboids",
      "trapezius_middle",
      "trapezius_lower"
    ],
    "secondaryMuscleIds": [
      "deltoid_posterior",
      "biceps_long_head",
      "biceps_short_head",
      "brachialis",
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "erector_spinae",
      "core_stabilizers_group",
      "rotator_cuff"
    ]
  },
"triceps.жим-штанги-лeжа-узким-обратным-хватом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
"triceps.жим-вниз-на-блоке-обратным-хватом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
  "triceps.жим-вниз-на-блоке-одноi-рукоi-обратным-хватом": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Большая грудная мышца",
      "Передняя часть дельтовидной мышцы"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal",
      "deltoid_anterior"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
"triceps.разгибание-со-штангоi-лeжа-на-скамье-с-обратным-наклоном": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
"triceps.разгибание-с-гантелеi-одноi-рукоi-лeжа": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
"triceps.разгибание-гантели-над-головоi-одноi-рукоi": {
    "primary": [
      "Трёхглавая мышца плеча"
    ],
    "secondary": [
      "Передняя часть дельтовидной мышцы (в жимах)",
      "Большая грудная мышца (в многосуставных жимах)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Мышцы корпуса"
    ],
    "jointActions": [
      "Разгибание локтевого сустава; в движениях над головой — стабилизация/положение плеча"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "triceps_long_head",
      "triceps_lateral_head",
      "triceps_medial_head"
    ],
    "secondaryMuscleIds": [
      "deltoid_anterior",
      "pectoralis_major_clavicular",
      "pectoralis_major_sternocostal"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "core_stabilizers_group"
    ]
  },
"biceps.попеременное-сгибание-рук-с-гантелями-сидя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
"biceps.попеременное-сгибание-рук-с-гантелями-на-наклонной-скамье": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
"biceps.сгибание-рук-на-блоке-лeжа": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
"biceps.попеременное-сгибание-гантелеi-молоток": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  },
"biceps.сгибание-гантелеi-молоток-сидя": {
    "primary": [
      "Двуглавая мышца плеча",
      "Плечевая мышца"
    ],
    "secondary": [
      "Плечелучевая мышца (особенно нейтральный/обратный хват)"
    ],
    "stabilizers": [
      "Мышцы предплечья и хвата",
      "Стабилизаторы лопатки"
    ],
    "jointActions": [
      "Сгибание локтевого сустава; супинация предплечья зависит от хвата"
    ],
    "contraction": "Концентрическая фаза — преодоление сопротивления; эксцентрическая — контролируемое возвращение; изометрическая — стабилизация суставов и корпуса.",
    "confidence": "draft",
    "reviewStatus": "anatomy_hypothesis_requires_expert_review",
    "primaryMuscleIds": [
      "biceps_long_head",
      "biceps_short_head",
      "brachialis"
    ],
    "secondaryMuscleIds": [
      "brachioradialis"
    ],
    "stabilizerMuscleIds": [
      "forearm_flexors",
      "forearm_extensors",
      "grip_group",
      "scapular_stabilizers_group"
    ]
  }
};