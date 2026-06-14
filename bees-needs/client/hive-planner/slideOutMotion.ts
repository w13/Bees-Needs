import { Matrix3, Mesh, PerspectiveCamera, Vector3 } from "three";
import { smoothstep } from "./sceneUtils";

export const SLIDE_PHASE_END = 0.6;
export const CLOSE_FLY_END = 0.45;
export const SLIDE_CLEARANCE = 0.35;
export const SLIDE_OPEN_SPEED = 4.7;
export const SLIDE_CLOSE_SPEED = 5.4;

export interface SlideMotionPlan {
	slideDist: number;
	flyDist: number;
	flyTargetYaw: number;
	flyDir: Vector3;
	flyOrigin: Vector3;
	lookPoint: Vector3;
}

export interface SlideMotionFrame {
	slideEase: number;
	flyEase: number;
	inspectBlend: number;
}

const _worldBase = new Vector3();
const _worldDir = new Vector3();
const _worldFocus = new Vector3();
const _parentNormal = new Matrix3();

function afterSlideWorldPosition(mesh: Mesh, slideDist: number, target: Vector3): Vector3 {
	mesh.updateMatrixWorld();
	mesh.getWorldPosition(_worldBase);
	_worldDir.set(0, 0, 1).transformDirection(mesh.matrixWorld);
	return target.copy(_worldBase).addScaledVector(_worldDir, slideDist);
}

function worldDirectionToLocal(mesh: Mesh, worldDir: Vector3, target: Vector3): void {
	const parent = mesh.parent;
	if (!parent) {
		target.copy(worldDir).normalize();
		return;
	}
	_parentNormal.setFromMatrix4(parent.matrixWorld).invert();
	target.copy(worldDir).applyMatrix3(_parentNormal).normalize();
}

function computeInspectDistance(
	camera: PerspectiveCamera,
	width: number,
	height: number,
	fovDeg: number,
	fill: number,
): number {
	const halfV = ((fovDeg * Math.PI) / 180) / 2;
	const halfH = Math.atan(Math.tan(halfV) * camera.aspect);
	const distForHeight = (height * 0.54) / (Math.tan(halfV) * fill);
	const distForWidth = (width * 0.54) / (Math.tan(halfH) * fill);
	return Math.max(distForHeight, distForWidth);
}

export { computeInspectDistance };

/** Shared drawer-then-fly plan for every inspectable hive box. */
export function planSlideOutMotion(
	mesh: Mesh,
	camera: PerspectiveCamera,
	boxW: number,
	boxH: number,
	targets: {
		flyDir: Vector3;
		flyOrigin: Vector3;
		lookPoint: Vector3;
	},
): SlideMotionPlan {
	const depth = (mesh.userData.boxDepth as number) ?? 0.9;
	const slideDist = depth + SLIDE_CLEARANCE;
	const afterSlideWorld = afterSlideWorldPosition(mesh, slideDist, _worldFocus);
	const toCamera = _worldDir.copy(camera.position).sub(afterSlideWorld);
	const distToCam = toCamera.length();
	if (distToCam < 1e-6) toCamera.set(0, 0.15, 1);
	toCamera.normalize();
	worldDirectionToLocal(mesh, toCamera, targets.flyDir);

	const nearPlane = 0.1;
	const viewMargin = 0.35;
	const maxFly = Math.max(0, distToCam - nearPlane - viewMargin);
	const fillDist = computeInspectDistance(camera, boxW, boxH, camera.fov, 0.52);
	const desiredFly = Math.max(0.12, distToCam - fillDist - boxW * 0.12);
	const flyDist = Math.min(desiredFly, maxFly);
	const flyTargetYaw = Math.atan2(
		camera.position.x - afterSlideWorld.x,
		camera.position.z - afterSlideWorld.z,
	);

	targets.flyOrigin.copy(afterSlideWorld);
	targets.lookPoint.copy(afterSlideWorld);

	return {
		slideDist,
		flyDist,
		flyTargetYaw,
		flyDir: targets.flyDir,
		flyOrigin: targets.flyOrigin,
		lookPoint: targets.lookPoint,
	};
}

export function computeSlideMotionFrame(master: number, closing: boolean): SlideMotionFrame {
	if (closing) {
		const closeEase = 1 - master;
		const flyBackT = Math.min(1, closeEase / CLOSE_FLY_END);
		const flyBackEase = smoothstep(flyBackT);
		const slideInT = closeEase <= CLOSE_FLY_END ? 0 : (closeEase - CLOSE_FLY_END) / (1 - CLOSE_FLY_END);
		const slideInEase = smoothstep(slideInT);

		return {
			slideEase: 1 - slideInEase,
			flyEase: 1 - flyBackEase,
			inspectBlend: 1 - flyBackEase,
		};
	}

	const slideT = SLIDE_PHASE_END > 0 ? Math.min(1, master / SLIDE_PHASE_END) : 1;
	const slideEase = smoothstep(slideT);
	const flyT = master <= SLIDE_PHASE_END ? 0 : (master - SLIDE_PHASE_END) / (1 - SLIDE_PHASE_END);
	const flyEase = smoothstep(smoothstep(flyT));
	return { slideEase, flyEase, inspectBlend: flyEase };
}

export function applySlideOutTransform(
	mesh: Mesh,
	basePos: Vector3,
	baseRot: Vector3,
	plan: SlideMotionPlan,
	frame: SlideMotionFrame,
): void {
	const fly = frame.flyEase * plan.flyDist;
	const slideOffset = frame.slideEase * plan.slideDist;

	mesh.position.set(
		basePos.x + fly * plan.flyDir.x,
		basePos.y + fly * plan.flyDir.y,
		basePos.z + slideOffset + fly * plan.flyDir.z,
	);
	mesh.rotation.set(
		baseRot.x,
		baseRot.y + (plan.flyTargetYaw - baseRot.y) * frame.flyEase,
		baseRot.z,
	);
}

export function getSlidePhaseEase(slide: number): number {
	const master = smoothstep(slide);
	const slideT = Math.min(1, master / SLIDE_PHASE_END);
	return smoothstep(slideT);
}
