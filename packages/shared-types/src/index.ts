export interface HealthResponse {
  status: "ok";
  service: "muscle-map-api";
}

/** Editorial state of a knowledge item. Draft content must not be presented as reviewed guidance. */
export type ContentReviewStatus =
  | "draft"
  | "source_checked"
  | "expert_reviewed"
  | "needs_update"
  | "retired";

/** How a source-backed claim was checked during extraction. */
export type SourceVerificationStatus =
  | "text_checked"
  | "image_checked"
  | "partially_checked"
  | "unresolved";

/** A precise, auditable reference to a source location. */
export interface ContentSourceReference {
  id: string;
  title: string;
  authors?: string[];
  publisher?: string;
  edition?: string;
  publicationYear?: number;
  identifier?: string;
  sourceType:
    | "textbook"
    | "peer_reviewed_study"
    | "consensus_statement"
    | "official_guideline"
    | "other";
  locator: {
    page?: string;
    chapter?: string;
    section?: string;
    table?: string;
    figure?: string;
    doi?: string;
    url?: string;
  };
  verificationStatus: SourceVerificationStatus;
  accessedAt?: string;
  rightsNotes?: string;
}

/** A single explanation can be shown at different depths in the product. */
export interface LayeredExplanation {
  simple?: string;
  practical?: string;
  scientific?: string;
}

/** Describes the role of a muscle in a particular movement or phase. */
export interface ExerciseMuscleInvolvement {
  muscleId: string;
  role: "primary_mover" | "synergist" | "stabilizer" | "other";
  notes?: string;
  sourceIds: string[];
}

/** Exercise knowledge is reusable content, separate from a user's workout prescription. */
export interface ExerciseContent {
  id: string;
  name: string;
  aliases: string[];
  category:
    | "strength"
    | "endurance"
    | "mobility"
    | "warm_up"
    | "recovery"
    | "skill"
    | "other";
  movementPattern?: string;
  equipment: string[];
  difficulty?: "beginner" | "intermediate" | "advanced" | "context_dependent";
  summary: LayeredExplanation;
  setupSteps: string[];
  executionSteps: string[];
  breathing?: LayeredExplanation;
  commonErrors: Array<{
    observation: string;
    correction: string;
  }>;
  muscleInvolvement: ExerciseMuscleInvolvement[];
  regressions: string[];
  progressions: string[];
  alternatives: string[];
  limitations: string[];
  sourceIds: string[];
  reviewStatus: ContentReviewStatus;
  reviewedAt?: string;
  contentVersion: number;
}

/** A muscle's anatomical identity is separate from informal training group names. */
export interface MuscleContent {
  id: string;
  name: string;
  aliases: string[];
  region?: string;
  anatomicalGroup?: string;
  actions: string[];
  sourceIds: string[];
  reviewStatus: ContentReviewStatus;
}

/** Performed/planned set data belongs to a session, not to the exercise catalogue. */
export interface WorkoutSetEntry {
  id: string;
  repetitions?: number;
  load?: number;
  loadUnit?: "kg" | "lb";
  durationSeconds?: number;
  restSeconds?: number;
  completed: boolean;
}

export interface WorkoutExerciseEntry {
  exerciseId: string;
  order: number;
  sets: WorkoutSetEntry[];
  notes?: string;
}
