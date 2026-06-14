import {
	BoxGeometry,
	Color,
	CylinderGeometry,
	Group,
	InstancedMesh,
	Matrix4,
	Mesh,
	MeshStandardMaterial,
	Quaternion,
	SphereGeometry,
	Vector3,
} from "three";
import type { HiveConfig } from "./types";
import type { FrameHealth, SuperHealthProfile } from "./superHealth";
import { frameStateColor, healthColor } from "./superHealth";

const QUEEN_MARK_HEX: Record<string, number> = {
	blue: 0x4169e1,
	white: 0xf0ece4,
	yellow: 0xffd700,
	red: 0xdc143c,
	green: 0x228b22,
};

const _m4 = new Matrix4();
const _pos = new Vector3();
const _quat = new Quaternion();
const _scale = new Vector3(1, 1, 1);

function addHoneycombFace(
	group: Group,
	cx: number,
	cy: number,
	cz: number,
	rows: number,
	cols: number,
	kind: "brood" | "honey" | "nectar" | "pollen" | "empty",
	face: 1 | -1,
) {
	const cellR = 0.0041;
	const spacingX = cellR * 3.02;
	const spacingY = cellR * 2.62;
	const depth = kind === "honey" ? 0.0048 : 0.0032;

	const palette: Record<typeof kind, { base: number; cap?: number; emissive: number }> = {
		honey: { base: 0xf5d050, cap: 0xffe898, emissive: 0.22 },
		nectar: { base: 0xe8f0a0, emissive: 0.05 },
		brood: { base: 0xc8a858, emissive: 0 },
		pollen: { base: 0xd4a020, emissive: 0.04 },
		empty: { base: 0xe8dcc8, emissive: 0 },
	};
	const { base, cap, emissive } = palette[kind];

	const count = rows * cols;
	const geo = new CylinderGeometry(cellR * 0.92, cellR * 0.92, depth, 6);
	const mat = new MeshStandardMaterial({
		color: base,
		roughness: kind === "honey" ? 0.55 : 0.78,
		metalness: kind === "honey" ? 0.06 : 0,
		emissive: new Color(base),
		emissiveIntensity: emissive,
	});
	const cells = new InstancedMesh(geo, mat, count);

	let idx = 0;
	for (let r = 0; r < rows; r++) {
		const stagger = (r % 2) * spacingX * 0.5;
		for (let c = 0; c < cols; c++) {
			const x = cx + (c - (cols - 1) / 2) * spacingX + stagger;
			const y = cy + (r - (rows - 1) / 2) * spacingY;
			const z = cz + face * (depth * 0.5 + 0.001);
			_pos.set(x, y, z);
			_m4.compose(_pos, _quat, _scale);
			cells.setMatrixAt(idx++, _m4);
		}
	}
	cells.instanceMatrix.needsUpdate = true;
	group.add(cells);

	if (cap != null) {
		const capGeo = new CylinderGeometry(cellR * 0.88, cellR * 0.88, 0.0012, 6);
		const capMat = new MeshStandardMaterial({
			color: cap,
			roughness: 0.42,
			emissive: new Color(cap),
			emissiveIntensity: 0.30,
		});
		const caps = new InstancedMesh(capGeo, capMat, count);
		idx = 0;
		for (let r = 0; r < rows; r++) {
			const stagger = (r % 2) * spacingX * 0.5;
			for (let c = 0; c < cols; c++) {
				const x = cx + (c - (cols - 1) / 2) * spacingX + stagger;
				const y = cy + (r - (rows - 1) / 2) * spacingY;
				const z = cz + face * (depth + 0.002);
				_pos.set(x, y, z);
				_m4.compose(_pos, _quat, _scale);
				caps.setMatrixAt(idx++, _m4);
			}
		}
		caps.instanceMatrix.needsUpdate = true;
		group.add(caps);
	}
}

function createStaticBee(): Group {
	const group = new Group();
	const headMat = new MeshStandardMaterial({ color: 0x1a0a00, roughness: 0.6 });
	const thoraxMat = new MeshStandardMaterial({ color: 0x3d1f00, roughness: 0.7 });
	const abdomenMat = new MeshStandardMaterial({ color: 0x2a1500, roughness: 0.55 });
	const stripeMat = new MeshStandardMaterial({ color: 0xe8b830, roughness: 0.4 });
	const wingMat = new MeshStandardMaterial({
		color: 0xe8eeff,
		roughness: 0.1,
		transparent: true,
		opacity: 0.32,
		depthWrite: false,
	});

	const abdomen = new Mesh(new SphereGeometry(0.0042, 8, 6), abdomenMat);
	abdomen.scale.set(1.35, 0.85, 0.72);
	abdomen.position.set(0, 0, -0.0075);
	group.add(abdomen);

	for (let s = 0; s < 2; s++) {
		const stripe = new Mesh(new BoxGeometry(0.0058, 0.0042, 0.0018), stripeMat);
		stripe.position.set(0, 0, -0.0075 - 0.004 + s * 0.006);
		group.add(stripe);
	}

	const thorax = new Mesh(new SphereGeometry(0.0038, 8, 5), thoraxMat);
	thorax.position.set(0, 0.0005, -0.001);
	group.add(thorax);

	const head = new Mesh(new SphereGeometry(0.0028, 6, 4), headMat);
	head.position.set(0, 0, 0.0055);
	group.add(head);

	const wingGeo = new SphereGeometry(0.0042, 6, 3);
	const wingL = new Mesh(wingGeo, wingMat);
	wingL.scale.set(1.3, 0.07, 0.65);
	wingL.position.set(-0.0032, 0.002, -0.001);
	wingL.rotation.z = 0.35;
	group.add(wingL);
	const wingR = wingL.clone();
	wingR.position.x = 0.0032;
	wingR.rotation.z = -0.35;
	group.add(wingR);

	return group;
}

function addCrawlingBee(
	group: Group,
	x: number,
	y: number,
	z: number,
	rotY = 0,
	face: 1 | -1 = 1,
) {
	const bee = createStaticBee();
	bee.position.set(x, y, z + face * 0.006);
	bee.rotation.set(face * 0.1, rotY, (face * Math.PI) / 2);
	group.add(bee);
}

/** Stable 0–1 jitter from integer seed (no Math.random). */
function jitter(seed: number): number {
	return ((seed * 9301 + 49297) % 233280) / 233280;
}

function populateSuperBees(
	group: Group,
	frameCount: number,
	innerW: number,
	innerH: number,
	innerD: number,
	spacing: number,
) {
	const combZ = innerD * 0.12;
	const combY = -innerH * 0.08;
	const combH = innerH * 0.52;

	for (let f = 0; f < frameCount; f++) {
		const fx = -innerW / 2 + spacing * (f + 1);
		const beesOnFrame = 4 + Math.floor(jitter(f * 10 + 7) * 5);

		for (let b = 0; b < beesOnFrame; b++) {
			const face: 1 | -1 = b % 2 === 0 ? 1 : -1;
			const yOff = (jitter(f * 10 + b) - 0.5) * combH * 0.82;
			const xOff = (jitter(f * 7 + b + 3) - 0.5) * 0.016;
			const rotY = (jitter(f + b * 5) - 0.5) * 1.6;
			addCrawlingBee(group, fx + xOff, combY + yOff, combZ, rotY, face);
		}

		if (f < frameCount - 1) {
			const gapX = fx + spacing * 0.44;
			const gy = combY + (jitter(f * 13 + 1) - 0.4) * combH * 0.6;
			addCrawlingBee(group, gapX, gy, combZ + innerD * 0.018, jitter(f * 3) * Math.PI * 2, 1);
			if (f % 2 === 0) {
				addCrawlingBee(
					group,
					gapX + 0.004,
					gy - combH * 0.15,
					combZ + innerD * 0.012,
					jitter(f * 9) * Math.PI * 2,
					-1,
				);
			}
		}

		addCrawlingBee(
			group,
			fx + (jitter(f * 19) - 0.5) * 0.012,
			innerH * 0.37,
			innerD * 0.06 + jitter(f * 4) * 0.02,
			jitter(f * 2) * 1.1,
			1,
		);

		if (f % 4 === 0) {
			const side = f % 8 < 4 ? -1 : 1;
			addCrawlingBee(
				group,
				side * innerW * 0.42,
				combY + (jitter(f * 21) - 0.2) * combH * 0.5,
				innerD * 0.1,
				side * 1.2,
				side as 1 | -1,
			);
		}
	}

	for (let c = 0; c < 18; c++) {
		addCrawlingBee(
			group,
			(jitter(c * 11 + 2) - 0.5) * innerW * 0.75,
			combY + combH * 0.05 + (jitter(c * 5) - 0.5) * combH * 0.45,
			innerD * 0.18 + jitter(c * 7) * 0.04,
			jitter(c * 17) * Math.PI * 2,
			1,
		);
	}

	for (let c = 0; c < 10; c++) {
		addCrawlingBee(
			group,
			(jitter(c * 23 + 1) - 0.5) * innerW * 0.65,
			-innerH * 0.38 + jitter(c * 13) * 0.02,
			innerD * 0.08 + jitter(c * 3) * 0.06,
			jitter(c * 31) * Math.PI * 2,
			1,
		);
	}
}

function addBee(group: Group, x: number, y: number, z: number) {
	addCrawlingBee(group, x, y, z, 0, 1);
}

function addFoundationWire(group: Group, fx: number, combY: number, combZ: number, combH: number, innerD: number) {
	const wireMat = new MeshStandardMaterial({ color: 0x8a8070, roughness: 0.65, metalness: 0.35 });
	const wireH = combH * 0.92;
	const wireW = 0.024;
	const wireD = innerD * 0.055;
	const horizCount = 7;
	const vertCount = 5;

	for (let i = 0; i < horizCount; i++) {
		const y = combY + (i / (horizCount - 1) - 0.5) * wireH;
		const wire = new Mesh(new BoxGeometry(wireW, 0.0008, wireD), wireMat);
		wire.position.set(fx, y, combZ);
		group.add(wire);
	}
	for (let i = 0; i < vertCount; i++) {
		const x = fx + (i / (vertCount - 1) - 0.5) * wireW * 0.85;
		const wire = new Mesh(new BoxGeometry(0.0008, wireH, wireD), wireMat);
		wire.position.set(x, combY, combZ);
		group.add(wire);
	}
}

function addWaxCrown(group: Group, fx: number, topY: number, combZ: number, innerD: number, seed: number) {
	const waxMat = new MeshStandardMaterial({ color: 0xf0d878, roughness: 0.72 });
	for (let i = 0; i < 3; i++) {
		const blob = new Mesh(new SphereGeometry(0.004 + jitter(seed + i) * 0.003, 6, 4), waxMat);
		blob.scale.set(1.4 + jitter(seed + i * 2), 0.55, 0.9);
		blob.position.set(
			fx + (jitter(seed + i * 3) - 0.5) * 0.018,
			topY + 0.004,
			combZ + innerD * 0.02 + jitter(seed + i * 5) * 0.01,
		);
		group.add(blob);
	}
}

function addHoneyDrips(
	group: Group,
	fx: number,
	bottomY: number,
	combZ: number,
	count: number,
	seed: number,
) {
	const dripMat = new MeshStandardMaterial({
		color: 0xe8a820,
		roughness: 0.48,
		emissive: new Color(0xe8a820),
		emissiveIntensity: 0.08,
	});
	for (let i = 0; i < count; i++) {
		const len = 0.006 + jitter(seed + i) * 0.012;
		const drip = new Mesh(new CylinderGeometry(0.0012, 0.002, len, 5), dripMat);
		drip.position.set(
			fx + (jitter(seed + i * 7) - 0.5) * 0.022,
			bottomY - len * 0.5 - 0.002,
			combZ + (jitter(seed + i * 11) - 0.5) * 0.008,
		);
		group.add(drip);
	}
}

function addPropolisSmears(group: Group, innerW: number, innerH: number, innerD: number) {
	const propolisMat = new MeshStandardMaterial({ color: 0x3d2818, roughness: 0.97 });
	for (let i = 0; i < 10; i++) {
		const smear = new Mesh(new SphereGeometry(0.01 + jitter(i * 3) * 0.008, 5, 4), propolisMat);
		smear.scale.set(1.6 + jitter(i * 5), 0.35, 0.7);
		const side = i % 2 === 0 ? -1 : 1;
		smear.position.set(
			side * (innerW / 2 - 0.012),
			-innerH * 0.2 + jitter(i * 7) * innerH * 0.55,
			innerD * (-0.15 + jitter(i * 9) * 0.35),
		);
		smear.rotation.z = side * 0.4;
		group.add(smear);
	}

	for (let i = 0; i < 4; i++) {
		const bead = new Mesh(new SphereGeometry(0.0035, 5, 4), propolisMat);
		bead.position.set(
			(jitter(i * 13 + 2) - 0.5) * innerW * 0.7,
			innerH * 0.38,
			innerD * 0.08 + jitter(i * 17) * 0.06,
		);
		group.add(bead);
	}
}

function addSuperFrontLip(group: Group, width: number, height: number, depth: number) {
	const lipMat = new MeshStandardMaterial({ color: 0x8a6840, roughness: 0.9 });
	const stainMat = new MeshStandardMaterial({ color: 0x5a4028, roughness: 0.94 });

	const lip = new Mesh(new BoxGeometry(width * 0.92, 0.018, 0.022), lipMat);
	lip.position.set(0, -height * 0.44, depth * 0.38);
	group.add(lip);

	for (let i = 0; i < 5; i++) {
		const stain = new Mesh(new BoxGeometry(0.04 + jitter(i * 4) * 0.03, 0.004, 0.006), stainMat);
		stain.position.set(
			(jitter(i * 6 + 1) - 0.5) * width * 0.75,
			-height * 0.43,
			depth * 0.39,
		);
		group.add(stain);
	}

	const scrape = new Mesh(
		new BoxGeometry(width * 0.88, 0.003, 0.014),
		new MeshStandardMaterial({ color: 0xc8a878, roughness: 0.88 }),
	);
	scrape.position.set(0, -height * 0.46, depth * 0.36);
	group.add(scrape);
}

function addCombBridge(group: Group, x1: number, x2: number, y: number, z: number, innerH: number) {
	const bridgeMat = new MeshStandardMaterial({ color: 0xe8d090, roughness: 0.84 });
	const midX = (x1 + x2) / 2;
	const span = Math.abs(x2 - x1);
	const bridge = new Mesh(new BoxGeometry(span * 0.85, innerH * 0.06, 0.008), bridgeMat);
	bridge.position.set(midX, y, z);
	group.add(bridge);
	addHoneycombFace(group, midX, y, z, 2, 4, "honey", 1);
}

function addCavity(group: Group, width: number, height: number, depth: number) {
	const innerW = width * 0.9;
	const innerH = height * 0.86;
	const innerD = depth * 0.74;
	const wall = new MeshStandardMaterial({ color: 0xb8956a, roughness: 0.93 });
	const floorMat = new MeshStandardMaterial({ color: 0xa08050, roughness: 0.96 });

	const floor = new Mesh(new BoxGeometry(innerW, 0.008, innerD), floorMat);
	floor.position.set(0, -innerH * 0.46, innerD * 0.02);
	group.add(floor);

	const left = new Mesh(new BoxGeometry(0.012, innerH, innerD), wall);
	left.position.set(-innerW / 2 + 0.006, 0, innerD * 0.02);
	group.add(left);

	const right = left.clone();
	right.position.x = innerW / 2 - 0.006;
	group.add(right);

	const back = new Mesh(new BoxGeometry(innerW, innerH, 0.01), wall);
	back.position.set(0, 0, -innerD * 0.42);
	group.add(back);

	for (const sx of [-1, 1]) {
		for (let r = 0; r < 5; r++) {
			const rest = new Mesh(
				new BoxGeometry(0.01, 0.006, innerD * 0.08),
				new MeshStandardMaterial({ color: 0x7a7a7a, roughness: 0.55, metalness: 0.45 }),
			);
			rest.position.set(sx * (innerW / 2 - 0.008), -innerH * 0.32 + r * innerH * 0.14, innerD * 0.04);
			group.add(rest);
		}
	}
}

function addFrame(
	group: Group,
	fx: number,
	innerW: number,
	innerH: number,
	innerD: number,
	kind: "brood" | "honey",
	frameIdx: number,
	frameHealth?: FrameHealth,
) {
	const wood = new MeshStandardMaterial({ color: 0xc9a96a, roughness: 0.91 });
	const darkWood = new MeshStandardMaterial({ color: 0x9a7848, roughness: 0.92 });

	const earL = new Mesh(new BoxGeometry(0.008, 0.018, innerD * 0.09), darkWood);
	earL.position.set(fx - 0.02, innerH * 0.39, innerD * 0.04);
	group.add(earL);
	const earR = earL.clone();
	earR.position.x = fx + 0.02;
	group.add(earR);

	const topBar = new Mesh(new BoxGeometry(0.038, 0.014, innerD * 0.09), wood);
	topBar.position.set(fx, innerH * 0.39, innerD * 0.04);
	group.add(topBar);

	const endBarB = new Mesh(new BoxGeometry(0.032, 0.01, innerD * 0.07), darkWood);
	endBarB.position.set(fx, -innerH * 0.36, innerD * 0.03);
	group.add(endBarB);

	const sideL = new Mesh(new BoxGeometry(0.006, innerH * 0.74, innerD * 0.055), wood);
	sideL.position.set(fx - 0.014, -innerH * 0.02, innerD * 0.02);
	group.add(sideL);
	const sideR = sideL.clone();
	sideR.position.x = fx + 0.014;
	group.add(sideR);

	const foundation = new Mesh(
		new BoxGeometry(0.028, innerH * 0.02, innerD * 0.04),
		new MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.9 }),
	);
	foundation.position.set(fx, -innerH * 0.34, innerD * 0.01);
	group.add(foundation);

	const combZ = innerD * 0.12;
	const combH = kind === "honey" ? innerH * 0.52 : innerH * 0.68;
	const combY = kind === "honey" ? -innerH * 0.08 : -innerH * 0.04;

	const waxCore = new Mesh(
		new BoxGeometry(0.026, combH, 0.01),
		new MeshStandardMaterial({
			color: kind === "honey" ? 0xe8c868 : 0xd8c090,
			roughness: 0.8,
		}),
	);
	waxCore.position.set(fx, combY, combZ);
	group.add(waxCore);

	const honeyCols = kind === "honey" ? 9 : 6;
	if (kind === "honey") {
		addFoundationWire(group, fx, combY, combZ, combH, innerD);
	}

	if (kind === "honey" && frameHealth) {
		const cappedRows = Math.round(4 + (frameHealth.cappedPercent / 100) * 12);
		const nectarRows = Math.round(2 + (frameHealth.nectarPercent / 100) * 5);
		const emptyRows = Math.max(1, 16 - cappedRows - nectarRows);

		for (const face of [1, -1] as const) {
			if (cappedRows > 0) {
				addHoneycombFace(group, fx, combY + combH * 0.1, combZ, cappedRows, honeyCols, "honey", face);
			}
			if (nectarRows > 0) {
				addHoneycombFace(
					group,
					fx,
					combY - combH * 0.05,
					combZ,
					nectarRows,
					honeyCols,
					"nectar",
					face,
				);
			}
			if (emptyRows > 0) {
				addHoneycombFace(
					group,
					fx,
					combY - combH * 0.28,
					combZ,
					emptyRows,
					honeyCols,
					"empty",
					face,
				);
			}
		}

		if (cappedRows > 4) {
			addHoneyDrips(group, fx, combY - combH * 0.38, combZ, 2 + (frameIdx % 3), frameIdx * 3);
		}
		if (frameIdx % 2 === 0) addWaxCrown(group, fx, innerH * 0.39, combZ, innerD, frameIdx);

		if (frameHealth.state === "burr") {
			const burr = new Mesh(
				new BoxGeometry(0.01, innerH * 0.18, 0.014),
				new MeshStandardMaterial({ color: 0xe8d090, roughness: 0.82 }),
			);
			burr.position.set(fx + 0.012, innerH * 0.06, innerD * 0.11);
			group.add(burr);
		}

		// queen cells — peanut-shaped, appear on ~8% of frames
		const qcSeed = frameIdx * 7 + Math.floor(frameHealth.cappedPercent / 10);
		if (((qcSeed * 9301 + 49297) % 100) < 8) {
			const qcGeo = new SphereGeometry(0.006, 6, 4);
			qcGeo.scale(1, 1.6, 1);
			const qcMat = new MeshStandardMaterial({ color: 0xd4b878, roughness: 0.7 });
			const qc = new Mesh(qcGeo, qcMat);
			qc.position.set(fx + 0.01, innerH * 0.18, innerD * 0.1);
			qc.rotation.z = -0.3;
			group.add(qc);
		}

		const markerColor = frameStateColor(frameHealth.state);
		const marker = new Mesh(
			new BoxGeometry(0.028, 0.006, 0.008),
			new MeshStandardMaterial({
				color: markerColor,
				emissive: new Color(markerColor),
				emissiveIntensity: 0.45,
			}),
		);
		marker.position.set(fx, innerH * 0.42, innerD * 0.14);
		group.add(marker);
	} else if (kind === "honey") {
		const honeyRows = 16;
		addHoneycombFace(group, fx, combY + combH * 0.12, combZ, honeyRows, honeyCols, "honey", 1);
		addHoneycombFace(group, fx, combY + combH * 0.12, combZ, honeyRows, honeyCols, "honey", -1);
		addHoneycombFace(group, fx, combY - combH * 0.08, combZ, honeyRows - 2, honeyCols, "honey", 1);
		addHoneycombFace(group, fx, combY - combH * 0.08, combZ, honeyRows - 2, honeyCols, "honey", -1);
		addHoneyDrips(group, fx, combY - combH * 0.38, combZ, 2 + (frameIdx % 2), frameIdx * 5);
		if (frameIdx % 2 === 0) addWaxCrown(group, fx, innerH * 0.39, combZ, innerD, frameIdx);
	} else {
		addHoneycombFace(group, fx, combY + combH * 0.28, combZ, 5, honeyCols, "pollen", 1);
		addHoneycombFace(group, fx, combY + combH * 0.28, combZ, 5, honeyCols, "pollen", -1);
		addHoneycombFace(group, fx, combY + combH * 0.06, combZ, 8, honeyCols, "brood", 1);
		addHoneycombFace(group, fx, combY + combH * 0.06, combZ, 8, honeyCols, "brood", -1);
		addHoneycombFace(group, fx, combY - combH * 0.14, combZ, 10, honeyCols, "brood", 1);
		addHoneycombFace(group, fx, combY - combH * 0.14, combZ, 10, honeyCols, "brood", -1);
		addHoneycombFace(group, fx, combY - combH * 0.34, combZ, 7, honeyCols, "empty", 1);
		addHoneycombFace(group, fx, combY - combH * 0.34, combZ, 7, honeyCols, "empty", -1);
		if (frameIdx % 3 === 0) addBee(group, fx - 0.005, combY - combH * 0.1, combZ + 0.03);
	}
}

function addHealthLegend(
	group: Group,
	health: SuperHealthProfile,
	width: number,
	height: number,
	depth: number,
	frameCount: number,
) {
	const innerW = width * 0.9;
	const innerD = depth * 0.74;
	const spacing = innerW / (frameCount + 1);
	const chipColor = healthColor(health.overallHealth);
	const zFront = innerD * 0.22;

	// ── prominent health bar across the front ──
	const barW = innerW * 0.88;
	const barH = 0.022;
	const barMat = new MeshStandardMaterial({
		color: chipColor,
		emissive: new Color(chipColor),
		emissiveIntensity: 0.55,
		roughness: 0.3,
	});
	const healthBar = new Mesh(new BoxGeometry(barW, barH, 0.01), barMat);
	healthBar.position.set(0, height * 0.40, zFront);
	group.add(healthBar);

	// score fill — portion of the bar filled based on healthScore
	const scoreW = barW * (health.healthScore / 100);
	if (scoreW > 0.01) {
		const fillGeo = new BoxGeometry(scoreW, barH * 0.7, 0.012);
		fillGeo.translate((barW - scoreW) * 0.5, 0, 0);
		const fillMat = new MeshStandardMaterial({
			color: 0xffffff,
			emissive: new Color(chipColor),
			emissiveIntensity: 0.8,
			roughness: 0.15,
		});
		const fill = new Mesh(fillGeo, fillMat);
		fill.position.copy(healthBar.position);
		fill.position.z += 0.007;
		group.add(fill);
	}

	// ── status plaque (colored rectangle with "label") ──
	const plaqueW = 0.22;
	const plaqueH = 0.032;
	const plaque = new Mesh(
		new BoxGeometry(plaqueW, plaqueH, 0.01),
		new MeshStandardMaterial({
			color: chipColor,
			emissive: new Color(chipColor),
			emissiveIntensity: 0.5,
			roughness: 0.25,
		}),
	);
	plaque.position.set(0, height * 0.44, zFront);
	group.add(plaque);

	// frame-type summary dots below the bar
	const types: { label: string; color: number; count: number }[] = [
		{ label: "harvest", color: 0xf0c830, count: health.frames.filter((f) => f.state === "harvest" || f.state === "capped").length },
		{ label: "nectar", color: 0xd8e878, count: health.frames.filter((f) => f.state === "nectar").length },
		{ label: "building", color: 0xc8a858, count: health.frames.filter((f) => f.state === "building" || f.state === "empty").length },
	];
	const dotY = height * 0.33;
	const dotR = 0.008;
	let dotX = -innerW * 0.38;
	for (const t of types) {
		for (let d = 0; d < t.count && d < 14; d++) {
			const dot = new Mesh(
				new SphereGeometry(dotR, 6, 4),
				new MeshStandardMaterial({ color: t.color, emissive: new Color(t.color), emissiveIntensity: 0.5, roughness: 0.2 }),
			);
			dot.position.set(dotX + d * spacing * 0.55, dotY, zFront);
			group.add(dot);
		}
		dotX += spacing * 0.75;
	}

	// ── per-frame health markers ──
	for (let f = 0; f < frameCount; f++) {
		const fx = -innerW / 2 + spacing * (f + 1);
		const fr = health.frames[f];
		if (!fr) continue;
		const ledColor = frameStateColor(fr.state);
		const markerH = 0.005 + (fr.cappedPercent / 100) * 0.018;
		const led = new Mesh(
			new BoxGeometry(spacing * 0.58, markerH, 0.016),
			new MeshStandardMaterial({
				color: ledColor,
				emissive: new Color(ledColor),
				emissiveIntensity: 0.55,
				roughness: 0.2,
			}),
		);
		led.position.set(fx, height * 0.35, innerD * 0.18);
		group.add(led);
	}
}

function addFrames(
	group: Group,
	frameCount: number,
	width: number,
	height: number,
	depth: number,
	kind: "brood" | "honey",
	health?: SuperHealthProfile | null,
) {
	const innerW = width * 0.9;
	const innerH = height * 0.86;
	const innerD = depth * 0.74;
	const spacing = innerW / (frameCount + 1);

	addCavity(group, width, height, depth);

	if (kind === "honey") {
		const innerD = depth * 0.74;
		addPropolisSmears(group, innerW, innerH, innerD);
	}

	for (let f = 0; f < frameCount; f++) {
		const fx = -innerW / 2 + spacing * (f + 1);
		const frameHealth = health?.frames[f];
		addFrame(group, fx, innerW, innerH, innerD, kind, f, frameHealth);

		if (kind === "honey" && f > 0 && frameHealth?.state !== "burr") {
			const burr = new Mesh(
				new BoxGeometry(0.008, innerH * 0.22, 0.012),
				new MeshStandardMaterial({ color: 0xe8d090, roughness: 0.82 }),
			);
			burr.position.set(fx - spacing * 0.48, innerH * 0.08, innerD * 0.1);
			group.add(burr);
		}

		if (kind === "honey" && f > 0 && f % 3 === 0 && frameHealth?.state !== "burr") {
			const prevFx = -innerW / 2 + spacing * f;
			addCombBridge(group, prevFx, fx, innerH * 0.12, innerD * 0.11, innerH);
		}
	}

	if (kind === "honey") {
		populateSuperBees(group, frameCount, innerW, innerH, innerD, spacing);
		if (health) addHealthLegend(group, health, width, height, depth, frameCount);
		addSuperFrontLip(group, width, height, depth);
	}

	const lipSideL = new Mesh(
		new BoxGeometry(0.014, height * 0.9, depth * 0.9),
		new MeshStandardMaterial({
			color: 0x9a7848,
			roughness: 0.88,
			polygonOffset: true,
			polygonOffsetFactor: 1,
			polygonOffsetUnits: 1,
		}),
	);
	lipSideL.position.set(-width / 2 + 0.014, 0, 0);
	group.add(lipSideL);
	const lipSideR = lipSideL.clone();
	lipSideR.position.x = width / 2 - 0.014;
	group.add(lipSideR);
}

export function buildBoxInterior(
	label: string,
	config: HiveConfig,
	boxIndex: number | null,
	width: number,
	height: number,
	depth: number,
	health?: SuperHealthProfile | null,
): Group {
	const group = new Group();

	if (label === "Deep brood" || label === "Honey super") {
		addFrames(
			group,
			config.framesPerBox,
			width,
			height,
			depth,
			label === "Honey super" ? "honey" : "brood",
			label === "Honey super" ? health : null,
		);
		if (label === "Deep brood" && (boxIndex === 0 || boxIndex == null) && config.queenMark) {
			const mark = QUEEN_MARK_HEX[config.queenMark] ?? 0xc8860a;
			const tag = new Mesh(
				new BoxGeometry(0.06, 0.04, 0.014),
				new MeshStandardMaterial({
					color: new Color(mark),
					emissive: new Color(mark),
					emissiveIntensity: 0.55,
				}),
			);
			tag.position.set(width * 0.28, height * 0.2, depth * 0.15);
			group.add(tag);
		}
	} else if (label === "Bottom board") {
		addCavity(group, width, height, depth);
		const screen = new Mesh(
			new BoxGeometry(width * 0.7, 0.006, depth * 0.58),
			new MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.95, metalness: 0.3 }),
		);
		screen.position.set(0, -height * 0.1, -depth * 0.06);
		group.add(screen);
		for (let i = 0; i < 12; i++) {
			const slat = new Mesh(
				new BoxGeometry(width * 0.68, 0.002, 0.008),
				new MeshStandardMaterial({ color: 0x2a2a2a, roughness: 0.9 }),
			);
			slat.position.set(0, -height * 0.1, -depth * 0.28 + i * 0.045);
			group.add(slat);
		}
		const entrance = new Mesh(
			new BoxGeometry(0.16, 0.024, 0.028),
			new MeshStandardMaterial({ color: 0x1a1000, roughness: 0.9 }),
		);
		entrance.position.set(0, -height * 0.3, depth * 0.34);
		group.add(entrance);
		const landing = new Mesh(
			new BoxGeometry(0.22, 0.006, 0.06),
			new MeshStandardMaterial({ color: 0x9a7848, roughness: 0.92 }),
		);
		landing.position.set(0, -height * 0.34, depth * 0.4);
		group.add(landing);
	} else if (label === "Inner cover") {
		addCavity(group, width, height, depth);
		const notch = new Mesh(
			new BoxGeometry(0.15, 0.02, 0.05),
			new MeshStandardMaterial({ color: 0xb8956a, roughness: 0.9 }),
		);
		notch.position.set(width * 0.2, 0, -depth * 0.1);
		group.add(notch);
		const hole = new Mesh(
			new BoxGeometry(0.05, 0.015, 0.05),
			new MeshStandardMaterial({ color: 0x1a1000, roughness: 0.95 }),
		);
		hole.position.set(-width * 0.15, 0, -depth * 0.08);
		group.add(hole);
	} else if (label === "Telescoping lid") {
		const rim = new Mesh(
			new BoxGeometry(width * 0.94, height * 0.6, depth * 0.94),
			new MeshStandardMaterial({ color: 0x9a9a9a, roughness: 0.55, metalness: 0.35 }),
		);
		rim.position.set(0, -height * 0.06, 0);
		group.add(rim);
		const top = new Mesh(
			new BoxGeometry(width * 0.88, 0.008, depth * 0.88),
			new MeshStandardMaterial({ color: 0x8a8a8a, roughness: 0.5, metalness: 0.4 }),
		);
		top.position.set(0, height * 0.22, 0);
		group.add(top);
	}

	return group;
}

export function disposeInterior(group: Group) {
	group.traverse((child) => {
		if (child instanceof Mesh || child instanceof InstancedMesh) {
			child.geometry.dispose();
			if (Array.isArray(child.material)) {
				child.material.forEach((m) => m.dispose());
			} else {
				child.material.dispose();
			}
		}
	});
}
