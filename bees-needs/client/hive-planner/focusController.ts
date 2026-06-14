import {
	Group,
	Mesh,
	MeshStandardMaterial,
	PerspectiveCamera,
	PointLight,
	Vector3,
} from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { SuperHealthProfile } from "./superHealth";
import {
	applySlideOutTransform,
	computeInspectDistance,
	computeSlideMotionFrame,
	getSlidePhaseEase,
	planSlideOutMotion,
	SLIDE_CLOSE_SPEED,
	SLIDE_OPEN_SPEED,
	SLIDE_PHASE_END,
	type SlideMotionPlan,
} from "./slideOutMotion";
import { smoothstep } from "./sceneUtils";

export interface FocusUpdateDeps {
	draggingSmoker: boolean;
	controlsWereEnabled: boolean;
	focusLight: PointLight | null;
	focusFillLight: PointLight | null;
	focusShellRestore: { opacity: number; transparent: boolean } | null;
	onFinishClose: () => void;
}

export class FocusController {
	readonly slidePhaseEnd = SLIDE_PHASE_END;

	focusMesh: Mesh | null = null;
	focusSlide = 0;
	focusSlideTarget = 0;
	focusIsSuper = false;
	focusInterior: Group | null = null;
	focusHealth: SuperHealthProfile | null = null;
	cameraUserAdjusted = false;

	private readonly focusBasePos = new Vector3();
	private readonly focusBaseRot = new Vector3();
	private readonly focusLookPoint = new Vector3();
	private slidePlan: SlideMotionPlan | null = null;
	private readonly focusCameraHome = new Vector3();
	private readonly focusControlsHome = new Vector3();
	private controlsMinDistDefault = 3;
	private controlsMaxDistDefault = 8;
	private readonly _worldFocus = new Vector3();
	private readonly focusFlyOrigin = new Vector3();
	private readonly focusFlyDir = new Vector3();
	private readonly focusViewDir = new Vector3();
	private focusHomeDist = 5;
	private focusInspectDist = 0.72;
	private controlsWereEnabled = true;

	constructor(
		private readonly camera: PerspectiveCamera,
		private readonly controls: OrbitControls,
	) {
		this.controlsMinDistDefault = controls.minDistance;
		this.controlsMaxDistDefault = controls.maxDistance;
	}

	get closing(): boolean {
		return this.focusSlideTarget === 0;
	}

	get focusLookPointRef(): Vector3 {
		return this.focusLookPoint;
	}

	get focusFlyOriginRef(): Vector3 {
		return this.focusFlyOrigin;
	}

	getSmoothMaster(): number {
		return smoothstep(this.focusSlide);
	}

	getSlidePhaseEase(): number {
		return getSlidePhaseEase(this.focusSlide);
	}

	getWorldFocusPosition(target = this._worldFocus): Vector3 {
		this.focusMesh?.getWorldPosition(target);
		return target;
	}

	open(
		mesh: Mesh,
		camera: PerspectiveCamera,
		controls: OrbitControls,
		_isDraggingSmoker: boolean,
	): void {
		this.focusMesh = mesh;
		this.focusIsSuper = (mesh.userData.label as string) === "Honey super";
		this.focusBasePos.copy(mesh.position);
		this.focusBaseRot.set(mesh.rotation.x, mesh.rotation.y, mesh.rotation.z);
		this.focusSlide = 0;
		this.focusSlideTarget = 1;
		this.focusControlsHome.copy(controls.target);
		this.focusCameraHome.copy(camera.position);
		this.controlsWereEnabled = controls.enabled;
		this.configureSlideMotion(mesh, camera);
	}

	private configureSlideMotion(mesh: Mesh, camera: PerspectiveCamera = this.camera): void {
		const boxW = (mesh.userData.boxWidth as number) ?? 0.9;
		const boxH = (mesh.userData.boxHeight as number) ?? 0.28;
		this.captureViewForInspect(mesh, boxW, boxH);
		this.slidePlan = planSlideOutMotion(mesh, camera, boxW, boxH, {
			flyDir: this.focusFlyDir,
			flyOrigin: this.focusFlyOrigin,
			lookPoint: this.focusLookPoint,
		});
	}

	private captureViewForInspect(mesh: Mesh, boxW: number, boxH: number): void {
		this.focusViewDir.copy(this.focusCameraHome).sub(this.focusControlsHome);
		if (this.focusViewDir.lengthSq() < 1e-6) {
			this.focusViewDir.set(0.35, 0.28, 0.88);
		}
		this.focusHomeDist = this.focusViewDir.length();
		this.focusViewDir.normalize();
		this.focusInspectDist = computeInspectDistance(this.camera, boxW, boxH, this.camera.fov, 0.48);
	}

	requestClose(): void {
		this.focusSlideTarget = 0;
	}

	shouldFinishClose(): boolean {
		return this.closing && this.focusSlide < 0.02;
	}

	restoreCamera(controlsWereEnabled = this.controlsWereEnabled): void {
		this.controls.target.copy(this.focusControlsHome);
		this.camera.position.copy(this.focusCameraHome);
		this.camera.fov = 40;
		this.camera.updateProjectionMatrix();
		this.controls.minDistance = this.controlsMinDistDefault;
		this.controls.maxDistance = this.controlsMaxDistDefault;
		this.controls.enabled = controlsWereEnabled;
		this.controls.update();
	}

	restoreShell(focusShellRestore: { opacity: number; transparent: boolean } | null): void {
		if (!this.focusMesh || !focusShellRestore) return;
		const shell = this.focusMesh.material as MeshStandardMaterial;
		shell.opacity = focusShellRestore.opacity;
		shell.transparent = focusShellRestore.transparent;
		shell.depthWrite = true;
		this.focusMesh.position.copy(this.focusBasePos);
		this.focusMesh.renderOrder = 0;
	}

	restoreMeshTransform(): void {
		if (!this.focusMesh) return;
		this.focusMesh.rotation.set(this.focusBaseRot.x, this.focusBaseRot.y, this.focusBaseRot.z);
	}

	clearFocusState(): void {
		this.focusMesh = null;
		this.focusSlide = 0;
		this.focusIsSuper = false;
		this.focusInterior = null;
		this.focusHealth = null;
		this.slidePlan = null;
	}

	update(dt: number, deps: FocusUpdateDeps): void {
		if (!this.focusMesh && this.focusSlide < 0.001) return;

		const closing = this.closing;
		const slideSpeed = closing ? SLIDE_CLOSE_SPEED : SLIDE_OPEN_SPEED;
		this.focusSlide += (this.focusSlideTarget - this.focusSlide) * Math.min(1, dt * slideSpeed);
		if (Math.abs(this.focusSlideTarget - this.focusSlide) < 0.001) {
			this.focusSlide = this.focusSlideTarget;
		}

		if (this.focusMesh && this.slidePlan) {
			const master = smoothstep(this.focusSlide);
			const frame = computeSlideMotionFrame(master, closing);

			applySlideOutTransform(this.focusMesh, this.focusBasePos, this.focusBaseRot, this.slidePlan, frame);

			this.focusMesh.getWorldPosition(this._worldFocus);
			this.focusLookPoint.copy(this._worldFocus);

			this.updateFocusCamera(frame);

			this.controls.enabled = deps.controlsWereEnabled && !deps.draggingSmoker;
			this.controls.update();

			this.updateFocusShell(frame.inspectBlend, deps.focusShellRestore);
			this.updateFocusInteriorVisibility(frame.inspectBlend, frame.slideEase);

			if (deps.focusLight) {
				deps.focusLight.intensity = (this.focusIsSuper ? 3.2 : 2.2) * (0.25 + frame.inspectBlend * 0.75);
			}
			if (deps.focusFillLight) {
				deps.focusFillLight.intensity =
					(this.focusIsSuper ? 1.6 : 0.9) * (0.25 + frame.inspectBlend * 0.75);
			}
		}

		if (this.shouldFinishClose()) {
			deps.onFinishClose();
		}
	}

	fitCamera(hiveHeight: number, preserveUserOrbit = false): void {
		// Frame the hive from the front-right: entrance is on +Z, smoker sits front-right.
		const targetY = hiveHeight * 0.44;
		const height = Math.max(hiveHeight, 0.55);

		if (preserveUserOrbit && this.cameraUserAdjusted) {
			const deltaY = targetY - this.controls.target.y;
			this.controls.target.y += deltaY;
			this.camera.position.y += deltaY;
			this.controls.update();
			return;
		}

		const dist = Math.max(3.6, height * 2.05 + 2.3);
		const azimuth = 0.42;
		const polar = 1.06;
		const sinP = Math.sin(polar);
		const cosP = Math.cos(polar);

		this.controls.target.set(0, targetY, 0);
		this.camera.position.set(
			dist * sinP * Math.sin(azimuth),
			targetY + dist * cosP,
			dist * sinP * Math.cos(azimuth),
		);
		this.camera.lookAt(this.controls.target);
		this.controls.update();
		this.cameraUserAdjusted = false;
	}

	private updateFocusShell(
		inspectBlend: number,
		focusShellRestore: { opacity: number; transparent: boolean } | null,
	): void {
		if (!this.focusMesh || !focusShellRestore) return;
		const shell = this.focusMesh.material as MeshStandardMaterial;
		const fadedOpacity = 0.55;
		shell.opacity =
			focusShellRestore.opacity + (fadedOpacity - focusShellRestore.opacity) * inspectBlend;
		shell.transparent = shell.opacity < 0.995 || focusShellRestore.transparent;
		shell.depthWrite = shell.opacity > 0.88;
	}

	private updateFocusCamera(frame: { slideEase: number; inspectBlend: number }): void {
		if (!this.focusMesh) return;

		const boxW = (this.focusMesh.userData.boxWidth as number) ?? 0.9;
		const boxH = (this.focusMesh.userData.boxHeight as number) ?? 0.28;
		const boxD = (this.focusMesh.userData.boxDepth as number) ?? 0.9;
		const cameraBlend = Math.min(1, frame.slideEase * 0.25 + frame.inspectBlend);
		if (cameraBlend <= 0.002) return;

		// Pivot on the open face; bias look target so the box sits centered (not left-heavy).
		const lookTarget = new Vector3(
			this._worldFocus.x - boxW * 0.14,
			this._worldFocus.y - boxH * 0.06,
			this._worldFocus.z + boxD * 0.06,
		);
		this.controls.target.lerpVectors(this.focusControlsHome, lookTarget, cameraBlend);

		const desiredDist = this.focusHomeDist + (this.focusInspectDist - this.focusHomeDist) * cameraBlend;
		this.camera.position.copy(this.controls.target).addScaledVector(this.focusViewDir, desiredDist);
	}

	private updateFocusInteriorVisibility(inspectBlend: number, slideEase: number): void {
		if (!this.focusInterior) return;
		this.focusInterior.visible = inspectBlend > 0.08 && slideEase > 0.06;
	}
}
