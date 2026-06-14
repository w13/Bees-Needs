import { Group, Mesh, MeshStandardMaterial, Vector3 } from "three";
import type { BeeState } from "./ambientBeeSimulation";
import { scatterBeesNearBox } from "./ambientBeeSimulation";
import type { BeeGeometryKit } from "./beeGeometry";
import { smoothstep } from "./sceneUtils";

export const ERUPTION_POOL = 52;

export type BoxEruptionKind = "brood" | "super";

export interface EruptionProfile {
	kind: BoxEruptionKind;
	burstCount: number;
	burstAcc: number;
	/** 0–1: share of nearby ambient bees that take flight */
	scatterStrength: number;
	emitBase: number;
	emitSlide: number;
	maxSpawnMin: number;
	maxSpawnMax: number;
}

/** Brood boxes hold most of the colony; supers usually carry a lighter bee cover. */
export const ERUPTION_PROFILES: Record<BoxEruptionKind, EruptionProfile> = {
	brood: {
		kind: "brood",
		burstCount: 18,
		burstAcc: 14,
		scatterStrength: 1,
		emitBase: 10,
		emitSlide: 28,
		maxSpawnMin: 3,
		maxSpawnMax: 6,
	},
	super: {
		kind: "super",
		burstCount: 4,
		burstAcc: 2,
		scatterStrength: 0.3,
		emitBase: 1.5,
		emitSlide: 4,
		maxSpawnMin: 1,
		maxSpawnMax: 2,
	},
};

export function eruptionKindForLabel(label: string): BoxEruptionKind | null {
	if (label === "Deep brood") return "brood";
	if (label === "Honey super") return "super";
	return null;
}

export interface EruptionFocusState {
	active: boolean;
	mesh: Mesh | null;
	slideTarget: number;
	slide: number;
	slidePhaseEnd: number;
}

interface EruptionBee {
	group: Group;
	wingL: Mesh;
	wingR: Mesh;
	active: boolean;
	life: number;
	maxLife: number;
	vx: number;
	vy: number;
	vz: number;
	flutterPhase: number;
	turbFreq: number;
	turbPhase: number;
}

const worldFocus = new Vector3();

export class EruptionBeePool {
	private bees: EruptionBee[] = [];
	private emitAcc = 0;
	private activeProfile: EruptionProfile | null = null;

	init(kit: BeeGeometryKit, parent: Group) {
		for (let i = 0; i < ERUPTION_POOL; i++) {
			const sz = 0.75 + Math.random() * 0.45;
			const { group, wingL, wingR } = kit.createBee(sz, {
				visible: false,
				cloneWingMaterial: true,
			});
			parent.add(group);
			this.bees.push({
				group,
				wingL,
				wingR,
				active: false,
				life: 99,
				maxLife: 1,
				vx: 0,
				vy: 0,
				vz: 0,
				flutterPhase: Math.random() * Math.PI * 2,
				turbFreq: 3.5 + Math.random() * 11,
				turbPhase: Math.random() * Math.PI * 2,
			});
		}
	}

	trigger(mesh: Mesh, ambientBees: BeeState[], profile: EruptionProfile) {
		this.activeProfile = profile;
		this.emitAcc = profile.burstAcc;
		for (let i = 0; i < profile.burstCount; i++) this.spawnBee(mesh);
		const boxY = mesh.position.y;
		const boxH = (mesh.userData.boxHeight as number) ?? 0.28;
		scatterBeesNearBox(ambientBees, boxY, boxH, performance.now() * 0.001, profile.scatterStrength);
	}

	clearProfile() {
		this.activeProfile = null;
		this.emitAcc = 0;
	}

	update(dt: number, focusState: EruptionFocusState) {
		for (const bee of this.bees) {
			if (!bee.active) continue;
			bee.life += dt;
			if (bee.life >= bee.maxLife) {
				bee.active = false;
				bee.group.visible = false;
				continue;
			}

			bee.turbPhase += dt * bee.turbFreq;
			bee.vx += Math.sin(bee.turbPhase) * 0.62 * dt;
			bee.vy += Math.cos(bee.turbPhase * 1.37) * 0.42 * dt;
			bee.vz += Math.sin(bee.turbPhase * 0.83) * 0.58 * dt;
			if (Math.random() < dt * 5.5) {
				bee.vx += (Math.random() - 0.5) * 0.45;
				bee.vy += (Math.random() - 0.35) * 0.35;
				bee.vz += (Math.random() - 0.5) * 0.45;
			}

			bee.vy += dt * 0.03;
			bee.vx *= 0.982;
			bee.vy *= 0.986;
			bee.vz *= 0.982;
			bee.group.position.x += bee.vx * dt;
			bee.group.position.y += bee.vy * dt;
			bee.group.position.z += bee.vz * dt;

			const targetYaw = Math.atan2(bee.vx, bee.vz);
			const targetPitch = -Math.atan2(bee.vy, Math.sqrt(bee.vx * bee.vx + bee.vz * bee.vz)) * 0.75;
			bee.group.rotation.y += (targetYaw - bee.group.rotation.y) * Math.min(1, dt * 14);
			bee.group.rotation.x += (targetPitch - bee.group.rotation.x) * Math.min(1, dt * 10);
			bee.group.rotation.z += Math.sin(bee.turbPhase * 2.1) * 0.06 * dt;

			bee.flutterPhase += dt * (24 + bee.turbFreq * 1.4);
			const flicker = 0.55 + Math.sin(bee.flutterPhase) * 0.45;
			const lifeT = bee.life / bee.maxLife;
			const fade = lifeT < 0.08 ? lifeT / 0.08 : lifeT > 0.72 ? 1 - (lifeT - 0.72) / 0.28 : 1;
			const wingOpacity = 0.22 + flicker * 0.2;
			(bee.wingL.material as MeshStandardMaterial).opacity = wingOpacity * fade;
			(bee.wingR.material as MeshStandardMaterial).opacity = wingOpacity * fade;
		}

		const profile = focusState.active ? this.activeProfile : null;
		if (
			profile &&
			focusState.mesh &&
			focusState.slideTarget === 1 &&
			focusState.slide < 0.98
		) {
			const master = smoothstep(focusState.slide);
			const slideT = Math.min(1, master / focusState.slidePhaseEnd);
			const slideEase = smoothstep(slideT);
			this.emitAcc += dt * (profile.emitBase + slideEase * profile.emitSlide);
			let spawned = 0;
			const maxSpawn =
				profile.maxSpawnMin +
				Math.floor(Math.random() * (profile.maxSpawnMax - profile.maxSpawnMin + 1));
			while (this.emitAcc >= 1 && spawned < maxSpawn) {
				this.spawnBee(focusState.mesh);
				this.emitAcc -= 0.85 + Math.random() * 0.5;
				spawned++;
			}
		}
	}

	private spawnBee(mesh: Mesh) {
		const bee = this.bees.find((b) => !b.active);
		if (!bee) return;

		const w = (mesh.userData.boxWidth as number) ?? 0.9;
		const h = (mesh.userData.boxHeight as number) ?? 0.28;
		const d = (mesh.userData.boxDepth as number) ?? 0.9;
		mesh.getWorldPosition(worldFocus);

		bee.group.position.set(
			worldFocus.x + (Math.random() - 0.5) * w * 0.88,
			worldFocus.y + (Math.random() - 0.5) * h * 0.78,
			worldFocus.z + d * (0.12 + Math.random() * 0.38),
		);

		const yaw = Math.random() * Math.PI * 2;
		const pitch = 0.1 + Math.random() * 0.95;
		const spd = 0.22 + Math.random() * 0.78;
		bee.vx = Math.cos(yaw) * Math.cos(pitch) * spd + (Math.random() - 0.5) * 0.32;
		bee.vy = Math.sin(pitch) * spd * (0.45 + Math.random() * 0.9);
		bee.vz = Math.sin(yaw) * Math.cos(pitch) * spd + (Math.random() - 0.5) * 0.32;
		bee.life = 0;
		bee.maxLife = 1.2 + Math.random() * 2.1;
		bee.flutterPhase = Math.random() * Math.PI * 2;
		bee.turbFreq = 3.5 + Math.random() * 11;
		bee.turbPhase = Math.random() * Math.PI * 2;
		bee.active = true;
		bee.group.visible = true;
		bee.group.traverse((child) => {
			if (child instanceof Mesh) {
				const mat = child.material as MeshStandardMaterial;
				if (mat.transparent) mat.opacity = mat.userData.baseOpacity ?? 0.28;
			}
		});
	}

	dispose() {
		for (const bee of this.bees) {
			bee.group.parent?.remove(bee.group);
		}
		this.bees.length = 0;
		this.activeProfile = null;
	}
}
