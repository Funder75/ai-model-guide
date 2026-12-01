/**
 * Owns Guide selection state (work type, task, prefer-included) and builds Priority order.
 * Does not own shell page switching, Price vs rank filters, or catalog authoring.
 */
import { type ComputedRef, computed, type Ref, readonly, ref } from "vue";
import { guideData, type ModelId } from "../guide-data/guide-data";
import type { PriorityOption, Task, WorkType } from "../guide-data/types";

export interface PriorityOrderRow {
	modelId: ModelId;
	option: PriorityOption<ModelId>;
}

export interface UseGuideResult {
	workTypes: readonly WorkType<ModelId>[];
	workTypeId: Readonly<Ref<string>>;
	taskId: Readonly<Ref<string>>;
	preferIncluded: Readonly<Ref<boolean>>;
	isMasterCollapsed: Readonly<Ref<boolean>>;
	selectedWorkType: ComputedRef<WorkType<ModelId>>;
	selectedTask: ComputedRef<Task<ModelId>>;
	priorityOrder: ComputedRef<PriorityOrderRow[]>;
	selectWorkType: (id: string) => void;
	selectTask: (id: string) => void;
	setPreferIncluded: (value: boolean) => void;
	setMasterCollapsed: (value: boolean) => void;
}

function firstWorkType(): WorkType<ModelId> {
	return guideData.workTypes[0];
}

function firstTask(workType: WorkType<ModelId>): Task<ModelId> {
	return workType.tasks[0];
}

/**
 * Builds Priority order from the task’s ordered options. Prefer-included lists
 * included-pool options before 3rd-party, preserving relative order within each group.
 */
export function buildPriorityOrder(
	options: readonly PriorityOption<ModelId>[],
	preferIncludedFirst: boolean,
): PriorityOrderRow[] {
	const rows: PriorityOrderRow[] = options.map((option) => ({
		modelId: option.model,
		option,
	}));
	if (!preferIncludedFirst) {
		return rows;
	}
	const included: PriorityOrderRow[] = [];
	const other: PriorityOrderRow[] = [];
	for (const row of rows) {
		const model = guideData.models[row.modelId];
		if (model.pool === "incl") {
			included.push(row);
		} else {
			other.push(row);
		}
	}
	return [...included, ...other];
}

export function useGuide(): UseGuideResult {
	const initialType = firstWorkType();
	const workTypeId = ref(initialType.id);
	const taskId = ref(firstTask(initialType).id);
	const preferIncluded = ref(false);
	const isMasterCollapsed = ref(false);

	const selectedWorkType = computed((): WorkType<ModelId> => {
		const found = guideData.workTypes.find((wt) => wt.id === workTypeId.value);
		return found ?? firstWorkType();
	});

	const selectedTask = computed((): Task<ModelId> => {
		const tasks = selectedWorkType.value.tasks;
		const found = tasks.find((task) => task.id === taskId.value);
		return found ?? firstTask(selectedWorkType.value);
	});

	const priorityOrder = computed((): PriorityOrderRow[] =>
		buildPriorityOrder(selectedTask.value.options, preferIncluded.value),
	);

	function selectWorkType(id: string): void {
		const next = guideData.workTypes.find((wt) => wt.id === id);
		if (!next) {
			return;
		}
		workTypeId.value = next.id;
		const stillValid = next.tasks.some((task) => task.id === taskId.value);
		if (!stillValid) {
			taskId.value = firstTask(next).id;
		}
	}

	function selectTask(id: string): void {
		const exists = selectedWorkType.value.tasks.some((task) => task.id === id);
		if (!exists) {
			return;
		}
		taskId.value = id;
	}

	function setPreferIncluded(value: boolean): void {
		preferIncluded.value = value;
	}

	function setMasterCollapsed(value: boolean): void {
		isMasterCollapsed.value = value;
	}

	return {
		workTypes: guideData.workTypes,
		workTypeId: readonly(workTypeId),
		taskId: readonly(taskId),
		preferIncluded: readonly(preferIncluded),
		isMasterCollapsed: readonly(isMasterCollapsed),
		selectedWorkType,
		selectedTask,
		priorityOrder,
		selectWorkType,
		selectTask,
		setPreferIncluded,
		setMasterCollapsed,
	};
}
