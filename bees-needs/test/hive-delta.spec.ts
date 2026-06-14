import { describe, it, expect } from "vitest";
import { computeHiveDelta, resolveTaskFromDelta } from "../src/engine/hive-delta";

describe("hive-delta", () => {
	it("returns routine inspection when no changes", () => {
		const config = { deepBroodBoxes: 2, honeySupers: 1, framesPerBox: 10 };
		const delta = computeHiveDelta(config, config);
		const task = resolveTaskFromDelta(delta, config);
		expect(task?.playbookId).toBe("routine-inspection");
	});

	it("suggests super-add when adding supers", () => {
		const current = { deepBroodBoxes: 2, honeySupers: 1, framesPerBox: 10 };
		const target = { deepBroodBoxes: 2, honeySupers: 3, framesPerBox: 10 };
		const delta = computeHiveDelta(current, target);
		const task = resolveTaskFromDelta(delta, current);
		expect(task?.playbookId).toBe("super-add");
		expect(task?.variables.superCount).toBe(2);
	});

	it("suggests super-remove when removing supers", () => {
		const current = { deepBroodBoxes: 2, honeySupers: 3, framesPerBox: 10 };
		const target = { deepBroodBoxes: 2, honeySupers: 1, framesPerBox: 10 };
		const delta = computeHiveDelta(current, target);
		const task = resolveTaskFromDelta(delta, current);
		expect(task?.playbookId).toBe("super-remove");
		expect(task?.variables.superCount).toBe(2);
	});

	it("suggests split-install for empty hive", () => {
		const current = { deepBroodBoxes: 0, honeySupers: 0, framesPerBox: 10 };
		const target = { deepBroodBoxes: 2, honeySupers: 0, framesPerBox: 10 };
		const delta = computeHiveDelta(current, target);
		const task = resolveTaskFromDelta(delta, current);
		expect(task?.playbookId).toBe("split-install");
	});

	it("suggests brood-box-add when adding deeps", () => {
		const current = { deepBroodBoxes: 1, honeySupers: 0, framesPerBox: 10 };
		const target = { deepBroodBoxes: 2, honeySupers: 0, framesPerBox: 10 };
		const delta = computeHiveDelta(current, target);
		const task = resolveTaskFromDelta(delta, current);
		expect(task?.playbookId).toBe("brood-box-add");
		expect(task?.variables.boxCount).toBe(1);
	});
});
