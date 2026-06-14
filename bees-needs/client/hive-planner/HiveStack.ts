import {
	BoxGeometry,
	Color,
	CylinderGeometry,
	EdgesGeometry,
	Group,
	LineBasicMaterial,
	LineSegments,
	Mesh,
	MeshStandardMaterial,
	SphereGeometry,
} from "three";
import { createGrooveMaterial, createMaterials, createShellMaterial, createTrimMaterial } from "./materials";
import type { HiveConfig } from "./types";

const QUEEN_MARK_HEX: Record<string, number> = {
	blue: 0x4169e1,
	white: 0xf0ece4,
	yellow: 0xffd700,
	red: 0xdc143c,
	green: 0x228b22,
};

const DEEP_HEIGHT = 0.35;
const SUPER_HEIGHT = 0.28;
const THIN_HEIGHT = 0.06;
const WIDTH = 0.9;
const DEPTH = 0.9;

const GHOST_SCALE = 0.94;

export class HiveStack {
	readonly group = new Group();
	private meshes: Mesh[] = [];
	private outlines: LineSegments[] = [];
	private frameDetails: Mesh[] = [];
	private materials = createMaterials();
	private trimMat = createTrimMaterial();

	// pulse animation
	private pulsing: Mesh | null = null;
	private pulseStart = 0;
	private pulseBaseEmissive = new Color();
	private pulseDuration = 0.5;

	constructor(private ghost: boolean) {}

	/** trigger a brief glow pulse on a clicked mesh */
	pulseMesh(mesh: Mesh) {
		if (this.ghost) return;
		this.cancelPulse();
		this.pulsing = mesh;
		this.pulseStart = performance.now() * 0.001;
		this.pulseBaseEmissive.set(0, 0, 0);
	}

	cancelPulse() {
		if (!this.pulsing) return;
		const mat = this.pulsing.material as MeshStandardMaterial;
		mat.emissive.copy(this.pulseBaseEmissive);
		this.pulsing.scale.setScalar(1);
		this.pulsing = null;
	}

	/** call each frame; returns true while animation is active */
	updatePulse(now: number): boolean {
		if (!this.pulsing) return false;
		const elapsed = now - this.pulseStart;
		if (elapsed >= this.pulseDuration) {
			const mat = this.pulsing.material as MeshStandardMaterial;
			mat.emissive.copy(this.pulseBaseEmissive);
			this.pulsing.scale.setScalar(1);
			this.pulsing = null;
			return false;
		}
		const t = elapsed / this.pulseDuration;
		const glow = Math.sin(t * Math.PI) * 0.6;
		const scale = 1 + Math.sin(t * Math.PI) * 0.04;
		const mat = this.pulsing.material as MeshStandardMaterial;
		mat.emissive.setRGB(0.3 + glow, 0.2 + glow * 0.7, 0);
		this.pulsing.scale.setScalar(scale);
		return true;
	}

	setConfig(config: HiveConfig) {
		this.clear();

		let y = 0;

		const bottomY = this.addBox("Bottom board", WIDTH, THIN_HEIGHT, DEPTH, y, this.materials.bottom);
		if (!this.ghost) {
			this.addEntranceNotch(THIN_HEIGHT / 2);
			this.addLandingBoard(bottomY - THIN_HEIGHT / 2);
		}
		y = bottomY;
		const deepTop = this.addBox("Deep brood", WIDTH, DEEP_HEIGHT, DEPTH, y, this.materials.deep, config.deepBroodBoxes, config.framesPerBox);
		if (!this.ghost && config.queenMark && config.deepBroodBoxes > 0) {
			this.addQueenMark(deepTop - 0.02, config.queenMark);
		}
		y = deepTop;
		y = this.addBox("Honey super", WIDTH, SUPER_HEIGHT, DEPTH, y, this.materials.super, config.honeySupers, config.framesPerBox);
		if (!this.ghost) {
			y = this.addBox("Inner cover", WIDTH, THIN_HEIGHT, DEPTH, y, this.materials.cover);
			this.addBox("Telescoping lid", WIDTH + 0.06, THIN_HEIGHT, DEPTH + 0.06, y, this.materials.lid, 1, undefined, true);
		}
	}

	getHeight(): number {
		let total = 0;
		for (const mesh of this.meshes) {
			const geo = mesh.geometry as BoxGeometry;
			if (geo.parameters?.height == null) continue;
			total += geo.parameters.height + 0.015;
		}
		return total;
	}

	getMeshes(): Mesh[] {
		return this.meshes;
	}

	getOutlines(): LineSegments[] {
		return this.outlines;
	}

	private addBox(
		label: string,
		width: number,
		height: number,
		depth: number,
		yOffset: number,
		material: MeshStandardMaterial,
		count = 1,
		framesPerBox?: number,
		isLid = false,
	): number {
		for (let i = 0; i < count; i++) {
			const geo = new BoxGeometry(width, height, depth);
			const mesh = new Mesh(geo, createShellMaterial(material));
			const cy = yOffset + height / 2;
			mesh.position.y = cy;
			mesh.userData.label = label;
			mesh.userData.boxIndex = count > 1 ? i : null;
			mesh.userData.boxWidth = width;
			mesh.userData.boxHeight = height;
			mesh.userData.boxDepth = depth;

			if (this.ghost) {
				mesh.scale.setScalar(GHOST_SCALE);
				mesh.material.transparent = true;
				const mat = mesh.material as MeshStandardMaterial;
				mat.opacity = 0.12;
				mat.depthWrite = false;
				mesh.renderOrder = 0;

				const edgeGeo = new EdgesGeometry(geo);
				const edgeMat = new LineBasicMaterial({
					color: (material as MeshStandardMaterial).color,
					transparent: true,
					opacity: 0.45,
					depthTest: true,
					depthWrite: false,
				});
				const outline = new LineSegments(edgeGeo, edgeMat);
				outline.position.y = cy;
				outline.scale.setScalar(GHOST_SCALE);
				outline.renderOrder = 1;
				outline.userData.label = label;
				this.group.add(outline);
				this.outlines.push(outline);
			} else {
				mesh.renderOrder = 2;
				this.addBoxOutline(mesh, geo);
				this.addBoxShellDetail(mesh, label, width, height, depth, isLid);

				if (framesPerBox && framesPerBox > 0 && label !== "Bottom board") {
					this.addFrameGrooves(mesh, width, height, depth, framesPerBox, material.color.getHex());
				}
			}

			this.group.add(mesh);
			this.meshes.push(mesh);
			yOffset += height + 0.015;
		}
		return yOffset;
	}

	private addBoxOutline(mesh: Mesh, geo: BoxGeometry) {
		const edgeGeo = new EdgesGeometry(geo);
		const edgeMat = new LineBasicMaterial({
			color: 0x2a1a08,
			transparent: true,
			opacity: 0.42,
			depthWrite: false,
			depthTest: true,
			polygonOffset: true,
			polygonOffsetFactor: -2,
			polygonOffsetUnits: -2,
		});
		const outline = new LineSegments(edgeGeo, edgeMat);
		outline.scale.setScalar(1.007);
		outline.renderOrder = 5;
		mesh.add(outline);
	}

	private addBoxShellDetail(
		mesh: Mesh,
		label: string,
		width: number,
		height: number,
		depth: number,
		isLid: boolean,
	) {
		const trim = this.trimMat.clone();

		const rabbetGeo = new BoxGeometry(width * 0.96, 0.014, 0.02);
		const topRabbet = new Mesh(rabbetGeo, trim);
		topRabbet.position.set(0, height / 2 - 0.01, depth / 2 + 0.003);
		topRabbet.renderOrder = 3;
		mesh.add(topRabbet);

		const bottomRabbet = new Mesh(rabbetGeo.clone(), trim.clone());
		bottomRabbet.position.set(0, -height / 2 + 0.01, depth / 2 + 0.003);
		mesh.add(bottomRabbet);

		for (const sx of [-1, 1]) {
			for (const sz of [-1, 1]) {
				const corner = new Mesh(new BoxGeometry(0.022, height * 0.92, 0.022), trim.clone());
				corner.position.set(sx * (width / 2 - 0.016), 0, sz * (depth / 2 - 0.016));
				corner.renderOrder = 4;
				mesh.add(corner);
			}
		}

		if (label === "Honey super" || label === "Deep brood") {
			for (const sx of [-1, 1]) {
				const grip = new Mesh(new BoxGeometry(0.014, height * 0.24, depth * 0.36), trim.clone());
				grip.position.set(sx * (width / 2 + 0.003), 0, 0);
				grip.renderOrder = 4;
				mesh.add(grip);
			}

			const bandColor = label === "Honey super" ? 0xa88020 : 0x9a7010;
			const band = new Mesh(
				new BoxGeometry(width * 0.98, 0.01, depth * 0.98),
				new MeshStandardMaterial({
					color: bandColor,
					roughness: 0.85,
					polygonOffset: true,
					polygonOffsetFactor: 3,
					polygonOffsetUnits: 3,
				}),
			);
			band.position.set(0, height / 2 - 0.026, 0);
			band.renderOrder = 4;
			mesh.add(band);

			// extra detail for honey supers only
			if (label === "Honey super") {
				this.addSuperDetail(mesh, width, height, depth);
			}
		}

		if (label === "Bottom board") {
			const screen = new Mesh(
				new BoxGeometry(width * 0.72, 0.005, depth * 0.55),
				new MeshStandardMaterial({ color: 0x2e2e2e, roughness: 0.92, metalness: 0.25 }),
			);
			screen.position.set(0, height / 2 + 0.004, -depth * 0.05);
			screen.renderOrder = 3;
			mesh.add(screen);
		}

		if (isLid) {
			const drop = 0.052;
			const thick = 0.016;
			const y = -height / 2 - drop / 2;
			const skirts = [
				new Mesh(new BoxGeometry(width * 0.94, drop, thick), trim.clone()),
				new Mesh(new BoxGeometry(width * 0.94, drop, thick), trim.clone()),
				new Mesh(new BoxGeometry(thick, drop, depth * 0.94), trim.clone()),
				new Mesh(new BoxGeometry(thick, drop, depth * 0.94), trim.clone()),
			];
			skirts[0].position.set(0, y, depth / 2);
			skirts[1].position.set(0, y, -depth / 2);
			skirts[2].position.set(-width / 2, y, 0);
			skirts[3].position.set(width / 2, y, 0);
			for (const skirt of skirts) {
				skirt.renderOrder = 3;
				mesh.add(skirt);
			}
		}
	}

	private addSuperDetail(mesh: Mesh, width: number, height: number, depth: number) {
		// ventilation holes — small circular cutouts on front face
		const ventGeo = new CylinderGeometry(0.016, 0.016, 0.012, 8);
		const ventMat = new MeshStandardMaterial({ color: 0x0a0600, roughness: 0.9 });
		for (const sx of [-1, 1]) {
			const vent = new Mesh(ventGeo, ventMat);
			vent.rotation.x = Math.PI / 2;
			vent.position.set(sx * width * 0.32, height * 0.28, depth / 2 + 0.006);
			vent.renderOrder = 4;
			mesh.add(vent);
		}

		// metal frame rests on top inside edge
		const restGeo = new BoxGeometry(0.03, 0.006, 0.018);
		const restMat = new MeshStandardMaterial({ color: 0x707070, roughness: 0.4, metalness: 0.85 });
		for (const sx of [-1, 1]) {
			const rest = new Mesh(restGeo, restMat);
			rest.position.set(sx * width * 0.35, height / 2 - 0.016, depth / 2 - 0.01);
			rest.renderOrder = 5;
			mesh.add(rest);
		}

		// nail heads — tiny dots on corners
		const nailGeo = new SphereGeometry(0.008, 6, 4);
		const nailMat = new MeshStandardMaterial({ color: 0x555555, roughness: 0.3, metalness: 0.9 });
		for (const sx of [-1, 1]) {
			for (const sz of [-1, 1]) {
				const nail = new Mesh(nailGeo, nailMat);
				nail.position.set(sx * (width / 2 - 0.022), height / 2 - 0.008, sz * (depth / 2 - 0.022));
				nail.renderOrder = 5;
				mesh.add(nail);
			}
		}

		// wax/propolis smear — subtle amber patch on front
		const smearGeo = new BoxGeometry(0.06, 0.018, 0.004);
		const smearMat = new MeshStandardMaterial({
			color: 0xd4a030,
			roughness: 0.6,
			transparent: true,
			opacity: 0.35,
			depthWrite: false,
		});
		const smear = new Mesh(smearGeo, smearMat);
		smear.position.set(width * 0.22, -height * 0.12, depth / 2 + 0.006);
		smear.renderOrder = 4;
		mesh.add(smear);

		// top rim highlight — thin strip emphasizing the top edge
		const rimGeo = new BoxGeometry(width * 0.94, 0.006, 0.008);
		const rimMat = new MeshStandardMaterial({
			color: 0xb89030,
			roughness: 0.4,
			emissive: 0x1a1000,
			emissiveIntensity: 0.12,
		});
		for (const sz of [-1, 1]) {
			const rim = new Mesh(rimGeo, rimMat);
			rim.position.set(0, height / 2 + 0.003, sz * (depth / 2 + 0.002));
			rim.renderOrder = 4;
			mesh.add(rim);
		}
	}

	private addFrameGrooves(
		mesh: Mesh,
		width: number,
		height: number,
		depth: number,
		frameCount: number,
		baseColor: number,
	) {
		const spacing = width / (frameCount + 1);
		const grooveMat = createGrooveMaterial(new Color(baseColor).multiplyScalar(0.42).getHex());
		const lineMat = createGrooveMaterial(new Color(baseColor).multiplyScalar(0.62).getHex());

		for (let f = 0; f < frameCount; f++) {
			const fx = -width / 2 + spacing * (f + 1);

			const groove = new Mesh(new BoxGeometry(0.01, height * 0.84, 0.022), grooveMat);
			groove.position.set(fx, 0, depth / 2 + 0.01);
			groove.renderOrder = 4;
			mesh.add(groove);

			const edge = new Mesh(new BoxGeometry(0.004, height * 0.8, 0.018), lineMat);
			edge.position.set(fx - 0.012, 0, depth / 2 + 0.009);
			edge.renderOrder = 4;
			mesh.add(edge);

			const edgeR = new Mesh(new BoxGeometry(0.004, height * 0.8, 0.018), lineMat.clone());
			edgeR.position.set(fx + 0.012, 0, depth / 2 + 0.009);
			edgeR.renderOrder = 4;
			mesh.add(edgeR);
		}
	}

	private addLandingBoard(bottomY: number) {
		const plank = new Mesh(
			new BoxGeometry(0.24, 0.008, 0.08),
			new MeshStandardMaterial({ color: 0x6a5020, roughness: 0.9 }),
		);
		plank.position.set(0, bottomY - 0.004, DEPTH / 2 + 0.05);
		plank.userData.label = "Entrance";
		plank.renderOrder = 3;
		this.group.add(plank);
		this.frameDetails.push(plank);
	}

	private addEntranceNotch(bottomY: number) {
		const notchGeo = new BoxGeometry(0.16, 0.02, 0.028);
		const notchMat = new MeshStandardMaterial({ color: 0x1a1000, roughness: 0.9 });
		const notch = new Mesh(notchGeo, notchMat);
		notch.position.set(0, bottomY - THIN_HEIGHT / 2 + 0.01, DEPTH / 2 + 0.01);
		notch.userData.label = "Entrance";
		notch.renderOrder = 3;
		this.group.add(notch);
		this.frameDetails.push(notch);
	}

	private addQueenMark(y: number, mark: string) {
		const color = QUEEN_MARK_HEX[mark] ?? 0xc8860a;
		const geo = new SphereGeometry(0.06, 16, 16);
		const mat = new MeshStandardMaterial({ color: new Color(color), emissive: new Color(color), emissiveIntensity: 0.25 });
		const dot = new Mesh(geo, mat);
		dot.position.set(WIDTH * 0.38, y, DEPTH * 0.38);
		dot.userData.label = "Queen mark";
		dot.renderOrder = 3;
		this.group.add(dot);
		this.meshes.push(dot);
	}

	private clear() {
		for (const mesh of this.meshes) {
			this.disposeMeshTree(mesh);
			this.group.remove(mesh);
		}
		this.meshes = [];

		for (const detail of this.frameDetails) {
			detail.geometry.dispose();
			const mat = detail.material;
			if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
			else mat.dispose();
			this.group.remove(detail);
		}
		this.frameDetails = [];

		for (const outline of this.outlines) {
			outline.geometry.dispose();
			(outline.material as LineBasicMaterial).dispose();
			this.group.remove(outline);
		}
		this.outlines = [];

		this.pulsing = null;
	}

	private disposeMeshTree(mesh: Mesh) {
		mesh.traverse((child) => {
			if (child instanceof Mesh || child instanceof LineSegments) {
				child.geometry.dispose();
				const mat = child.material;
				if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
				else mat.dispose();
			}
		});
	}

	dispose() {
		this.clear();
		for (const mat of Object.values(this.materials)) {
			mat.dispose();
		}
		this.trimMat.dispose();
	}
}
