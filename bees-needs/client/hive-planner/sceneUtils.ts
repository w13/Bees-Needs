import { Group, Mesh } from "three";

export function disposeGroup(group: Group) {
	group.traverse((child) => {
		if (child instanceof Mesh) {
			child.geometry.dispose();
			if (Array.isArray(child.material)) {
				for (const m of child.material) m.dispose();
			} else {
				child.material.dispose();
			}
		}
	});
}

export function smoothstep(t: number): number {
	const c = Math.max(0, Math.min(1, t));
	return c * c * (3 - 2 * c);
}
