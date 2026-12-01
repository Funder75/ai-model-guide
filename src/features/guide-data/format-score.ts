/**
 * Formats catalog numeric score / cost fields for table display cells.
 * Does not author parallel display strings on ModelRow; callers pass the stored numeric.
 */

export type ScoreFormatStyle = "plain" | "currency" | "value";

/**
 * Returns the display string for AA Intel, Coding, Arena, $/task, or Value cells.
 * Null becomes an em dash; currency prefixes `$`; value uses two decimal places.
 */
export function formatScoreCell(
	value: number | null,
	style: ScoreFormatStyle = "plain",
): string {
	if (value == null) {
		return "—";
	}
	if (style === "currency") {
		const rounded = Math.round(value * 100) / 100;
		const body = Number.isInteger(rounded)
			? String(rounded)
			: rounded.toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
		return `$${body}`;
	}
	if (style === "value") {
		return value.toFixed(2);
	}
	if (Number.isInteger(value)) {
		return String(value);
	}
	return String(value);
}

/**
 * Formats list $/1M for a model: priceLabel when set, else `$input / $output`, else em dash.
 */
export function formatListPrice(
	input: number | null,
	output: number | null,
	priceLabel?: string,
): string {
	if (priceLabel !== undefined) {
		return priceLabel;
	}
	if (input == null || output == null) {
		return "—";
	}
	const fmt = (n: number): string =>
		Number.isInteger(n)
			? String(n)
			: n.toFixed(2).replace(/0$/, "").replace(/\.0$/, "");
	return `$${fmt(input)} / $${fmt(output)}`;
}
