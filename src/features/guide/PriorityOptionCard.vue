<script setup lang="ts">
import { computed } from "vue";
import { formatListPrice } from "../guide-data/format-score";
import { guideData } from "../guide-data/guide-data";
import type { ModelRow } from "../guide-data/types";
import type { PriorityOrderRow } from "./use-guide";

const props = defineProps<{
	rank: number;
	row: PriorityOrderRow;
}>();

const model = computed((): ModelRow => guideData.models[props.row.modelId]);

const title = computed(() => {
	const effort =
		props.row.option.effort == null
			? "no effort control"
			: props.row.option.effort;
	const suffix = props.row.option.suffix ? ` ${props.row.option.suffix}` : "";
	return `${props.rank}. ${props.row.option.action} ${model.value.name} · ${effort}${suffix}`;
});

const price = computed(() =>
	formatListPrice(
		model.value.input,
		model.value.output,
		model.value.priceLabel,
	),
);

const poolLabel = computed(() =>
	model.value.pool === "incl" ? "included" : "3rd-party",
);
</script>

<template>
	<article class="border border-default rounded-lg p-3 flex flex-col gap-2">
		<div class="flex flex-wrap items-baseline gap-2">
			<h3 class="text-highlighted font-semibold m-0">{{ title }}</h3>
			<p class="text-muted m-0 ms-auto text-right">{{ price }}</p>
		</div>
		<div class="flex flex-wrap gap-2">
			<UBadge
				:color="model.pool === 'incl' ? 'primary' : 'neutral'"
				variant="subtle"
				size="sm"
			>
				{{ poolLabel }}
			</UBadge>
			<UBadge color="neutral" variant="outline" size="sm">
				{{ model.valueRole }}
			</UBadge>
		</div>
		<p class="text-default m-0">
			<span class="font-medium">Pros:</span>
			{{ row.option.pros }}
		</p>
		<p class="text-default m-0">
			<span class="font-medium">Cons:</span>
			{{ row.option.cons }}
		</p>
	</article>
</template>
