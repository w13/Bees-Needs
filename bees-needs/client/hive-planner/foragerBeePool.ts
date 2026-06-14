import { Group, Mesh, MeshStandardMaterial } from "three";
import type { BeeGeometryKit } from "./beeGeometry";
import { disposeGroup } from "./sceneUtils";

type ForagerPhase = "cooldown" | "spawning" | "circling" | "departing";

interface ForagerState {
	group: Group;
	wingL: Mesh;
	wingR: Mesh;
	phase: ForagerPhase;
	phaseStart: number;
	cooldownDuration: number;
	departAngle: number;
	departSpeed: number;
	circleRadius: number;
	circleSpeed: number;
	circleLaps: number;
	flutterPhase: number;
	size: number;
}

const FORAGER_COUNT = 12;
const ENTRANCE_Y = 0.02;
const ENTRANCE_Z = 0.46;

export class ForagerBeePool {
	private foragers: ForagerState[] = [];

	init(kit: BeeGeometryKit, parent: Group) {
		for (let i = 0; i < FORAGER_COUNT; i++) {
			const sz = 0.8 + Math.random() * 0.45;
			const { group, wingL, wingR } = kit.createBee(sz, { visible: false });
			parent.add(group);

			this.foragers.push({
				group,
				wingL,
				wingR,
				phase: "cooldown",
				phaseStart: -Math.random() * 18 - i * 0.4,
				cooldownDuration: 2 + Math.random() * 8,
				departAngle: 0,
				departSpeed: 0,
				circleRadius: 0,
				circleSpeed: 0,
				circleLaps: 0,
				flutterPhase: Math.random() * Math.PI * 2,
				size: sz,
			});
		}
	}

	update(dt: number, now: number) {
		for (const f of this.foragers) {
			const elapsed = now - f.phaseStart;
			f.flutterPhase += dt * 14;

			if (f.phase === "cooldown") {
				f.group.visible = false;
				if (elapsed > f.cooldownDuration) {
					f.phase = "spawning";
					f.phaseStart = now;
					f.group.visible = true;
					f.group.position.set(0, ENTRANCE_Y, ENTRANCE_Z);
					f.group.scale.setScalar(0.1);
					f.departAngle = (Math.random() - 0.5) * Math.PI * 0.9;
					f.departSpeed = 0.06 + Math.random() * 0.14;
					f.circleRadius = 0.5 + Math.random() * 0.2;
					f.circleSpeed = 0.2 + Math.random() * 0.3;
					f.circleLaps = 1.5 + Math.random() * 2.5;
				}
			} else if (f.phase === "spawning") {
				const t = Math.min(elapsed / 0.6, 1);
				f.group.scale.setScalar(0.1 + t * 0.9 * f.size);
				if (t >= 1) {
					f.phase = "circling";
					f.phaseStart = now;
				}
			} else if (f.phase === "circling") {
				const circleDuration = f.circleLaps / f.circleSpeed;
				const t = Math.min(elapsed / circleDuration, 1);
				const angle = elapsed * f.circleSpeed * Math.PI * 2;
				const r = f.circleRadius + t * 0.35;
				const wobbleX = Math.sin(angle * 2.3) * 0.08;
				const wobbleZ = Math.cos(angle * 1.7) * 0.06;
				f.group.position.set(
					Math.cos(angle) * r + wobbleX,
					ENTRANCE_Y + t * 0.35 + Math.sin(angle * 0.8) * 0.06,
					ENTRANCE_Z + Math.sin(angle * 0.6) * r * 0.6 + wobbleZ,
				);
				f.group.rotation.y = -angle + Math.PI / 2;
				f.group.rotation.x = -0.15 + Math.sin(angle * 1.3) * 0.08;
				if (t >= 1) {
					f.phase = "departing";
					f.phaseStart = now;
				}
			} else if (f.phase === "departing") {
				const t = Math.min(elapsed / 3, 1);
				const dist = t * 3.5;
				const spiralAngle = f.departAngle + Math.sin(t * Math.PI * 2) * 0.3;
				f.group.position.set(
					Math.cos(spiralAngle) * dist,
					ENTRANCE_Y + t * 1.5 + Math.sin(t * 3) * 0.15,
					ENTRANCE_Z + Math.sin(spiralAngle) * dist,
				);
				f.group.rotation.y = -spiralAngle + Math.PI / 2;
				f.group.rotation.x = -0.2 + Math.sin(t * 2) * 0.1;
				f.group.traverse((child) => {
					if (child instanceof Mesh && Array.isArray(child.material)) return;
					if (child instanceof Mesh && (child.material as MeshStandardMaterial).transparent) {
						(child.material as MeshStandardMaterial).opacity = 0.28 * (1 - t);
					}
				});
				if (t >= 1) {
					f.phase = "cooldown";
					f.phaseStart = now;
					f.cooldownDuration = 2.5 + Math.random() * 9;
					f.group.visible = false;
					(f.wingL.material as MeshStandardMaterial).opacity = 0.28;
					(f.wingR.material as MeshStandardMaterial).opacity = 0.28;
				}
			}

			if (f.group.visible) {
				const flicker = 0.6 + Math.sin(f.flutterPhase) * 0.4;
				const blurOpacity = 0.15 + flicker * 0.15;
				(f.wingL.material as MeshStandardMaterial).opacity = blurOpacity;
				(f.wingR.material as MeshStandardMaterial).opacity = blurOpacity;
			}
		}
	}

	dispose() {
		for (const f of this.foragers) {
			disposeGroup(f.group);
		}
		this.foragers.length = 0;
	}
}
