import { Vector3 } from "three";

/** Push smoker position outside the hive bounding volume. */
export function clampSmokerDrag(x: number, y: number, z: number, hiveHeight: number): Vector3 {
	const hiveCenterY = hiveHeight / 2;
	const halfW = 0.48;
	const halfD = 0.48;
	const halfH = hiveHeight / 2;
	const margin = 0.16;
	const smokerRadius = 0.12;

	let px = x;
	let py = Math.max(0.12, Math.min(0.45, y));
	let pz = z;

	const cx = Math.max(-halfW, Math.min(halfW, px));
	const cy = Math.max(hiveCenterY - halfH, Math.min(hiveCenterY + halfH, py));
	const cz = Math.max(-halfD, Math.min(halfD, pz));

	let dx = px - cx;
	let dy = py - cy;
	let dz = pz - cz;
	let distSq = dx * dx + dy * dy + dz * dz;
	const minDist = smokerRadius + margin;

	if (distSq < minDist * minDist) {
		let dist = Math.sqrt(distSq);
		if (dist < 1e-5) {
			dx = 0.72;
			dy = 0;
			dz = 0.58;
			dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
		}
		const scale = minDist / dist;
		px = cx + dx * scale;
		py = cy + dy * scale;
		pz = cz + dz * scale;
	}

	return new Vector3(px, py, pz);
}
