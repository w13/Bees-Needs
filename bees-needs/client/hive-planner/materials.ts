import { MeshStandardMaterial } from "three";

export function createMaterials() {
	return {
		bottom: new MeshStandardMaterial({ color: 0x7a5c18, roughness: 0.88, metalness: 0.02 }),
		deep: new MeshStandardMaterial({ color: 0xb87808, roughness: 0.72, metalness: 0.03 }),
		super: new MeshStandardMaterial({ color: 0xc99214, roughness: 0.68, metalness: 0.04 }),
		cover: new MeshStandardMaterial({ color: 0x967010, roughness: 0.82, metalness: 0.02 }),
		lid: new MeshStandardMaterial({ color: 0x5c5a52, roughness: 0.62, metalness: 0.12 }),
	};
}

export function createTrimMaterial() {
	return new MeshStandardMaterial({
		color: 0x5a4018,
		roughness: 0.9,
		metalness: 0.02,
		polygonOffset: true,
		polygonOffsetFactor: 3,
		polygonOffsetUnits: 3,
		depthWrite: true,
	});
}

export function createGrooveMaterial(baseColor: number) {
	return new MeshStandardMaterial({
		color: baseColor,
		roughness: 0.95,
		metalness: 0,
		polygonOffset: true,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 2,
	});
}

export function createShellMaterial(base: MeshStandardMaterial) {
	const mat = base.clone();
	mat.polygonOffset = true;
	mat.polygonOffsetFactor = 1;
	mat.polygonOffsetUnits = 1;
	return mat;
}
