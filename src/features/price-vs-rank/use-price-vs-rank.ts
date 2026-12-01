/**
 * Owns Price vs rank filter / skip / Value-basis / header-sort state and derived rows.
 * Does not author catalog data or Guide selection; Value numerics come from getValueScore.
 */
import { type ComputedRef, computed, type Ref, readonly, ref } from "vue";
import { guideData, type ModelId } from "../guide-data/guide-data";
import type { ModelRow, PoolId, ValueBasis } from "../guide-data/types";
import { getValueScore } from "./value-score";

export type PoolFilter = "all" | PoolId;
export type SortKey =
	| "name"
	| "pool"
	| "price"
	| "value"
	| "intel"
	| "coding"
	| "arena"
	| "taskCost"
	| "role";
export type SortDir = "asc" | "desc";

export interface RankRow {
	id: ModelId;
	model: ModelRow;
	isDimmed: boolean;
	valueScore: number | null;
}

export interface UsePriceVsRankResult {
	poolFilter: Readonly<Ref<PoolFilter>>;
	showSkip: Readonly<Ref<boolean>>;
	valueBasis: Readonly<Ref<ValueBasis>>;
	sortKey: Readonly<Ref<SortKey>>;
	sortDir: Readonly<Ref<SortDir>>;
	rows: ComputedRef<RankRow[]>;
	setPoolFilter: (filter: PoolFilter) => void;
	setShowSkip: (value: boolean) => void;
	setValueBasis: (basis: ValueBasis) => void;
	toggleHeaderSort: (key: SortKey) => void;
}

function defaultDirForKey(key: SortKey): SortDir {
	if (
		key === "name" ||
		key === "pool" ||
		key === "price" ||
		key === "role" ||
		key === "taskCost"
	) {
		return "asc";
	}
	return "desc";
}

function compareNullable(
	a: number | null,
	b: number | null,
	dir: SortDir,
): number {
	const aMissing = a == null;
	const bMissing = b == null;
	if (aMissing && bMissing) {
		return 0;
	}
	if (aMissing) {
		return 1;
	}
	if (bMissing) {
		return -1;
	}
	const diff = a - b;
	return dir === "asc" ? diff : -diff;
}

function sortValue(
	row: RankRow,
	key: SortKey,
	basis: ValueBasis,
): number | string | null {
	const { model } = row;
	switch (key) {
		case "name":
			return model.name.toLowerCase();
		case "pool":
			return model.pool;
		case "price":
			return model.input;
		case "value":
			return getValueScore(model, basis);
		case "intel":
			return model.intelNum;
		case "coding":
			return model.codingNum;
		case "arena":
			return model.arenaNum;
		case "taskCost":
			return model.taskCostNum;
		case "role":
			return model.valueRole.toLowerCase();
	}
}

export function usePriceVsRank(): UsePriceVsRankResult {
	const poolFilter = ref<PoolFilter>("all");
	const showSkip = ref(false);
	const valueBasis = ref<ValueBasis>("intel");
	const sortKey = ref<SortKey>("value");
	const sortDir = ref<SortDir>("desc");

	const rows = computed((): RankRow[] => {
		const basis = valueBasis.value;
		const filter = poolFilter.value;
		const ids = guideData.rankOrder.filter((id) => {
			const model = guideData.models[id];
			if (model.skip && !showSkip.value) {
				return false;
			}
			return true;
		});

		const mapped: RankRow[] = ids.map((id) => {
			const model = guideData.models[id];
			const isDimmed = filter !== "all" && model.pool !== filter;
			return {
				id,
				model,
				isDimmed,
				valueScore: getValueScore(model, basis),
			};
		});

		const key = sortKey.value;
		const dir = sortDir.value;
		return [...mapped].sort((a, b) => {
			const av = sortValue(a, key, basis);
			const bv = sortValue(b, key, basis);
			if (typeof av === "string" && typeof bv === "string") {
				const cmp = av.localeCompare(bv);
				return dir === "asc" ? cmp : -cmp;
			}
			return compareNullable(
				typeof av === "number" ? av : null,
				typeof bv === "number" ? bv : null,
				dir,
			);
		});
	});

	function setPoolFilter(filter: PoolFilter): void {
		poolFilter.value = filter;
	}

	function setShowSkip(value: boolean): void {
		showSkip.value = value;
	}

	function setValueBasis(basis: ValueBasis): void {
		valueBasis.value = basis;
		sortKey.value = "value";
		sortDir.value = "desc";
	}

	function toggleHeaderSort(key: SortKey): void {
		if (sortKey.value === key) {
			sortDir.value = sortDir.value === "asc" ? "desc" : "asc";
			return;
		}
		sortKey.value = key;
		sortDir.value = defaultDirForKey(key);
	}

	return {
		poolFilter: readonly(poolFilter),
		showSkip: readonly(showSkip),
		valueBasis: readonly(valueBasis),
		sortKey: readonly(sortKey),
		sortDir: readonly(sortDir),
		rows,
		setPoolFilter,
		setShowSkip,
		setValueBasis,
		toggleHeaderSort,
	};
}
