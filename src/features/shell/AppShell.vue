<script setup lang="ts">
import { computed, ref } from "vue";
import GuidePage from "../guide/GuidePage.vue";
import { guideData } from "../guide-data/guide-data";
import type { PageId } from "../guide-data/types";
import PriceVsRankPage from "../price-vs-rank/PriceVsRankPage.vue";

const GITHUB_REPO_URL = "https://github.com/Funder75/ai-model-guide";

const page = ref<PageId>("guide");
const isHelpOpen = ref(false);

const tabItems = [
	{ label: "Guide", value: "guide" },
	{ label: "Price vs rank", value: "rank" },
];

const pageModel = computed({
	get: (): string => page.value,
	set: (value: string | number | undefined): void => {
		if (value === "guide" || value === "rank") {
			page.value = value;
		}
	},
});

const helpTitle = computed(() =>
	page.value === "guide" ? "How to read Guide" : "How to read Price vs rank",
);
</script>

<template>
	<div class="min-h-screen flex flex-col">
		<header
			class="border-b border-default px-4 py-3 flex flex-wrap items-center gap-3"
		>
			<h1 class="text-highlighted text-xl font-semibold m-0">AI model guide</h1>
			<UTabs
				v-model="pageModel"
				:items="tabItems"
				:content="false"
				size="sm"
				class="w-auto"
			/>
			<p class="text-muted text-sm m-0 ms-auto">
				Updated {{ guideData.updated }}
			</p>
			<UColorModeSwitch color="neutral" size="sm" />
			<UButton
				color="neutral"
				variant="ghost"
				size="sm"
				icon="i-simple-icons:github"
				label="GitHub"
				:to="GITHUB_REPO_URL"
				target="_blank"
				title="View source on GitHub"
				aria-label="View source on GitHub"
			/>
			<UButton
				color="neutral"
				variant="ghost"
				size="sm"
				square
				icon="i-lucide-circle-help"
				title="How to read this page"
				aria-label="How to read this page"
				@click="isHelpOpen = true"
			/>
		</header>

		<main class="p-4 flex-1">
			<GuidePage v-if="page === 'guide'" />
			<PriceVsRankPage v-else />
		</main>

		<USlideover v-model:open="isHelpOpen" :title="helpTitle">
			<template #body>
				<div v-if="page === 'guide'" class="flex flex-col gap-3 p-1">
					<p class="text-default m-0">
						Left panel picks what you are looking up (work type and task)—that
						is navigation, not a model ranking.
					</p>
					<p class="text-default m-0">
						Priority order lists models with pros and cons. Later options are
						still valid choices; use them when earlier ones are not enough.
					</p>
					<p class="text-default m-0">
						Best fit first vs Prefer included first reorders how 3rd-party vs
						included models appear. Effort and skills are reference for the
						selected work type / task.
					</p>
				</div>
				<div v-else class="flex flex-col gap-3 p-1">
					<p class="text-default m-0">
						This table compares models by list price and public score fields.
						Click a column header to sort; hover a header for what that column
						means.
					</p>
					<p class="text-default m-0">
						Pool filter highlights Included vs 3rd-party without hiding the
						other rows (· marks dimmed). Value basis switches which quality
						score feeds the Value column.
					</p>
					<p class="text-default m-0">
						Skip-list models are usually poor value for private work—show them
						only when you want the full catalog.
					</p>
				</div>
			</template>
		</USlideover>
	</div>
</template>
