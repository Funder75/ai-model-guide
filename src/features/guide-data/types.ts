/**
 * Shared guide catalog types: NonEmptyArray, model rows, work-type trees, and GuideData.
 * Completeness of bundled data is expressed here for typecheck/build; this module does not
 * hold authoritative values or runtime validation helpers. ModelId is `keyof typeof models`
 * from guide-data.ts — callers pass that union into the GuideData generics.
 */

/** At least one element — empty catalogs / Priority order fail at typecheck. */
export type NonEmptyArray<T> = [T, ...T[]];

export type PoolId = "incl" | "other";
export type ValueBasis = "intel" | "coding" | "arena";
export type PageId = "guide" | "rank";
export type PriorityAction = "Pin" | "Auto";

/**
 * Site-level prose blurbs (not model-keyed). Placement-named fields shared across pages
 * (effort caveats, rank provenance), not tied to a single model id.
 */
export interface GuideCopy {
	/** Under Guide “Effort for this work type” — cross-model effort / measured-cost caveats. */
	effortNote: string;
	/** Under Price vs rank table — data provenance (“Sources: …”). */
	rankSources: string;
}

export interface ModelRow {
	name: string;
	pool: PoolId;
	input: number | null;
	output: number | null;
	priceLabel?: string;
	hasEffort: boolean;
	maxEffort?: string;
	skip: boolean;
	valueRole: string;
	intelNum: number | null;
	codingNum: number | null;
	arenaNum: number | null;
	taskCostNum: number | null;
	note?: string;
}

export interface EffortRow {
	level: string;
	when: string;
}

export interface SkillSuggestion {
	name: string;
	source: string;
	status: "ready" | "install";
	command?: string;
	why: string;
}

export interface PriorityOption<Id extends string = string> {
	model: Id;
	effort: string | null;
	action: PriorityAction;
	suffix?: string;
	pros: string;
	cons: string;
}

export interface Task<Id extends string = string> {
	id: string;
	title: string;
	note?: string;
	options: NonEmptyArray<PriorityOption<Id>>;
	skills: SkillSuggestion[];
}

export interface WorkType<Id extends string = string> {
	id: string;
	label: string;
	skillsNote?: string;
	effort: NonEmptyArray<EffortRow>;
	tasks: NonEmptyArray<Task<Id>>;
}

export interface ColumnHelp {
	key: string;
	title: string;
	body: string;
}

export interface GuideData<Id extends string = string> {
	updated: string;
	models: Record<Id, ModelRow>;
	rankOrder: NonEmptyArray<Id>;
	workTypes: NonEmptyArray<WorkType<Id>>;
	columnHelp: NonEmptyArray<ColumnHelp>;
	copy: GuideCopy;
}
