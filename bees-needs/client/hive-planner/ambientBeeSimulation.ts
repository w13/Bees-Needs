import { Group, type Mesh, MeshStandardMaterial } from "three";
import type { BeeGeometryKit } from "./beeGeometry";
import type { HiveSurface } from "./hiveSurfaces";
import {
	beginBeeTakeoff,
	beginHiveLanding,
	clampCrawlUV,
	crawlOrientation,
	crawlSpotToLocal,
	hiveLocalToWorld,
	surfaceTakeoffNormal,
} from "./hiveSurfaces";

export type FlightStyle = "orbit" | "hoverDart" | "wallTrace" | "spiral";
export type BeeMode = "flying" | "approaching" | "crawling" | "takeoff";

export interface BeeState {
	group: Group;
	wingL: Mesh;
	wingR: Mesh;
	style: FlightStyle;
	// anchor around which the bee's flight path is centered
	anchorX: number;
	anchorY: number;
	anchorZ: number;
	anchorAngle: number;
	anchorRadius: number;
	// multi-frequency motion
	speedBase: number;
	phaseA: number;
	phaseB: number;
	phaseC: number;
	// hover/land behavior
	landingCooldown: number;
	preferredZone: number;
	// flight ↔ crawl lifecycle
	mode: BeeMode;
	surface: HiveSurface;
	crawlU: number;
	crawlV: number;
	crawlHeading: number;
	crawlSpeed: number;
	crawlUntil: number;
	approachUntil: number;
	takeoffUntil: number;
	takeoffDirX: number;
	takeoffDirY: number;
	takeoffDirZ: number;
	// per-bee randomization
	fig8Amp: number;
	jitterAmp: number;
	wobblePhase: number;
	// style-specific state
	dartTargetX: number;
	dartTargetY: number;
	dartTargetZ: number;
	dartUntil: number;
	wallAngle: number;
	wallHeight: number;
	wallSpeed: number;
	wallDir: number;
	spiralRate: number;
	// de-synchronize paths — prevents visible "trains"
	orbitFreqMul: number;
	pathSkew: number;
	motionSeed: number;
	turbAmp: number;
	dartSpeed: number;
	// physics
	prevX: number;
	prevY: number;
	prevZ: number;
	velX: number;
	velY: number;
	velZ: number;
	neighborDensity: number;
	flutterPhase: number;
	size: number;
}

interface NeighborField {
	sepX: number;
	sepY: number;
	sepZ: number;
	crawlSepU: number;
	crawlSepV: number;
	wakeX: number;
	wakeY: number;
	wakeZ: number;
	count: number;
	activity: number;
}

export interface AmbientBeeContext {
	hiveH: number;
	hiveYaw: number;
	stackOffsetX: number;
	smokerX: number;
	smokerY: number;
	smokerZ: number;
	interacting: boolean;
	draggingSmoker: boolean;
}

const NEIGHBOR_AWARENESS_FLY = 0.54;
const NEIGHBOR_AWARENESS_CRAWL = 0.24;
const NEIGHBOR_PERSONAL_FLY = 0.13;
const NEIGHBOR_PERSONAL_CRAWL = 0.052;

export function randomFlightStyle(): FlightStyle {
	const roll = Math.random();
	if (roll < 0.27) return "orbit";
	if (roll < 0.54) return "hoverDart";
	if (roll < 0.8) return "wallTrace";
	return "spiral";
}

export function applyBeeTurbulence(
	bee: BeeState,
	px: number,
	py: number,
	pz: number,
	now: number,
): { px: number; py: number; pz: number } {
	const s = bee.motionSeed;
	const ta = bee.turbAmp;
	return {
		px: px + Math.sin(now * (1.6 + s * 0.031) + bee.phaseA) * ta * 0.048,
		py: py + Math.cos(now * (2.4 + s * 0.023) + bee.phaseB) * ta * 0.038,
		pz: pz + Math.sin(now * (1.9 + s * 0.037) + bee.phaseC) * ta * 0.048,
	};
}

/**
 * Speed multiplier by bee state. All values are relative to bee.speedBase.
 * Effective speed = speedBase × baseOsc × stateMultiplier.
 */
export function beeSpeedMultiplier(
	bee: BeeState,
	now: number,
	smokerInfluence: number,
	interacting: boolean,
	draggingSmoker: boolean,
	tA: number,
	tB: number,
	_tC: number,
): number {
	if (bee.mode === "crawling") return 0.02;
	if (bee.mode === "approaching") return 0.22;
	if (bee.mode === "takeoff") return 0.95;

	const crowdDrag = 1 - bee.neighborDensity * 0.22;

	if (draggingSmoker && smokerInfluence > 0.05) return 1.8 + smokerInfluence * 1.6;
	if (smokerInfluence > 0) return 0.10 + (1 - smokerInfluence) * 0.40;

	if (interacting) return (1.30 + Math.sin(tA * 3) * 0.20) * crowdDrag;

	const burst = Math.abs(Math.sin(tB * 1.7)) < 0.08 ? 0.18 : 0;
	return (0.78 + burst) * crowdDrag;
}

export function computeNeighborFields(bees: BeeState[]): NeighborField[] {
	return bees.map((bee, i) => {
		const onSurface = bee.mode === "crawling" || bee.mode === "approaching";
		const awareness = onSurface ? NEIGHBOR_AWARENESS_CRAWL : NEIGHBOR_AWARENESS_FLY;
		const personal = onSurface ? NEIGHBOR_PERSONAL_CRAWL : NEIGHBOR_PERSONAL_FLY;
		const bx = bee.group.position.x;
		const by = bee.group.position.y;
		const bz = bee.group.position.z;

		let sepX = 0;
		let sepY = 0;
		let sepZ = 0;
		let crawlSepU = 0;
		let crawlSepV = 0;
		let wakeX = 0;
		let wakeY = 0;
		let wakeZ = 0;
		let count = 0;
		let activity = 0;

		for (let j = 0; j < bees.length; j++) {
			if (i === j) continue;
			const other = bees[j];
			const dx = bx - other.group.position.x;
			const dy = by - other.group.position.y;
			const dz = bz - other.group.position.z;
			const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
			if (dist > awareness) continue;

			count++;
			const proximity = 1 - dist / awareness;

			if (dist < personal) {
				const push = ((personal - dist) / personal) ** 2;
				const inv = push / (dist + 0.015);
				sepX += dx * inv;
				sepY += dy * inv;
				sepZ += dz * inv;
			}

			if (
				onSurface &&
				(other.mode === "crawling" || other.mode === "approaching") &&
				other.surface === bee.surface
			) {
				const du = bee.crawlU - other.crawlU;
				const dv = bee.crawlV - other.crawlV;
				const uvDist = Math.sqrt(du * du + dv * dv);
				if (uvDist < 0.11 && uvDist > 0.0001) {
					const uvPush = (0.11 - uvDist) / 0.11;
					crawlSepU += (du / uvDist) * uvPush;
					crawlSepV += (dv / uvDist) * uvPush;
				}
			}

			const pairPhase = Math.sin(bee.motionSeed * 0.011 + other.motionSeed * 0.017 + bee.phaseA);
			const wakeGain = 0.07 * proximity * (0.35 + 0.65 * pairPhase);
			wakeX += other.velX * wakeGain;
			wakeY += other.velY * wakeGain;
			wakeZ += other.velZ * wakeGain;

			if (other.mode === "takeoff") {
				activity += 1.3 * proximity;
			} else {
				const otherSpeed = Math.sqrt(other.velX * other.velX + other.velY * other.velY + other.velZ * other.velZ);
				if (otherSpeed > 0.06) activity += 0.55 * proximity * Math.min(1, otherSpeed * 4);
			}
		}

		const sepLen = Math.sqrt(sepX * sepX + sepY * sepY + sepZ * sepZ);
		if (sepLen > 0.0001) {
			sepX /= sepLen;
			sepY /= sepLen;
			sepZ /= sepLen;
		}
		const crawlLen = Math.sqrt(crawlSepU * crawlSepU + crawlSepV * crawlSepV);
		if (crawlLen > 0.0001) {
			crawlSepU /= crawlLen;
			crawlSepV /= crawlLen;
		}

		return {
			sepX,
			sepY,
			sepZ,
			crawlSepU,
			crawlSepV,
			wakeX,
			wakeY,
			wakeZ,
			count,
			activity: Math.min(1, activity / 2.8),
		};
	});
}

export function applyFlyingNeighborInfluence(
	bee: BeeState,
	nf: NeighborField,
	px: number,
	py: number,
	pz: number,
	dt: number,
	now: number,
): { px: number; py: number; pz: number } {
	const density = bee.neighborDensity;
	const sepStrength = 0.06 + density * 0.09;
	px += nf.sepX * sepStrength * dt * 9;
	py += nf.sepY * sepStrength * dt * 7;
	pz += nf.sepZ * sepStrength * dt * 9;

	const wakeStrength = 0.11 + density * 0.05;
	px += nf.wakeX * wakeStrength * dt * 6;
	py += nf.wakeY * wakeStrength * dt * 5;
	pz += nf.wakeZ * wakeStrength * dt * 6;

	if (density > 0.2) {
		const crowd = density * bee.turbAmp * 0.012;
		px += Math.sin(now * 3.8 + bee.phaseB) * crowd;
		py += Math.cos(now * 4.6 + bee.phaseC) * crowd * 0.7;
		pz += Math.sin(now * 3.2 + bee.phaseA) * crowd;
	}

	if (bee.style === "hoverDart" && nf.count > 0) {
		bee.dartTargetX += nf.sepX * density * 0.04;
		bee.dartTargetY += nf.sepY * density * 0.025;
		bee.dartTargetZ += nf.sepZ * density * 0.04;
	}

	if (nf.activity > 0.35 && Math.random() < dt * nf.activity * 0.55) {
		px += nf.sepX * 0.14 + (Math.random() - 0.5) * 0.06;
		py += 0.05 + Math.random() * 0.04;
		pz += nf.sepZ * 0.14 + (Math.random() - 0.5) * 0.06;
	}

	return { px, py, pz };
}

export function applyCrawlNeighborInfluence(bee: BeeState, nf: NeighborField, dt: number, now: number): void {
	const density = bee.neighborDensity;
	if (nf.crawlSepU !== 0 || nf.crawlSepV !== 0) {
		bee.crawlHeading += Math.atan2(nf.crawlSepV, nf.crawlSepU) * dt * (2.2 + density * 2);
		bee.crawlU += nf.crawlSepU * dt * (0.035 + density * 0.04);
		bee.crawlV += nf.crawlSepV * dt * (0.035 + density * 0.04);
	}

	if (density > 0.45) {
		bee.crawlSpeed *= 1 - dt * 0.8;
		bee.crawlSpeed = Math.max(0.018, bee.crawlSpeed);
	} else if (density < 0.15 && Math.random() < dt * 0.08) {
		bee.crawlSpeed = Math.min(0.1, bee.crawlSpeed + 0.01);
	}

	if (nf.activity > 0.4 && Math.random() < dt * nf.activity * 0.65) {
		bee.crawlHeading += (Math.random() - 0.5) * 2.2;
	}

	bee.crawlHeading += Math.sin(now * 1.7 + bee.motionSeed) * density * dt * 0.35;
}

function updateCrawl(
	bee: BeeState,
	nf: NeighborField,
	dt: number,
	now: number,
	hiveH: number,
	hiveYaw: number,
	stackOffsetX: number,
) {
	// smooth organic heading — lerp, never abrupt jumps
	const wander = Math.sin(now * 0.9 + bee.motionSeed) * 0.6;
	bee.crawlHeading += wander * dt;
	// occasional gentle course correction
	if (Math.random() < dt * 0.2) {
		bee.crawlHeading += (Math.random() - 0.5) * 0.6 * dt;
	}
	// speed breathes slowly
	bee.crawlSpeed += ((0.025 + Math.sin(now * 0.7 + bee.phaseB) * 0.015) - bee.crawlSpeed) * Math.min(1, dt * 1.5);

	bee.crawlU += Math.cos(bee.crawlHeading) * bee.crawlSpeed * dt;
	bee.crawlV += Math.sin(bee.crawlHeading) * bee.crawlSpeed * dt;

	applyCrawlNeighborInfluence(bee, nf, dt, now);
	clampCrawlUV(bee, hiveH);

	const doTakeoff = (dirX: number, dirY: number, dirZ: number, extraSepX = 0, extraSepZ = 0) => {
		beginBeeTakeoff(bee, now);
		bee.takeoffDirX = dirX + extraSepX;
		bee.takeoffDirY = dirY;
		bee.takeoffDirZ = dirZ + extraSepZ;
	};

	if (nf.activity > 0.5 && Math.random() < dt * nf.activity * 0.45) {
		const norm = surfaceTakeoffNormal(bee.surface);
		const nw = hiveLocalToWorld(norm.lx, norm.ly, norm.lz, hiveYaw, 0);
		const nLen = Math.sqrt(nw.x * nw.x + nw.y * nw.y + nw.z * nw.z) + 0.001;
		doTakeoff(nw.x / nLen, nw.y / nLen, nw.z / nLen, nf.sepX * 0.2, nf.sepZ * 0.2);
	} else if (now >= bee.crawlUntil) {
		const norm = surfaceTakeoffNormal(bee.surface);
		const nw = hiveLocalToWorld(norm.lx, norm.ly, norm.lz, hiveYaw, 0);
		const nLen = Math.sqrt(nw.x * nw.x + nw.y * nw.y + nw.z * nw.z) + 0.001;
		doTakeoff(nw.x / nLen, nw.y / nLen, nw.z / nLen);
	}
}

/** Scatter ambient bees when a box is opened; strength 0–1 (brood ≈ full colony, super ≈ light cover). */
export function scatterBeesNearBox(
	bees: BeeState[],
	boxY: number,
	boxH: number,
	now: number,
	strength = 1,
): void {
	for (const bee of bees) {
		if (Math.abs(bee.anchorY - boxY) > boxH * 0.85) continue;
		if (Math.random() > strength) continue;
		bee.mode = "flying";
		bee.style = "hoverDart";
		bee.dartTargetX = bee.group.position.x + (Math.random() - 0.5) * 1.6;
		bee.dartTargetY = bee.group.position.y + 0.1 + Math.random() * 0.65;
		bee.dartTargetZ = bee.group.position.z + (Math.random() - 0.2) * 1.2;
		bee.dartUntil = now + 0.7 + Math.random() * 1.8;
		bee.dartSpeed = 0.6 + Math.random() * 1.4;
	}
}

export function updateAmbientBees(
	bees: BeeState[],
	neighborFields: NeighborField[],
	ctx: AmbientBeeContext,
	dt: number,
	now: number,
): void {
	const { hiveH, hiveYaw, stackOffsetX, smokerX: sx, smokerY: sy, smokerZ: sz, interacting, draggingSmoker } = ctx;

	for (let beeIdx = 0; beeIdx < bees.length; beeIdx++) {
		const bee = bees[beeIdx];
		const nf = neighborFields[beeIdx];
		const targetDensity = Math.min(1, nf.count / 5.5);
		bee.neighborDensity += (targetDensity - bee.neighborDensity) * Math.min(1, dt * 2.8);
		const baseOsc = 0.68 + 0.12 * Math.sin(now * 0.14 + bee.phaseA);

		const prevDx = bee.prevX - sx;
		const prevDy = bee.prevY - sy;
		const prevDz = bee.prevZ - sz;
		const prevDistToSmoker = Math.sqrt(prevDx * prevDx + prevDy * prevDy + prevDz * prevDz) + 0.001;
		const smokerInnerR = 0.5;
		const smokerOuterR = 1.2;
		let smokerInfluence = 0;
		if (prevDistToSmoker < smokerOuterR) {
			smokerInfluence =
				prevDistToSmoker < smokerInnerR
					? 1
					: 1 - (prevDistToSmoker - smokerInnerR) / (smokerOuterR - smokerInnerR);
		}

		if (
			(bee.mode === "crawling" || bee.mode === "approaching") &&
			(interacting || draggingSmoker || smokerInfluence > 0.35)
		) {
			beginBeeTakeoff(bee, now);
			const norm = surfaceTakeoffNormal(bee.surface);
			const nw = hiveLocalToWorld(norm.lx, norm.ly, norm.lz, hiveYaw, 0);
			const nLen = Math.sqrt(nw.x * nw.x + nw.y * nw.y + nw.z * nw.z) + 0.001;
			bee.takeoffDirX = nw.x / nLen;
			bee.takeoffDirY = nw.y / nLen;
			bee.takeoffDirZ = nw.z / nLen;
		}

		const speedMul = beeSpeedMultiplier(
			bee,
			now,
			smokerInfluence,
			interacting,
			draggingSmoker,
			now * bee.speedBase * baseOsc + bee.phaseA,
			now * bee.speedBase * baseOsc * 0.7 + bee.phaseB,
			now * bee.speedBase * baseOsc * 1.4 + bee.phaseC,
		);
		const speed = bee.speedBase * baseOsc * speedMul;
		const tA = now * speed + bee.phaseA;
		const tB = now * speed * 0.7 + bee.phaseB;
		const tC = now * speed * 1.4 + bee.phaseC;

		const fa = bee.fig8Amp;
		const ja = bee.jitterAmp;
		const wp = bee.wobblePhase;
		let px = bee.group.position.x;
		let py = bee.group.position.y;
		let pz = bee.group.position.z;

		if (bee.mode === "flying") {
			if (bee.style === "orbit") {
				const angle = bee.anchorAngle + tA * Math.PI * 2 * bee.orbitFreqMul;
				const r = bee.anchorRadius * (0.88 + Math.sin(tB * 0.4 + wp) * 0.12);
				const baseX = Math.cos(angle) * r + bee.anchorX;
				const baseZ = Math.sin(angle * bee.pathSkew) * r * 0.65 + bee.anchorZ;
				const f8x = Math.sin(tB * 2 + wp) * 0.10 * fa;
				const f8z = Math.cos(tB + wp) * 0.08 * fa;
				const f8y = Math.sin(tB * 1.7 + wp) * 0.05 * fa;
				px = baseX + f8x + (Math.sin(tC * 3.7 + wp) * 0.015 + Math.cos(tC * 5.1) * 0.01) * ja;
				py = bee.anchorY + Math.sin(tA * 0.7 + wp) * 0.08 + f8y + (Math.cos(tC * 4.3 + wp) * 0.012 + Math.sin(tC * 6.7) * 0.01) * ja;
				pz = baseZ + f8z + (Math.sin(tC * 5.9 + wp) * 0.015 + Math.cos(tC * 3.3) * 0.01) * ja;
			} else if (bee.style === "hoverDart") {
				if (now > bee.dartUntil) {
					const cur = bee.group.position;
					bee.dartTargetX = cur.x + (Math.random() - 0.5) * 1.1;
					bee.dartTargetZ = cur.z + (Math.random() - 0.5) * 0.9;
					bee.dartTargetY = Math.max(0.04, cur.y + (Math.random() - 0.35) * 0.55);
					bee.dartUntil = now + 0.45 + Math.random() * 1.6;
					bee.dartSpeed = 0.5 + Math.random() * 2.0;
				}
				const dartLerp = Math.min(1, dt * bee.dartSpeed * 2.4);
				px = bee.group.position.x + (bee.dartTargetX - bee.group.position.x) * dartLerp;
				py = bee.group.position.y + (bee.dartTargetY - bee.group.position.y) * dartLerp * 0.85;
				pz = bee.group.position.z + (bee.dartTargetZ - bee.group.position.z) * dartLerp;
				px += Math.sin(tC * 5 + wp) * 0.025 * ja;
				py += Math.cos(tC * 4 + wp) * 0.02 * ja;
				pz += Math.sin(tC * 6 + wp) * 0.025 * ja;
			} else if (bee.style === "wallTrace") {
				bee.wallAngle += dt * bee.wallSpeed * bee.wallDir;
				bee.wallHeight += dt * 0.04 * Math.sin(bee.wallAngle * 0.4);
				if (bee.wallHeight < 0) bee.wallHeight = 0;
				if (bee.wallHeight > hiveH) bee.wallHeight = hiveH;
				const wallR = 0.5 + Math.sin(bee.wallAngle * 3) * 0.06;
				px = Math.cos(bee.wallAngle) * wallR + Math.sin(tC * 3 + wp) * 0.03 * ja;
				py = bee.wallHeight + Math.sin(tC * 2 + wp) * 0.02 * ja;
				pz = Math.sin(bee.wallAngle) * wallR * 0.6 + Math.cos(tC * 4 + wp) * 0.03 * ja;
			} else {
				const spiralY = bee.anchorY + Math.sin(now * bee.spiralRate + wp) * hiveH * 0.4;
				const angle = bee.anchorAngle + tA * Math.PI * 2 * bee.orbitFreqMul;
				const r = bee.anchorRadius * (0.7 + 0.3 * Math.sin(now * bee.spiralRate * 0.6 + wp));
				px = Math.cos(angle) * r + Math.sin(tC * 4 + wp) * 0.02 * ja;
				py = spiralY + Math.sin(tA * 0.5 + wp) * 0.06;
				pz = Math.sin(angle * bee.pathSkew) * r * 0.65 + Math.cos(tC * 3 + wp) * 0.02 * ja;
			}

			const turb = applyBeeTurbulence(bee, px, py, pz, now);
			px = turb.px;
			py = turb.py;
			pz = turb.pz;

			const scatterR = interacting || draggingSmoker ? 0.40 : 0;
			if (scatterR > 0) {
				px += px > 0 ? scatterR : -scatterR;
				pz += pz > 0 ? scatterR : -scatterR;
			}

			const dx = px - sx;
			const dy = py - sy;
			const dz = pz - sz;
			const distToSmoker = Math.sqrt(dx * dx + dy * dy + dz * dz) + 0.001;
			const dragInner = draggingSmoker ? 1.5 : smokerInnerR;
			const dragOuter = draggingSmoker ? 3.5 : smokerOuterR;
			smokerInfluence =
				distToSmoker < dragOuter
					? distToSmoker < dragInner
						? 1
						: 1 - (distToSmoker - dragInner) / (dragOuter - dragInner)
					: 0;
			if (smokerInfluence > 0) {
				const repelForce = draggingSmoker ? 2.2 : 0.18;
				px += (dx / distToSmoker) * smokerInfluence * repelForce;
				py += (dy / distToSmoker) * smokerInfluence * repelForce * 0.5;
				pz += (dz / distToSmoker) * smokerInfluence * repelForce;
			}

			({ px, py, pz } = applyFlyingNeighborInfluence(bee, nf, px, py, pz, dt, now));

			const cooldownMin = 0.8;
			const cooldownMax = 2.5;
			// nearly all bees should be on the surface
			const landChance =
				(bee.style === "hoverDart" ? 0.90 : bee.style === "spiral" ? 0.85 : 0.96) *
				(1 - bee.neighborDensity * 0.08);
			const wallTraceLand = bee.style === "wallTrace" && Math.random() < 0.25;
			if ((now > bee.landingCooldown || wallTraceLand) && !interacting && !draggingSmoker && smokerInfluence < 0.25) {
				if (wallTraceLand || now > bee.landingCooldown) {
					bee.landingCooldown = now + cooldownMin + Math.random() * (cooldownMax - cooldownMin);
				}
				if (Math.random() < landChance) beginHiveLanding(bee, hiveH, now);
			}
		} else if (bee.mode === "approaching") {
			const local = crawlSpotToLocal(bee.surface, bee.crawlU, bee.crawlV, hiveH);
			const target = hiveLocalToWorld(local.lx, local.ly, local.lz, hiveYaw, stackOffsetX);
			const approachLerp = Math.min(1, dt * (4.5 + bee.crawlSpeed * 12));
			px += (target.x - px) * approachLerp;
			py += (target.y - py) * approachLerp;
			pz += (target.z - pz) * approachLerp;
			({ px, py, pz } = applyFlyingNeighborInfluence(bee, nf, px, py, pz, dt * 0.45, now));
			if (now >= bee.approachUntil) bee.mode = "crawling";
		} else if (bee.mode === "crawling") {
			updateCrawl(bee, nf, dt, now, hiveH, hiveYaw, stackOffsetX);
			const local = crawlSpotToLocal(bee.surface, bee.crawlU, bee.crawlV, hiveH);
			const world = hiveLocalToWorld(local.lx, local.ly, local.lz, hiveYaw, stackOffsetX);
			px = world.x + Math.sin(now * 3.1 + bee.phaseA) * 0.002;
			py = world.y + Math.cos(now * 2.7 + bee.phaseB) * 0.0015;
			pz = world.z + Math.sin(now * 3.5 + bee.phaseC) * 0.002;
		} else if (bee.mode === "takeoff") {
			const lift = 0.22 + bee.crawlSpeed * 1.5;
			px += bee.takeoffDirX * lift * dt;
			py += bee.takeoffDirY * lift * dt;
			pz += bee.takeoffDirZ * lift * dt;
			px += (Math.random() - 0.5) * 0.008;
			py += 0.04 * dt;
			pz += (Math.random() - 0.5) * 0.008;
			px += nf.sepX * dt * 0.35;
			pz += nf.sepZ * dt * 0.35;
			px += nf.wakeX * dt * 0.25;
			py += nf.wakeY * dt * 0.2;
			pz += nf.wakeZ * dt * 0.25;

			if (now >= bee.takeoffUntil) {
				bee.mode = "flying";
				bee.landingCooldown = now + 1 + Math.random() * 3;
				bee.anchorX = px * 0.35 + (Math.random() - 0.5) * 0.2;
				bee.anchorY = py * 0.4;
				bee.anchorZ = pz * 0.35 + (Math.random() - 0.5) * 0.2;
				bee.dartTargetX = px;
				bee.dartTargetY = py;
				bee.dartTargetZ = pz;
				bee.dartUntil = now + 0.3;
			}
		}

		const vx = px - bee.prevX;
		const vy = py - bee.prevY;
		const vz = pz - bee.prevZ;
		bee.velX = vx;
		bee.velY = vy;
		bee.velZ = vz;
		bee.prevX = px;
		bee.prevY = py;
		bee.prevZ = pz;

		bee.group.position.set(px, py, pz);

		const onSurface = bee.mode === "crawling" || (bee.mode === "approaching" && now > bee.approachUntil - 0.12);
		if (onSurface) {
			const orient = crawlOrientation(bee.surface, bee.crawlHeading + hiveYaw);
			bee.group.rotation.x += (orient.x - bee.group.rotation.x) * Math.min(1, dt * 16);
			bee.group.rotation.y += (orient.y - bee.group.rotation.y) * Math.min(1, dt * 16);
			bee.group.rotation.z += (orient.z - bee.group.rotation.z) * Math.min(1, dt * 12);
			// flatten body against the surface
			const flatScale = bee.surface === "top" ? 0.88 : 0.70;
			bee.group.scale.y = bee.size * flatScale;
		} else {
			// restore full scale when flying
			bee.group.scale.y = bee.size;
			const targetYaw = Math.atan2(vx, vz);
			const targetPitch = -Math.atan2(vy, Math.sqrt(vx * vx + vz * vz)) * 0.6;
			bee.group.rotation.y += (targetYaw - bee.group.rotation.y) * Math.min(1, dt * 12);
			bee.group.rotation.x += (targetPitch - bee.group.rotation.x) * Math.min(1, dt * 8);
			bee.group.rotation.z += (Math.sin(tC * 2) * 0.08 - bee.group.rotation.z) * Math.min(1, dt * 6);
		}

		const crawling = bee.mode === "crawling";
		const takingOff = bee.mode === "takeoff";
		const wingRate = crawling
			? 4 + bee.neighborDensity * 2
			: takingOff
				? 24
				: draggingSmoker && smokerInfluence > 0.15
					? 28
					: smokerInfluence > 0.4
						? 10
						: 14;
		bee.flutterPhase += dt * wingRate;
		const flicker = 0.6 + Math.sin(bee.flutterPhase) * 0.4;
		const blurOpacity = crawling ? 0.05 + flicker * 0.04 : 0.15 + flicker * 0.15;
		const calm = 1 - smokerInfluence * 0.5;
		(bee.wingL.material as MeshStandardMaterial).opacity = blurOpacity * calm;
		(bee.wingR.material as MeshStandardMaterial).opacity = blurOpacity * calm;
	}
}

const AMBIENT_BEE_COUNT = 55;

export function initAmbientBees(kit: BeeGeometryKit, parent: Group, hiveH: number): BeeState[] {
	const bees: BeeState[] = [];
	const now = performance.now() * 0.001;

	for (let i = 0; i < AMBIENT_BEE_COUNT; i++) {
		const zone = Math.floor(Math.random() * 3);
		const sz = 0.8 + Math.random() * 0.45;
		const { group, wingL, wingR } = kit.createBee(sz);
		parent.add(group);

		const radiusByZone =
			zone === 2 ? 1.1 + Math.random() * 0.5 : zone === 1 ? 0.85 + Math.random() * 0.5 : 0.7 + Math.random() * 0.4;
		const brisk = Math.random() < 0.2;
		const speedByZone = brisk
			? zone === 2
				? 0.10 + Math.random() * 0.04
				: zone === 1
					? 0.07 + Math.random() * 0.03
					: 0.05 + Math.random() * 0.03
			: zone === 2
				? 0.07 + Math.random() * 0.03
				: zone === 1
					? 0.05 + Math.random() * 0.02
					: 0.03 + Math.random() * 0.02;

		const style = randomFlightStyle();
		const anchorOffX = (Math.random() - 0.5) * 0.65;
		const anchorOffZ = (Math.random() - 0.5) * 0.55;
		const anchorY = (Math.random() - 0.3) * Math.max(hiveH, 0.4) * 0.35;

		const state: BeeState = {
			group,
			wingL,
			wingR,
			style,
			anchorX: anchorOffX,
			anchorY,
			anchorZ: anchorOffZ,
			anchorAngle: Math.random() * Math.PI * 2,
			anchorRadius: radiusByZone,
			speedBase: speedByZone,
			phaseA: Math.random() * Math.PI * 2,
			phaseB: Math.random() * Math.PI * 2,
			phaseC: Math.random() * Math.PI * 2,
			landingCooldown: now + Math.random() * 12,
			preferredZone: zone,
			mode: "flying",
			surface: "front",
			crawlU: 0,
			crawlV: 0,
			crawlHeading: Math.random() * Math.PI * 2,
			crawlSpeed: 0.05,
			crawlUntil: 0,
			approachUntil: 0,
			takeoffUntil: 0,
			takeoffDirX: 0,
			takeoffDirY: 1,
			takeoffDirZ: 0,
			fig8Amp: 0.6 + Math.random() * 0.8,
			jitterAmp: 0.5 + Math.random() * 1.0,
			wobblePhase: Math.random() * Math.PI * 2,
			dartTargetX: anchorOffX + (Math.random() - 0.5) * 0.8,
			dartTargetY: anchorY + Math.random() * 0.3,
			dartTargetZ: anchorOffZ + (Math.random() - 0.5) * 0.6,
			dartUntil: now + Math.random() * 2.5,
			dartSpeed: 0.3 + Math.random() * 0.7,
			wallAngle: Math.random() * Math.PI * 2,
			wallHeight: Math.random() * Math.max(hiveH, 0.4),
			wallSpeed: 0.12 + Math.random() * 0.38,
			wallDir: Math.random() < 0.5 ? 1 : -1,
			spiralRate: 0.02 + Math.random() * 0.08,
			orbitFreqMul: 0.55 + Math.random() * 1.35,
			pathSkew: 0.35 + Math.random() * 1.1,
			motionSeed: Math.random() * 1000,
			turbAmp: 0.6 + Math.random() * 1.4,
			prevX: 0,
			prevY: 0,
			prevZ: 0,
			velX: 0,
			velY: 0,
			velZ: 0,
			neighborDensity: 0,
			flutterPhase: Math.random() * Math.PI * 2,
			size: sz,
		};
		bees.push(state);

		if (Math.random() < 0.32) {
			beginHiveLanding(state, hiveH, now);
			state.mode = "crawling";
			state.crawlUntil = now + 2 + Math.random() * 7;
			const local = crawlSpotToLocal(state.surface, state.crawlU, state.crawlV, hiveH);
			const world = hiveLocalToWorld(local.lx, local.ly, local.lz, 0, 0);
			state.group.position.set(world.x, world.y, world.z);
			state.prevX = world.x;
			state.prevY = world.y;
			state.prevZ = world.z;
		}
	}

	return bees;
}
