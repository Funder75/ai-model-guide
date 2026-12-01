<script setup lang="ts">
import { computed } from "vue";
import { guideData } from "../guide-data/guide-data";
import PriorityOptionCard from "./PriorityOptionCard.vue";
import { useGuide } from "./use-guide";

const {
	workTypes,
	workTypeId,
	taskId,
	preferIncluded,
	isMasterCollapsed,
	selectedWorkType,
	selectedTask,
	priorityOrder,
	selectWorkType,
	selectTask,
	setPreferIncluded,
	setMasterCollapsed,
} = useGuide();

const preferItems = [
	{ label: "Best fit first", value: "best" },
	{ label: "Prefer included first", value: "included" },
];

const preferValue = computed({
	get: (): string => (preferIncluded.value ? "included" : "best"),
	set: (value: string | number | undefined): void => {
		setPreferIncluded(value === "included");
	},
});

const effortRows = computed(() =>
	selectedWorkType.value.effort.map((row) => ({
		level: row.level,
		when: row.when,
	})),
);

const effortColumns = [
	{ accessorKey: "level", header: "Setting" },
	{ accessorKey: "when", header: "When to use" },
];
</script>

<template>
	<div class="flex gap-4 items-start">
		<aside
			v-if="!isMasterCollapsed"
			class="w-64 shrink-0 flex flex-col gap-3"
			aria-label="Work type and task"
		>
			<div class="flex items-center gap-2">
				<p class="text-muted text-sm font-medium m-0">Work type</p>
				<UButton
					class="ms-auto"
					color="neutral"
					variant="ghost"
					size="xs"
					label="Collapse «"
					@click="setMasterCollapsed(true)"
				/>
			</div>
			<UButton
				v-for="wt in workTypes"
				:key="wt.id"
				block
				size="sm"
				:color="workTypeId === wt.id ? 'primary' : 'neutral'"
				:variant="workTypeId === wt.id ? 'soft' : 'ghost'"
				:label="wt.label"
				class="justify-start"
				@click="selectWorkType(wt.id)"
			/>
			<div class="border-t border-default pt-3 flex flex-col gap-2">
				<p class="text-muted text-sm font-medium m-0">Task</p>
				<UButton
					v-for="task in selectedWorkType.tasks"
					:key="task.id"
					block
					size="sm"
					:color="taskId === task.id ? 'primary' : 'neutral'"
					:variant="taskId === task.id ? 'soft' : 'ghost'"
					:label="task.title"
					class="justify-start"
					@click="selectTask(task.id)"
				/>
			</div>
		</aside>
		<aside v-else class="w-10 shrink-0">
			<UButton
				color="neutral"
				variant="soft"
				size="sm"
				label="»"
				title="Expand work type / task"
				@click="setMasterCollapsed(false)"
			/>
		</aside>

		<section class="min-w-0 flex-1 flex flex-col gap-4">
			<div class="flex flex-wrap items-center gap-2">
				<p class="text-muted text-sm font-medium m-0">
					3rd-party model priority
				</p>
				<UToggleGroup v-model="preferValue" :items="preferItems" size="sm" />
			</div>
			<p class="text-muted text-sm m-0">
				{{
					preferIncluded
						? "Included-pool options first, then 3rd-party — relative order kept within each group."
						: "Keep the recommended order (best fit for this task first)."
				}}
			</p>

			<div class="flex flex-col gap-3">
				<h2 class="text-highlighted text-lg font-semibold m-0">
					Priority order
				</h2>
				<p v-if="selectedTask.note" class="text-muted m-0">
					{{ selectedTask.note }}
				</p>
				<PriorityOptionCard
					v-for="(row, index) in priorityOrder"
					:key="`${row.modelId}-${index}`"
					:rank="index + 1"
					:row="row"
				/>
			</div>

			<div class="flex flex-col gap-2">
				<h2 class="text-highlighted text-lg font-semibold m-0">
					Effort for this work type
				</h2>
				<UTable :data="effortRows" :columns="effortColumns" />
				<p class="text-muted text-sm m-0">{{ guideData.copy.effortNote }}</p>
			</div>

			<div class="flex flex-col gap-2">
				<h2 class="text-highlighted text-lg font-semibold m-0">
					Suggested skills for this task
				</h2>
				<p v-if="selectedWorkType.skillsNote" class="text-muted text-sm m-0">
					{{ selectedWorkType.skillsNote }}
				</p>
				<article
					v-for="skill in selectedTask.skills"
					:key="skill.name"
					class="border border-default rounded-lg p-3 flex flex-col gap-1"
				>
					<div class="flex flex-wrap items-center gap-2">
						<h3 class="text-highlighted font-semibold m-0">{{ skill.name }}</h3>
						<UBadge
							v-if="skill.status === 'ready'"
							color="primary"
							variant="subtle"
							size="sm"
						>
							in your setup
						</UBadge>
						<UBadge color="neutral" variant="outline" size="sm">{{
							skill.source
						}}</UBadge>
					</div>
					<p class="text-default text-sm m-0">{{ skill.why }}</p>
				</article>
			</div>
		</section>
	</div>
</template>
