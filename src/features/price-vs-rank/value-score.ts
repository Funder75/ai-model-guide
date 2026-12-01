/**
 * Pure Value score derivation for Price vs rank (quality ÷ blended list $/1M with $2 floor).
 * Does not own filter/sort UI state or format display cells.
 */
import type { ModelRow, ValueBasis } from "../guide-data/types";

/** Soft floor on the cost denominator only — stops ultra-cheap models from runaway Value. */
const VALUE_COST_FLOOR = 2;

export const VALUE_BASIS_LABEL: Record<ValueBasis, string> = {
	intel: "AA Intel",
	coding: "Coding Agent",
	arena: "Arena Text",
};

function qualityForBasis(model: ModelRow, basis: ValueBasis): number | null {
	switch (basis) {
		case "intel":
			return model.intelNum;
		case "coding":
			return model.codingNum;
		case "arena":
			return model.arenaNum;
	}
}

/**
 * Value = selected quality ÷ max(blended list $/1M, $2).
 * Blended list $/1M = input + output / 3. Null when quality or list input is missing.
 */
export function getValueScore(
	model: ModelRow,
	basis: ValueBasis,
): number | null {
	const quality = qualityForBasis(model, basis);
	if (quality == null || model.input == null) {
		return null;
	}
	const output = model.output ?? 0;
	const blended = model.input + output / 3;
	const cost = Math.max(blended, VALUE_COST_FLOOR);
	if (cost <= 0) {
		return null;
	}
	return Math.round((quality / cost) * 100) / 100;
}
