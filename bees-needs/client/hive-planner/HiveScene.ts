import {
	AmbientLight,
	BoxGeometry,
	Color,
	CylinderGeometry,
	DirectionalLight,
	Group,
	Mesh,
	MeshBasicMaterial,
	MeshStandardMaterial,
	PerspectiveCamera,
	PointLight,
	Plane,
	Raycaster,
	Scene,
	SphereGeometry,
	Vector2,
	Vector3,
	WebGLRenderer,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { HiveComponentSelection } from "./componentDetails";
import { buildInspectionTools, disposeInspectionTools, type InspectionTools } from "./inspectionTools";
import { HiveStack } from "./HiveStack";
import { buildBoxInterior, disposeInterior } from "./interiorDetail";
import {
	computeSuperHealth,
	type HealthContext,
	type InspectionSnapshot,
	type SuperHealthProfile,
} from "./superHealth";
import type { HiveConfig } from "./types";
import {
	type BeeState,
	computeNeighborFields,
	initAmbientBees,
	updateAmbientBees,
} from "./ambientBeeSimulation";
import { BeeGeometryKit } from "./beeGeometry";
import { ERUPTION_PROFILES, EruptionBeePool, eruptionKindForLabel } from "./eruptionBeePool";
import { ForagerBeePool } from "./foragerBeePool";
import { SmokeSystem } from "./smokeSystem";
import { FocusController } from "./focusController";
import { clampSmokerDrag } from "./smokerPlacement";
import { disposeGroup, smoothstep } from "./sceneUtils";

export type { SuperHealthProfile };

const HOVER_EMISSIVE = new Color(0xff9900);
const NEUTRAL_EMISSIVE = new Color(0, 0, 0);

export class HiveScene {
	private renderer: WebGLRenderer;
	private scene: Scene;
	private camera: PerspectiveCamera;
	private controls: OrbitControls;
	private stackGroup: Group;
	private beesGroup = new Group();
	private beeKit = new BeeGeometryKit();
	private bees: BeeState[] = [];
	private eruptionPool = new EruptionBeePool();
	private foragerPool = new ForagerBeePool();
	private foragersGroup = new Group();
	private smokerGroup = new Group();
	private smokeGroup = new Group();
	private smoke = new SmokeSystem(this.smokeGroup);
	private focus: FocusController;
	private boxEruptActive = false;
	private smokerMeshes: Mesh[] = [];
	private draggingSmoker = false;
	private smokerDragPlane = new Plane(new Vector3(0, 1, 0), 0);
	private ghostStack: HiveStack | null = null;
	private plannedStack: HiveStack;
	private raycaster = new Raycaster();
	private pointer = new Vector2();
	private animId = 0;
	private idlePhase = 0;
	private interacting = false;
	private disposed = false;
	private showGhost = true;
	private hovered: Mesh | null = null;
	private hoveredEmissive = new Color();
	private hiveConfig: HiveConfig = { deepBroodBoxes: 1, honeySupers: 0, framesPerBox: 10 };
	private focusLight: PointLight | null = null;
	private focusFillLight: PointLight | null = null;
	private focusShellRestore: { opacity: number; transparent: boolean } | null = null;
	private controlsWereEnabled = true;
	private stackOffsetTarget = 0;
	private stackOffsetCurrent = 0;
	private healthCtx: HealthContext = { siteId: "", hiveIndex: 0, inspection: null };
	private inspectionTools: InspectionTools | null = null;
	private inspectionAnim = 0;
	private smokerHomePos = new Vector3(0.7, 0.15, 0.65);
	private smokerInspectPos = new Vector3();
	private _worldFocus = new Vector3();
	private pendingFocus: {
		mesh: Mesh;
		selection: HiveComponentSelection;
		health: SuperHealthProfile | null;
	} | null = null;

	constructor(
		private container: HTMLElement,
		private onSelect: (selection: HiveComponentSelection | null, health?: SuperHealthProfile | null) => void,
	) {
		this.renderer = new WebGLRenderer({ antialias: true, alpha: true });
		this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
		this.renderer.setClearColor(0xfaf6ef, 1);
		container.appendChild(this.renderer.domElement);

		this.scene = new Scene();
		this.camera = new PerspectiveCamera(40, 1, 0.1, 100);

		const ambient = new AmbientLight(0xffffff, 0.58);
		const sun = new DirectionalLight(0xfff5e0, 1.15);
		sun.position.set(4, 8, 5);
		const fill = new DirectionalLight(0xfff8f0, 0.5);
		fill.position.set(-3, 4, 7);
		const rim = new DirectionalLight(0xc8d8f0, 0.28);
		rim.position.set(5, 3, -3);
		this.scene.add(ambient, sun, fill, rim);

		this.stackGroup = new Group();
		this.scene.add(this.stackGroup);

		this.plannedStack = new HiveStack(false);
		this.stackGroup.add(this.plannedStack.group);

		this.scene.add(this.beesGroup);
		this.scene.add(this.foragersGroup);

		this.createSmoker();
		this.scene.add(this.smokeGroup);
		this.scene.add(this.smokerGroup);

		this.controls = new OrbitControls(this.camera, this.renderer.domElement);
		this.controls.enableDamping = true;
		this.controls.dampingFactor = 0.08;
		this.controls.minDistance = 3;
		this.controls.maxDistance = 8;
		this.controls.maxPolarAngle = Math.PI / 2.1;
		this.controls.minPolarAngle = Math.PI / 6;
		this.controls.addEventListener("change", () => {
			if (!this.focus.focusMesh && !this.draggingSmoker) {
				this.focus.cameraUserAdjusted = true;
			}
		});

		this.focus = new FocusController(this.camera, this.controls);
		this.focus.fitCamera(this.plannedStack.getHeight());

		this.bees = initAmbientBees(this.beeKit, this.beesGroup, this.plannedStack.getHeight());
		this.eruptionPool.init(this.beeKit, this.beesGroup);
		this.foragerPool.init(this.beeKit, this.foragersGroup);

		this.renderer.domElement.addEventListener("pointerdown", this.onPointerDown);
		this.renderer.domElement.addEventListener("pointermove", this.onPointerMove);
		document.addEventListener("visibilitychange", this.onVisibility);
		window.addEventListener("resize", this.onResize);

		this.onResize();
		this.animate();
	}

	setStacks(current: HiveConfig, target: HiveConfig) {
		this.forceClearFocus();
		this.hiveConfig = target;

		if (this.ghostStack) {
			this.stackGroup.remove(this.ghostStack.group);
			this.ghostStack.dispose();
		}

		if (this.showGhost) {
			this.ghostStack = new HiveStack(true);
			this.ghostStack.setConfig(current);
			this.stackGroup.add(this.ghostStack.group);
		}

		this.plannedStack.setConfig(target);
		this.distributeBees();
		this.focus.fitCamera(this.plannedStack.getHeight(), this.focus.cameraUserAdjusted);
		this.refreshSmokerHome();
	}

	private refreshSmokerHome() {
		const resolved = clampSmokerDrag(
			this.smokerHomePos.x,
			this.smokerHomePos.y,
			this.smokerHomePos.z,
			this.plannedStack.getHeight(),
		);
		this.smokerHomePos.copy(resolved);
		if (!this.draggingSmoker && !this.focus.focusMesh) {
			this.smokerGroup.position.copy(resolved);
		}
	}

	private placeSmoker(x: number, y: number, z: number) {
		const resolved = clampSmokerDrag(x, y, z, this.plannedStack.getHeight());
		this.smokerGroup.position.copy(resolved);
		return resolved;
	}

	private distributeBees() {
		const hiveHeight = this.plannedStack.getHeight();
		const span = Math.max(hiveHeight, 0.4);
		for (const bee of this.bees) {
			if (bee.anchorY === 0 || bee.anchorY > span) {
				bee.anchorY = 0.08 + Math.random() * span;
			}
		}
	}

	setShowGhost(show: boolean) {
		this.showGhost = show;
		if (this.ghostStack) {
			this.ghostStack.group.visible = show;
		}
	}

	setTarget(target: HiveConfig) {
		this.plannedStack.setConfig(target);
	}

	setHealthContext(siteId: string, hiveIndex: number, inspection: InspectionSnapshot | null) {
		this.healthCtx = { siteId, hiveIndex, inspection };
	}

	markInteracting(active: boolean) {
		this.interacting = active;
	}

	private resetMeshEmissive(mesh: Mesh) {
		const mat = mesh.material as MeshStandardMaterial;
		mat.emissive.copy(NEUTRAL_EMISSIVE);
		mesh.scale.setScalar(1);
	}

	focusComponent(mesh: Mesh, selection: HiveComponentSelection, health: SuperHealthProfile | null) {
		if (
			mesh === this.focus.focusMesh &&
			this.focus.focusSlideTarget === 1 &&
			!this.focus.closing
		) {
			return;
		}

		if (this.focus.focusMesh || this.focus.focusSlide > 0.015) {
			this.pendingFocus = { mesh, selection, health };
			if (this.focus.focusSlideTarget === 1) {
				this.startFocusClose();
			}
			return;
		}

		this.beginFocus(mesh);
		this.onSelect(selection, health);
	}

	private beginFocus(mesh: Mesh) {
		this.plannedStack.cancelPulse();

		this.focus.open(mesh, this.camera, this.controls, this.draggingSmoker);
		this.stackOffsetTarget = 0;

		const shell = mesh.material as MeshStandardMaterial;
		this.focusShellRestore = { opacity: shell.opacity, transparent: shell.transparent };
		mesh.renderOrder = 10;

		const w = (mesh.userData.boxWidth as number) ?? 0.9;
		const h = (mesh.userData.boxHeight as number) ?? 0.35;
		const d = (mesh.userData.boxDepth as number) ?? 0.9;
		const label = mesh.userData.label as string;

		this.focus.focusHealth =
			label === "Honey super"
				? computeSuperHealth(this.hiveConfig, mesh.userData.boxIndex ?? null, this.healthCtx)
				: null;

		this.focus.focusInterior = buildBoxInterior(
			label,
			this.hiveConfig,
			mesh.userData.boxIndex ?? null,
			w,
			h,
			d,
			this.focus.focusHealth,
		);
		if (this.focus.focusInterior) {
			this.focus.focusInterior.renderOrder = 12;
			this.focus.focusInterior.traverse((child) => {
				if (child instanceof Mesh) child.renderOrder = 12;
			});
		}
		mesh.add(this.focus.focusInterior);

		if (this.focus.focusHealth) this.startInspectionSequence(mesh, h, d);

		const eruptionKind = eruptionKindForLabel(label);
		if (eruptionKind) {
			this.boxEruptActive = true;
			this.eruptionPool.trigger(mesh, this.bees, ERUPTION_PROFILES[eruptionKind]);
		}

		this.focusLight = new PointLight(0xfff4d0, this.focus.focusIsSuper ? 3.2 : 2.2, 3.5);
		this.focusLight.position.set(0, h * 0.12, d * 0.62);
		mesh.add(this.focusLight);

		const fillLight = new PointLight(0xfff8e8, this.focus.focusIsSuper ? 1.6 : 0.9, 2.8);
		fillLight.position.set(0, -h * 0.05, d * 0.75);
		mesh.add(fillLight);
		this.focusFillLight = fillLight;

		if (this.focus.focusIsSuper) {
			const rimLight = new PointLight(0xffe8a0, 1.1, 2.2);
			rimLight.position.set(w * 0.35, h * 0.2, d * 0.5);
			mesh.add(rimLight);
			mesh.userData.focusRimLight = rimLight;
		}

		this.controlsWereEnabled = this.controls.enabled;

		if (this.hovered === mesh) this.hovered = null;
		this.resetMeshEmissive(mesh);
		this.plannedStack.pulseMesh(mesh);
	}

	private startFocusClose() {
		if (!this.focus.focusMesh) return;
		this.focus.requestClose();
		this.stackOffsetTarget = 0;
		this.boxEruptActive = false;
		this.eruptionPool.clearProfile();
	}

	private tryOpenPendingFocus() {
		if (!this.pendingFocus || this.focus.focusMesh) return;
		const next = this.pendingFocus;
		this.pendingFocus = null;
		this.beginFocus(next.mesh);
		this.onSelect(next.selection, next.health);
	}

	forceClearFocus() {
		this.pendingFocus = null;
		if (!this.focus.focusMesh && this.focus.focusSlide < 0.015) return;
		this.finishClearFocus();
	}

	private startInspectionSequence(mesh: Mesh, boxH: number, boxD: number) {
		this.stopInspectionSequence();
		this.inspectionAnim = 0;
		this.inspectionTools = buildInspectionTools();
		this.scene.add(this.inspectionTools.group);
		this.smokerHomePos.copy(this.smokerGroup.position);
		mesh.getWorldPosition(this._worldFocus);
		const candidate = new Vector3(
			this._worldFocus.x + 0.38,
			this._worldFocus.y + boxH * 0.12,
			this._worldFocus.z + boxD * 0.22,
		);
		this.smokerInspectPos.copy(
			clampSmokerDrag(candidate.x, candidate.y, candidate.z, this.plannedStack.getHeight()),
		);
	}

	private stopInspectionSequence() {
		if (this.inspectionTools) {
			disposeInspectionTools(this.inspectionTools);
			this.scene.remove(this.inspectionTools.group);
			this.inspectionTools = null;
		}
		this.inspectionAnim = 0;
		this.focus.focusHealth = null;
		if (!this.draggingSmoker) {
			this.smokerGroup.position.copy(this.smokerHomePos);
		}
	}

	private updateInspectionSequence(dt: number) {
		if (!this.inspectionTools || !this.focus.focusMesh) {
			return;
		}

		const closing = this.focus.closing;
		const slide = this.focus.focusSlide;
		const closeOut = closing ? smoothstep(Math.min(1, (1 - slide) / 0.42)) : 0;

		if (!closing && slide < 0.15) {
			this.inspectionTools.group.visible = false;
			return;
		}

		this.inspectionTools.group.visible = closeOut < 0.98;
		this.inspectionAnim += dt;
		const t = this.inspectionAnim;
		this.focus.getWorldFocusPosition(this._worldFocus);

		if (!this.draggingSmoker) {
			const smokeBlend = closing
				? (1 - closeOut) * Math.min(1, (slide - 0.2) / 0.6) * (0.55 + 0.12 * Math.sin(t * 1.8))
				: Math.min(1, (slide - 0.2) / 0.6) * (0.55 + 0.12 * Math.sin(t * 1.8));
			const candidate = new Vector3(
				this._worldFocus.x + 0.38,
				this._worldFocus.y + ((this.focus.focusMesh.userData.boxHeight as number) ?? 0.28) * 0.12,
				this._worldFocus.z + ((this.focus.focusMesh.userData.boxDepth as number) ?? 0.9) * 0.22,
			);
			this.smokerInspectPos.copy(
				clampSmokerDrag(candidate.x, candidate.y, candidate.z, this.plannedStack.getHeight()),
			);
			const lerped = new Vector3().lerpVectors(this.smokerHomePos, this.smokerInspectPos, smokeBlend);
			this.placeSmoker(lerped.x, lerped.y, lerped.z);
			if (!closing && smokeBlend > 0.35) this.smoke.addEmitAcc(dt * 10);
		}

		const { hiveTool, frameHook, notepad } = this.inspectionTools;
		const toolPhase = closing
			? (1 - closeOut) * Math.max(0, Math.min(1, (t - 0.6) / 1.4))
			: Math.max(0, Math.min(1, (t - 0.6) / 1.4));
		const hookPhase = closing
			? (1 - closeOut) * Math.max(0, Math.min(1, (t - 2.2) / 1.0))
			: Math.max(0, Math.min(1, (t - 2.2) / 1.0));
		const toolRetreat = closeOut * 0.55;

		hiveTool.position.set(
			this._worldFocus.x + 0.62 - toolPhase * 0.38 + toolRetreat * 0.45,
			this._worldFocus.y - 0.06 + toolPhase * 0.04 - toolRetreat * 0.08,
			this._worldFocus.z + 0.48 + toolRetreat * 0.35,
		);
		hiveTool.rotation.set(
			-0.25 + toolPhase * 0.15 + toolRetreat * 0.35,
			-0.55 + toolPhase * 0.35,
			toolRetreat * 0.25,
		);

		frameHook.position.set(
			this._worldFocus.x + 0.08 + toolRetreat * 0.2,
			this._worldFocus.y + 0.02 + hookPhase * 0.06 - toolRetreat * 0.12,
			this._worldFocus.z + 0.42 + toolRetreat * 0.28,
		);
		frameHook.rotation.set(-0.35 - hookPhase * 0.25 - toolRetreat * 0.4, 0.2, 0);
		frameHook.visible = hookPhase > 0.05 && closeOut < 0.92;

		notepad.position.set(
			this._worldFocus.x - 0.52 - toolRetreat * 0.4,
			this._worldFocus.y - 0.12 + Math.sin(t * 1.4) * 0.012 * (1 - closeOut) - toolRetreat * 0.06,
			this._worldFocus.z + 0.55 + toolRetreat * 0.3,
		);
		notepad.rotation.set(
			0.12 + toolRetreat * 0.2,
			0.35,
			Math.sin(t * 1.2) * 0.04 * (1 - closeOut),
		);
	}

	private clearingFocus = false;

	clearFocus() {
		if (this.clearingFocus) return;
		this.clearingFocus = true;
		this.pendingFocus = null;
		this.startFocusClose();
		this.onSelect(null, null);
		this.clearingFocus = false;
	}

	private finishClearFocus() {
		this.plannedStack.cancelPulse();
		this.stopInspectionSequence();

		const clearedMesh = this.focus.focusMesh;

		if (this.focus.focusInterior && clearedMesh) {
			clearedMesh.remove(this.focus.focusInterior);
			disposeInterior(this.focus.focusInterior);
			this.focus.focusInterior = null;
		}

		if (this.focusLight && clearedMesh) {
			clearedMesh.remove(this.focusLight);
			this.focusLight = null;
		}

		if (this.focusFillLight && clearedMesh) {
			clearedMesh.remove(this.focusFillLight);
			this.focusFillLight = null;
		}

		const rim = clearedMesh?.userData.focusRimLight as PointLight | undefined;
		if (rim && clearedMesh) {
			clearedMesh.remove(rim);
			delete clearedMesh.userData.focusRimLight;
		}

		this.focus.restoreShell(this.focusShellRestore);
		this.focusShellRestore = null;

		if (clearedMesh) {
			this.resetMeshEmissive(clearedMesh);
		}

		this.focus.restoreMeshTransform();
		this.focus.restoreCamera(this.controlsWereEnabled);
		this.focus.clearFocusState();
		this.stackOffsetTarget = 0;

		if (this.hovered === clearedMesh) this.hovered = null;
		this.boxEruptActive = false;
		this.eruptionPool.clearProfile();

		this.tryOpenPendingFocus();
	}

	private onPointerDown = (event: PointerEvent) => {
		const rect = this.renderer.domElement.getBoundingClientRect();
		this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
		this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
		this.raycaster.setFromCamera(this.pointer, this.camera);

		const smokerHits = this.raycaster.intersectObjects(this.smokerMeshes, false);
		if (smokerHits.length > 0) {
			this.draggingSmoker = true;
			this.smoke.burst(10, this.smokerGroup);
			this.smokerGroup.position.y = 0.35;
			this.controls.enabled = false;
			this.renderer.domElement.addEventListener("pointerup", this.onSmokerRelease);
			this.renderer.domElement.style.cursor = "grabbing";
			return;
		}

		const hits = this.raycaster.intersectObjects(this.plannedStack.getMeshes(), false);
		const hitMesh = hits[0]?.object as Mesh | undefined;
		const label = hitMesh?.userData.label as string | undefined;
		// only supers and brood boxes are inspectable
		const isInspectable = label === "Honey super" || label === "Deep brood";
		if (isInspectable) {
			if (
				hitMesh === this.focus.focusMesh &&
				this.focus.focusSlideTarget === 1 &&
				!this.focus.closing
			) {
				this.clearFocus();
				return;
			}
			if (hitMesh === this.focus.focusMesh && this.focus.closing) {
				return;
			}
			const selection: HiveComponentSelection = {
				label: hitMesh.userData.label as string,
				boxIndex: hitMesh.userData.boxIndex ?? null,
			};
			const health =
				hitMesh.userData.label === "Honey super"
					? computeSuperHealth(this.hiveConfig, selection.boxIndex, this.healthCtx)
					: null;
			this.focusComponent(hitMesh, selection, health);
			return;
		}

		if (this.focus.focusMesh) {
			this.clearFocus();
		}
	};

	private onSmokerRelease = () => {
		this.draggingSmoker = false;
		this.placeSmoker(
			this.smokerGroup.position.x,
			this.smokerGroup.position.y,
			this.smokerGroup.position.z,
		);
		this.controls.enabled = this.controlsWereEnabled;
		this.renderer.domElement.style.cursor = "";
		this.renderer.domElement.removeEventListener("pointerup", this.onSmokerRelease);
	};

	private onPointerMove = (event: PointerEvent) => {
		const rect = this.renderer.domElement.getBoundingClientRect();
		this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
		this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
		this.raycaster.setFromCamera(this.pointer, this.camera);

		if (this.draggingSmoker) {
			const smokerY = this.smokerGroup.position.y;
			this.smokerDragPlane.constant = -smokerY;
			const intersection = new Vector3();
			const hit = this.raycaster.ray.intersectPlane(this.smokerDragPlane, intersection);
			if (hit) {
				this.placeSmoker(intersection.x, smokerY, intersection.z);
			}
			return;
		}

		const smokerHits = this.raycaster.intersectObjects(this.smokerMeshes, false);
		this.renderer.domElement.style.cursor = smokerHits.length > 0 ? "grab" : "";

		const hits = this.raycaster.intersectObjects(this.plannedStack.getMeshes(), false);
		const rawHit = hits[0]?.object as Mesh | undefined;
		const hitLabel = rawHit?.userData.label as string | undefined;
		const hit = (hitLabel === "Honey super" || hitLabel === "Deep brood") ? rawHit : undefined;

		if (this.hovered && this.hovered !== hit) {
			if (this.hovered !== this.focus.focusMesh) {
				this.resetMeshEmissive(this.hovered);
			}
			this.hovered = null;
		}

		if (hit && hit !== this.hovered && hit !== this.focus.focusMesh) {
			const mat = hit.material as MeshStandardMaterial;
			this.hoveredEmissive.copy(mat.emissive);
			mat.emissive.copy(HOVER_EMISSIVE);
			this.hovered = hit;
		}
	};

	private onVisibility = () => {
		if (document.hidden) {
			cancelAnimationFrame(this.animId);
		} else if (!this.disposed) {
			this.animate();
		}
	};

	private onResize = () => {
		const w = this.container.clientWidth;
		const h = this.container.clientHeight;
		this.renderer.setSize(w, h, false);
		this.camera.aspect = w / h;
		this.camera.updateProjectionMatrix();
	};

	private animate = () => {
		if (this.disposed) return;
		this.animId = requestAnimationFrame(this.animate);

		const dt = Math.min(0.05, 1 / 60);
		const now = performance.now() * 0.001;

		if (!this.interacting && !document.hidden) {
			this.idlePhase += 0.008;
			this.stackGroup.rotation.y = Math.sin(this.idlePhase) * 0.008;
		}

		this.stackOffsetCurrent += (this.stackOffsetTarget - this.stackOffsetCurrent) * Math.min(1, dt * 7);
		this.stackGroup.position.x = this.stackOffsetCurrent;

		this.focus.update(dt, {
			draggingSmoker: this.draggingSmoker,
			controlsWereEnabled: this.controlsWereEnabled,
			focusLight: this.focusLight,
			focusFillLight: this.focusFillLight,
			focusShellRestore: this.focusShellRestore,
			onFinishClose: () => this.finishClearFocus(),
		});
		this.updateInspectionSequence(dt);
		this.eruptionPool.update(dt, {
			active: this.boxEruptActive,
			mesh: this.focus.focusMesh,
			slideTarget: this.focus.focusSlideTarget,
			slide: this.focus.focusSlide,
			slidePhaseEnd: this.focus.slidePhaseEnd,
		});
		if (this.focus.focusSlideTarget === 0) {
			this.boxEruptActive = false;
			this.eruptionPool.clearProfile();
		}

		const neighborFields = computeNeighborFields(this.bees);
		updateAmbientBees(this.bees, neighborFields, {
			hiveH: this.plannedStack.getHeight(),
			hiveYaw: this.stackGroup.rotation.y,
			stackOffsetX: this.stackOffsetCurrent,
			smokerX: this.smokerGroup.position.x,
			smokerY: this.smokerGroup.position.y,
			smokerZ: this.smokerGroup.position.z,
			interacting: this.interacting,
			draggingSmoker: this.draggingSmoker,
		}, dt, now);

		this.smoke.update(dt, this.draggingSmoker, this.smokerGroup, now);
		this.foragerPool.update(dt, now);

		this.plannedStack.updatePulse(now);
		this.ghostStack?.updatePulse(now);

		this.controls.update();
		this.renderer.render(this.scene, this.camera);
	};

	private createSmoker() {
		const bodyGeo = new CylinderGeometry(0.08, 0.09, 0.18, 16);
		const bodyMat = new MeshStandardMaterial({ color: 0x5a5a5a, roughness: 0.5, metalness: 0.7 });
		const body = new Mesh(bodyGeo, bodyMat);
		body.position.y = 0.09;
		this.smokerGroup.add(body);
		this.smokerMeshes.push(body);

		const spoutGeo = new CylinderGeometry(0.02, 0.05, 0.12, 12);
		const spoutMat = new MeshStandardMaterial({ color: 0x4a4a4a, roughness: 0.4, metalness: 0.8 });
		const spout = new Mesh(spoutGeo, spoutMat);
		spout.position.set(0, 0.22, 0.05);
		spout.rotation.x = -0.45;
		this.smokerGroup.add(spout);
		this.smokerMeshes.push(spout);

		const bellowsGeo = new BoxGeometry(0.06, 0.1, 0.07);
		const bellowsMat = new MeshStandardMaterial({ color: 0x8b6914, roughness: 0.85 });
		const bellows = new Mesh(bellowsGeo, bellowsMat);
		bellows.position.set(0.09, 0.1, 0);
		this.smokerGroup.add(bellows);
		this.smokerMeshes.push(bellows);

		const handleGeo = new BoxGeometry(0.015, 0.08, 0.01);
		const handleMat = new MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.3, metalness: 0.9 });
		const handle = new Mesh(handleGeo, handleMat);
		handle.position.set(0, 0.24, -0.04);
		this.smokerGroup.add(handle);
		this.smokerMeshes.push(handle);

		const lidGeo = new CylinderGeometry(0.085, 0.085, 0.02, 16);
		const lidMat = new MeshStandardMaterial({ color: 0x5a5a5a, roughness: 0.5, metalness: 0.7 });
		const lid = new Mesh(lidGeo, lidMat);
		lid.position.y = 0.18;
		this.smokerGroup.add(lid);
		this.smokerMeshes.push(lid);

		const home = clampSmokerDrag(0.7, 0.15, 0.65, this.plannedStack.getHeight());
		this.smokerHomePos.copy(home);
		this.smokerGroup.position.copy(home);

		const hitGeo = new SphereGeometry(0.14, 8, 6);
		const hitMat = new MeshBasicMaterial({ visible: false });
		const hitTarget = new Mesh(hitGeo, hitMat);
		hitTarget.position.y = 0.12;
		this.smokerGroup.add(hitTarget);
		this.smokerMeshes.push(hitTarget);
	}

	dispose() {
		this.disposed = true;
		this.forceClearFocus();
		cancelAnimationFrame(this.animId);
		this.renderer.domElement.removeEventListener("pointerdown", this.onPointerDown);
		this.renderer.domElement.removeEventListener("pointermove", this.onPointerMove);
		this.renderer.domElement.removeEventListener("pointerup", this.onSmokerRelease);
		document.removeEventListener("visibilitychange", this.onVisibility);
		window.removeEventListener("resize", this.onResize);
		this.controls.dispose();
		this.plannedStack.dispose();
		this.ghostStack?.dispose();
		for (const bee of this.bees) {
			disposeGroup(bee.group);
		}
		this.bees.length = 0;
		this.eruptionPool.dispose();
		this.foragerPool.dispose();
		this.beeKit.dispose();
		this.smoke.dispose();
		for (const m of this.smokerMeshes) {
			m.geometry.dispose();
			(m.material as MeshStandardMaterial).dispose();
		}
		this.smokerMeshes.length = 0;
		this.renderer.dispose();
		this.renderer.domElement.remove();
	}
}
