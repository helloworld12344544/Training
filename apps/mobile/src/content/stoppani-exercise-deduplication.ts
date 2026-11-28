/**
 * Conservative source-label deduplication map for the Stoppani 2010 import.
 * This file maps repeated catalogue labels to existing canonical cards; it does not
 * delete source entries or merge biomechanically distinct variants.
 */
export const stoppaniExerciseDeduplication = {
  source: "stoppani-2010",
  confirmedReuse: [
    {
      canonicalExerciseId: "standing-calf-raise-smith",
      sourceLabels: ["Подъём на носки в тренажёре Смита"],
      sourcePages: "367–372",
      disposition: "reuse_existing_card"
    },
    {
      canonicalExerciseId: "standing-calf-raise-power-rack",
      sourceLabels: ["Подъём на носки в силовой раме стоя"],
      sourcePages: "367–372",
      disposition: "reuse_existing_card"
    },
    {
      canonicalExerciseId: "donkey-calf-raise",
      sourceLabels: ["Подъём на носки «осликом»"],
      sourcePages: "367–372",
      disposition: "reuse_existing_card"
    },
    {
      canonicalExerciseId: "seated-calf-raise-machine",
      sourceLabels: ["Подъём на носки в тренажёре сидя"],
      sourcePages: "367–372",
      disposition: "reuse_existing_card"
    },
    {
      canonicalExerciseId: "seated-calf-raise-dumbbells",
      sourceLabels: ["Подъём на носки сидя с гантелями"],
      sourcePages: "367–372",
      disposition: "reuse_existing_card"
    },
    {
      canonicalExerciseId: "seated-calf-raise-power-rack",
      sourceLabels: ["Подъём на носки в силовой раме сидя"],
      sourcePages: "367–372",
      disposition: "reuse_existing_card"
    }
  ],
  repeatedTechniqueExamples: [
    {
      sourceLabel: "Становая тяга гантелей",
      disposition: "one_card_plus_technique_example"
    },
    {
      sourceLabel: "Отжимание в упоре и тяга с гантелями",
      disposition: "one_card_plus_technique_example"
    },
    {
      sourceLabel: "Пулловер и жим гантелей",
      disposition: "one_card_plus_technique_example"
    }
  ],
  unresolvedKeepSeparate: [
    {
      labels: ["Подъём на носки в положении стоя", "Подъём на носки стоя в тренажёре"],
      reason: "The catalogue label does not specify equipment; verify the original illustration before linking."
    },
    {
      labels: ["Жим стопами на тренажёре", "Подъём на носки в жиме ногами"],
      reason: "Potentially related leg-press calf patterns; do not merge without comparing source illustration and setup."
    },
    {
      labels: ["Подъём на носки в тренажёре Смита сидя", "Подъём на носки сидя в силовой раме"],
      reason: "Different apparatus; keep separate."
    },
    {
      labels: ["Становая тяга", "Становая тяга на прямых ногах", "Римская становая тяга", "Римская становая тяга с гантелями"],
      reason: "Source labels and/or apparatus differ; require page-level technique comparison."
    }
  ],
  policy: [
    "Do not merge by string similarity alone.",
    "Compare equipment, grip, support, body orientation, laterality, range and execution mode.",
    "Static variants remain distinct from dynamic exercise cards.",
    "Preserve every original source label and exact page locator.",
    "Unresolved pairs remain separate until image/page verification."
  ]
} as const;
