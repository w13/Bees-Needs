import {
	Group,
	Mesh,
	MeshBasicMaterial,
	SphereGeometry,
	Vector3,
} from "three";

interface SmokeParticle {
	mesh: Mesh;
	life: number;
	maxLife: number;
	vx: number;
	vy: number;
	vz: number;
	peakOpacity: number;
}

const SMOKE_POOL = 140;
const SPOUT_LOCAL = new Vector3(0, 0.265, 0.095);
const SPRAY_DIR_LOCAL = new Vector3(0.04, 0.55, 0.83).normalize();
const sprayScratch = new Vector3();
const spoutWorld = new Vector3();
const sprayWorld = new Vector3();

function spawnSmoke(p: SmokeParticle, dragging: boolean, smokerGroup: Group) {
	p.life = 0;
	p.maxLife = dragging ? 0.35 + Math.random() * 0.45 : 1.2 + Math.random() * 0.8;
	const speed = dragging ? 0.55 + Math.random() * 0.35 : 0.07 + Math.random() * 0.05;
	const cone = dragging ? 0.42 : 0.14;
	p.peakOpacity = dragging ? 0.22 + Math.random() * 0.22 : 0.06 + Math.random() * 0.04;

	spoutWorld.copy(SPOUT_LOCAL);
	smokerGroup.localToWorld(spoutWorld);
	p.mesh.position.copy(spoutWorld);

	sprayWorld.copy(SPRAY_DIR_LOCAL).transformDirection(smokerGroup.matrixWorld);
	sprayScratch
		.set(
			sprayWorld.x + (Math.random() - 0.5) * cone,
			sprayWorld.y + (Math.random() - 0.5) * cone * 0.55,
			sprayWorld.z + (Math.random() - 0.5) * cone,
		)
		.normalize();
	p.vx = sprayScratch.x * speed + (Math.random() - 0.5) * (dragging ? 0.06 : 0.02);
	p.vy = sprayScratch.y * speed + (dragging ? 0.04 : 0.02);
	p.vz = sprayScratch.z * speed + (Math.random() - 0.5) * (dragging ? 0.06 : 0.02);

	const startScale = dragging ? 0.1 + Math.random() * 0.06 : 0.07;
	p.mesh.scale.setScalar(startScale);
	p.mesh.visible = true;
	(p.mesh.material as MeshBasicMaterial).opacity = 0;
}

export class SmokeSystem {
	private smokeGeo: SphereGeometry;
	private particles: SmokeParticle[] = [];
	private emitAcc = 0;

	constructor(smokeGroup: Group) {
		this.smokeGeo = new SphereGeometry(0.045, 6, 4);
		for (let i = 0; i < SMOKE_POOL; i++) {
			const smokeMat = new MeshBasicMaterial({
				color: 0xb8b4ac,
				transparent: true,
				opacity: 0,
				depthWrite: false,
			});
			const mesh = new Mesh(this.smokeGeo, smokeMat);
			mesh.renderOrder = 10;
			mesh.visible = false;
			smokeGroup.add(mesh);
			this.particles.push({
				mesh,
				life: 99,
				maxLife: 1,
				vx: 0,
				vy: 0,
				vz: 0,
				peakOpacity: 0.08,
			});
		}
	}

	addEmitAcc(amount: number) {
		this.emitAcc += amount;
	}

	burst(count: number, smokerGroup: Group) {
		this.emitAcc += 28;
		for (let i = 0; i < count; i++) {
			const dormant = this.particles.find((p) => p.life >= p.maxLife);
			if (!dormant) break;
			spawnSmoke(dormant, true, smokerGroup);
		}
	}

	update(dt: number, dragging: boolean, smokerGroup: Group, now: number) {
		const puff = dragging ? 0.55 + 0.45 * Math.abs(Math.sin(now * 10.5)) : 1;
		const emitRate = dragging ? 175 * puff : 5;
		const maxSpawn = dragging ? 16 : 2;
		this.emitAcc += dt * emitRate;
		let spawned = 0;
		while (this.emitAcc >= 1 && spawned < maxSpawn) {
			const dormant = this.particles.find((p) => p.life >= p.maxLife);
			if (!dormant) break;
			spawnSmoke(dormant, dragging, smokerGroup);
			this.emitAcc -= 1;
			spawned++;
		}

		for (const p of this.particles) {
			if (p.life >= p.maxLife) continue;
			p.life += dt;
			const t = p.life / p.maxLife;
			p.mesh.position.x += p.vx * dt;
			p.mesh.position.y += p.vy * dt;
			p.mesh.position.z += p.vz * dt;
			if (dragging) {
				p.vy += dt * 0.12;
				p.vx *= 0.992;
				p.vz *= 0.992;
			} else {
				p.vy += dt * 0.06;
				p.vx *= 0.99;
				p.vz *= 0.99;
			}
			const expand = dragging ? 0.12 + t * 0.55 : 0.08 + t * 0.32;
			p.mesh.scale.setScalar(expand);
			const mat = p.mesh.material as MeshBasicMaterial;
			const fade = t < 0.06 ? t / 0.06 : t < 0.25 ? 1 : 1 - (t - 0.25) / 0.75;
			mat.opacity = p.peakOpacity * fade;
			if (p.life >= p.maxLife) p.mesh.visible = false;
		}
	}

	dispose() {
		for (const p of this.particles) {
			(p.mesh.material as MeshBasicMaterial).dispose();
		}
		this.particles.length = 0;
		this.smokeGeo.dispose();
	}
}
