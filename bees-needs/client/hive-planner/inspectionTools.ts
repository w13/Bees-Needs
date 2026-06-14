import { BoxGeometry, CylinderGeometry, Group, Mesh, MeshStandardMaterial } from "three";

export interface InspectionTools {
	group: Group;
	hiveTool: Group;
	frameHook: Group;
	notepad: Group;
}

export function buildInspectionTools(): InspectionTools {
	const group = new Group();
	group.name = "inspectionTools";

	const metal = new MeshStandardMaterial({ color: 0x8a9098, roughness: 0.45, metalness: 0.55 });
	const wood = new MeshStandardMaterial({ color: 0x6a5020, roughness: 0.88 });
	const paper = new MeshStandardMaterial({ color: 0xf5f0e4, roughness: 0.92 });
	const ink = new MeshStandardMaterial({ color: 0x2a4060, roughness: 0.8 });

	const hiveTool = new Group();
	hiveTool.name = "hiveTool";
	const bar = new Mesh(new BoxGeometry(0.32, 0.012, 0.045), metal);
	bar.position.set(0, 0, 0);
	hiveTool.add(bar);
	const bend = new Mesh(new BoxGeometry(0.04, 0.012, 0.08), metal);
	bend.position.set(-0.15, 0, 0.04);
	bend.rotation.x = -0.55;
	hiveTool.add(bend);
	const grip = new Mesh(new CylinderGeometry(0.014, 0.014, 0.1, 8), wood);
	grip.rotation.z = Math.PI / 2;
	grip.position.set(0.17, 0, 0);
	hiveTool.add(grip);
	group.add(hiveTool);

	const frameHook = new Group();
	frameHook.name = "frameHook";
	const hookShaft = new Mesh(new BoxGeometry(0.22, 0.008, 0.025), metal);
	frameHook.add(hookShaft);
	const hookTip = new Mesh(new BoxGeometry(0.035, 0.008, 0.05), metal);
	hookTip.position.set(-0.1, 0.015, 0);
	hookTip.rotation.z = 0.65;
	frameHook.add(hookTip);
	group.add(frameHook);

	const notepad = new Group();
	notepad.name = "notepad";
	const pad = new Mesh(new BoxGeometry(0.11, 0.14, 0.008), paper);
	notepad.add(pad);
	const clip = new Mesh(new BoxGeometry(0.05, 0.018, 0.012), metal);
	clip.position.set(0, 0.065, 0.004);
	notepad.add(clip);
	for (let i = 0; i < 4; i++) {
		const line = new Mesh(new BoxGeometry(0.07, 0.003, 0.001), ink);
		line.position.set(0, 0.04 - i * 0.028, 0.005);
		notepad.add(line);
	}
	const check = new Mesh(new BoxGeometry(0.012, 0.012, 0.001), new MeshStandardMaterial({ color: 0x2d8a4e }));
	check.position.set(-0.028, 0.01, 0.005);
	notepad.add(check);
	group.add(notepad);

	group.visible = false;
	return { group, hiveTool, frameHook, notepad };
}

export function disposeInspectionTools(tools: InspectionTools) {
	tools.group.traverse((child) => {
		if (child instanceof Mesh) {
			child.geometry.dispose();
			const mat = child.material;
			if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
			else mat.dispose();
		}
	});
}
