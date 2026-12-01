<script setup lang="ts">
import type { TableColumn } from "@nuxt/ui";
import { computed, h, resolveComponent } from "vue";
import { formatListPrice, formatScoreCell } from "../guide-data/format-score";
import { guideData } from "../guide-data/guide-data";
import {
	type RankRow,
	type SortKey,
	usePriceVsRank,
} from "./use-price-vs-rank";
import { VALUE_BASIS_LABEL } from "./value-score";

const UButton = resolveComponent("UButton");
const UTooltip = resolveComponent("UTooltip");

const {
	poolFilter,
	showSkip,
	valueBasis,
	sortKey,
	sortDir,
	rows,
	setPoolFilter,
	setShowSkip,
	setValueBasis,
	toggleHeaderSort,
} = usePriceVsRank();

const poolItems = [
	{ label: "All pools", value: "all" },
	{ label: "Included only", value: "incl" },
	{ label: "3rd-party only", value: "other" },
];

const basisItems = [
	{ label: "Intel", value: "intel" },
	{ label: "Coding", value: "coding" },
	{ label: "Arena", value: "arena" },
];

const helpByKey = computed(() => {
	const map = new Map<string, string>();
	for (const item of guideData.columnHelp) {
		map.set(item.key, item.body);
	}
	return map;
});

function sortMarker(key: SortKey): string {
	if (sortKey.value !== key) {
		return "";
	}
	return sortDir.value === "asc" ? " ↑" : " ↓";
}

function headerLabel(key: SortKey, label: string): string {
	return `${label}${sortMarker(key)}`;
}

function renderSortHeader(key: SortKey, label: string) {
	const tip = helpByKey.value.get(key) ?? label;
	return h(UTooltip, { text: tip }, () =>
		h(UButton, {
			color: "neutral",
			variant: "ghost",
			size: "xs",
			label: headerLabel(key, label),
			class: "-mx-2.5",
			onClick: () => {
				toggleHeaderSort(key);
			},
		}),
	);
}

const valueHeaderLabel = computed(
	() => `Value (${VALUE_BASIS_LABEL[valueBasis.value]})${sortMarker("value")}`,
);

const columns = computed((): TableColumn<RankRow>[] => [
	{
		id: "name",
		accessorFn: (row) => row.model.name,
		header: () => renderSortHeader("name", "Model"),
		cell: ({ row }) => {
			const prefix = row.original.isDimmed ? "· " : "";
			return `${prefix}${row.original.model.name}`;
		},
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "pool",
		accessorFn: (row) => row.model.pool,
		header: () => renderSortHeader("pool", "Pool"),
		cell: ({ row }) =>
			row.original.model.pool === "incl" ? "included" : "3rd-party",
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "price",
		accessorFn: (row) => row.model.input,
		header: () => renderSortHeader("price", "$/1M"),
		cell: ({ row }) =>
			formatListPrice(
				row.original.model.input,
				row.original.model.output,
				row.original.model.priceLabel,
			),
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "value",
		accessorFn: (row) => row.valueScore,
		header: () => {
			const tip = helpByKey.value.get("value") ?? "Value score";
			return h(UTooltip, { text: tip }, () =>
				h(UButton, {
					color: "neutral",
					variant: "ghost",
					size: "xs",
					label: valueHeaderLabel.value,
					class: "-mx-2.5",
					onClick: () => {
						toggleHeaderSort("value");
					},
				}),
			);
		},
		cell: ({ row }) => formatScoreCell(row.original.valueScore, "value"),
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "intel",
		accessorFn: (row) => row.model.intelNum,
		header: () => renderSortHeader("intel", "AA Intel"),
		cell: ({ row }) => formatScoreCell(row.original.model.intelNum),
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "coding",
		accessorFn: (row) => row.model.codingNum,
		header: () => renderSortHeader("coding", "Coding"),
		cell: ({ row }) => formatScoreCell(row.original.model.codingNum),
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "arena",
		accessorFn: (row) => row.model.arenaNum,
		header: () => renderSortHeader("arena", "Arena"),
		cell: ({ row }) => formatScoreCell(row.original.model.arenaNum),
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "taskCost",
		accessorFn: (row) => row.model.taskCostNum,
		header: () => renderSortHeader("taskCost", "$/task"),
		cell: ({ row }) =>
			formatScoreCell(row.original.model.taskCostNum, "currency"),
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
	{
		id: "role",
		accessorFn: (row) => row.model.valueRole,
		header: () => renderSortHeader("role", "Role"),
		cell: ({ row }) => row.original.model.valueRole,
		meta: {
			class: {
				td: (cell) => (cell.row.original.isDimmed ? "text-muted" : ""),
			},
		},
	},
]);

const poolModel = computed({
	get: (): string => poolFilter.value,
	set: (value: string | number | undefined): void => {
		if (value === "all" || value === "incl" || value === "other") {
			setPoolFilter(value);
		}
	},
});

const basisModel = computed({
	get: (): string => valueBasis.value,
	set: (value: string | number | undefined): void => {
		if (value === "intel" || value === "coding" || value === "arena") {
			setValueBasis(value);
		}
	},
});

const valueBlurb = computed(
	() =>
		`Value = ${VALUE_BASIS_LABEL[valueBasis.value]} ÷ blended list $/1M (min $2 in the denominator). Changing basis resorts by Value ↓.`,
);
</script>

<template>
	<div class="flex flex-col gap-4">
		<div class="flex flex-wrap items-center gap-2">
			<UToggleGroup v-model="poolModel" :items="poolItems" size="sm" />
			<UButton
				class="ms-auto"
				size="sm"
				:color="showSkip ? 'primary' : 'neutral'"
				:variant="showSkip ? 'soft' : 'ghost'"
				:label="showSkip ? 'Hide skip list' : 'Show skip list'"
				@click="setShowSkip(!showSkip)"
			/>
		</div>

		<div class="flex flex-col gap-2">
			<p class="text-muted text-sm font-medium m-0">Value score basis</p>
			<UToggleGroup v-model="basisModel" :items="basisItems" size="sm" />
			<p class="text-muted text-sm m-0">{{ valueBlurb }}</p>
		</div>

		<UTable sticky :data="rows" :columns="columns" class="max-h-[70vh]" />
		<p class="text-muted text-sm m-0">
			{{ guideData.copy.rankSources }} Value =
			{{ VALUE_BASIS_LABEL[valueBasis] }} ÷ max(blended list $/1M, $2).
		</p>
	</div>
</template>
