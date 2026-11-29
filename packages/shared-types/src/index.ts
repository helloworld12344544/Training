/** Draft source index record. This is not a user-facing, approved exercise card. */
export type ExerciseIndexReviewStatus =
  | "draft_page_mapping_pending"
  | "source_contents_checked_visual_review_pending"
  | "uncertain_visual_review"
  | "duplicate_candidate"
  | "ready_for_content_review";

export interface ExerciseIndexEntry {
  /** Stable source-index key; not yet the production ExerciseContent.id. */
  exerciseId: string;
  group: string;
  category: string;
  /** Preserve the source wording; editorial display names may be added separately. */
  sourceTitle: string;
  printedPage?: number;
  sourceLocator: string;
  /** Provisional tags inferred from title; require source/technical review. */
  equipmentDraft: string[];
  movementPatternDraft: string;
  reviewStatus: ExerciseIndexReviewStatus;
}

export type ExerciseGoal =
  | "strength"
  | "hypertrophy"
  | "endurance"
  | "mobility"
  | "coordination"
  | "general_fitness";

export type ExerciseLevel =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "context_dependent";

export type ExerciseReviewStatus =
  | "draft"
  | "source_checked"
  | "evidence_reviewed"
  | "approved"
  | "needs_revision";

export type MuscleRole =
  | "prime_mover"
  | "synergist"
  | "stabilizer"
  | "context_dependent";

export type SourceExtractionQuality =
  | "text"
  | "image_checked"
  | "uncertain";

export interface SourceReference {
  sourceId: string;
  title: string;
  authorOrOrganization: string;
  edition?: string;
  publicationYear?: number;
  printedPage: number;
  pdfPage?: number;
  sectionOrFigure?: string;
  extractionQuality: SourceExtractionQuality;
  reviewNotes?: string;
}

export interface MuscleInvolvement {
  muscleId: string;
  role: MuscleRole;
  /** Short explanation; avoid implying that a muscle works in isolation. */
  notes?: string;
  confidence?: "low" | "moderate" | "high";
}

export interface ExerciseContent {
  id: string;
  name: string;
  aliases: string[];
  summary: string;
  goals: ExerciseGoal[];
  movementPattern: string;
  equipment: string[];
  level: ExerciseLevel;
  primaryMuscles: MuscleInvolvement[];
  secondaryMuscles: MuscleInvolvement[];
  jointsAndActions: string[];
  setupSteps: string[];
  executionSteps: string[];
  breathing?: string;
  commonErrors: string[];
  regressions: string[];
  progressions: string[];
  alternatives: string[];
  dosageNotes: string[];
  cautions: string[];
  media: string[];
  sources: SourceReference[];
  reviewStatus: ExerciseReviewStatus;
}

export interface TrainingSplit {
  id: string;
  name: string;
  description: string;
  trainingDaysPerWeek: number;
  sessionsPerDay?: number;
  suitableExperience?: string;
  muscleGroupDistribution: TrainingDay[];
  sourceReferences: SourceReference[];
  /** Examples from a source are educational, not individualized prescriptions. */
  isExampleFromSource: true;
  reviewStatus: ExerciseReviewStatus;
}

export interface TrainingDay {
  dayLabel: string;
  muscleGroups: string[];
  notes?: string;
}

export interface HealthResponse {
  status: "ok";
  service: "muscle-map-api";
}

export { stoppaniChapter05Splits } from "./stoppani-chapter-05.js";
