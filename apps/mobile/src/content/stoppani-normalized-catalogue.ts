import {
  stoppaniQuarter3NormalizedExercises,
  stoppaniQuarter3NormalizationNotes
} from "./stoppani-quarter3-normalized";
import {
  stoppaniAdditionalNormalizedExercises,
  stoppaniAdditionalNormalizationNotes
} from "./stoppani-additional-normalized";
import type { StoppaniNormalizedExercise } from "./stoppani-quarter3-normalized";

/**
 * Unified normalized catalogue registry for the currently converted Stoppani ranges.
 * Legacy source modules remain intact for auditability; consumers should prefer this
 * registry for catalogue discovery and use sourceGroup/page references for navigation.
 */
export const stoppaniNormalizedExerciseCatalogue: StoppaniNormalizedExercise[] = [
  ...stoppaniAdditionalNormalizedExercises,
  ...stoppaniQuarter3NormalizedExercises
];

export const stoppaniNormalizedCatalogueAudit = {
  totalRecords: stoppaniNormalizedExerciseCatalogue.length,
  ranges: {
    chestShoulders: stoppaniAdditionalNormalizationNotes.sourceRecordCount,
    shouldersThroughCore: stoppaniQuarter3NormalizationNotes.sourceRecordCount
  },
  editorialStatus: "draft",
  note: "A normalized catalogue index, not a safety or anatomy endorsement. Exercise technique and muscle roles remain empty until verified against source pages and anatomy references."
} as const;
