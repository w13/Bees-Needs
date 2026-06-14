import {
	BoxGeometry,
	CylinderGeometry,
	Group,
	Mesh,
	MeshStandardMaterial,
	SphereGeometry,
} from "three";

export class BeeGeometryKit {
	private headGeo: SphereGeometry;
	private thoraxGeo: SphereGeometry;
	private abdomenGeo: SphereGeometry;
	private wingGeo: SphereGeometry;
	private legGeo: CylinderGeometry;

	private headMat: MeshStandardMaterial;
	private thoraxMat: MeshStandardMaterial;
	private abdomenMat: MeshStandardMaterial;
	private stripeMat: MeshStandardMaterial;
	private legMat: MeshStandardMaterial;
	private eyeMat: MeshStandardMaterial;
	private wingMat: MeshStandardMaterial;

	constructor() {
		this.headGeo = new SphereGeometry(0.0045, 6, 4);
		this.thoraxGeo = new SphereGeometry(0.006, 8, 5);
		this.thoraxGeo.scale(1, 1, 0.75);
		this.abdomenGeo = new SphereGeometry(0.0075, 8, 6);
		this.abdomenGeo.scale(1.3, 0.85, 0.7);
		this.wingGeo = new SphereGeometry(0.008, 8, 4);
		this.wingGeo.scale(1.2, 0.08, 0.7);
		this.legGeo = new CylinderGeometry(0.0012, 0.0012, 0.012, 4);

		this.headMat = new MeshStandardMaterial({ color: 0x1a0a00, roughness: 0.6 });
		this.thoraxMat = new MeshStandardMaterial({ color: 0x3d1f00, roughness: 0.7, metalness: 0.05 });
		this.abdomenMat = new MeshStandardMaterial({ color: 0x2a1500, roughness: 0.55 });
		this.stripeMat = new MeshStandardMaterial({ color: 0xe8b830, roughness: 0.4 });
		this.legMat = new MeshStandardMaterial({ color: 0x1a0800, roughness: 0.7 });
		this.eyeMat = new MeshStandardMaterial({ color: 0x000000, roughness: 0.2 });
		this.wingMat = new MeshStandardMaterial({
			color: 0xe8eeff,
			roughness: 0.1,
			metalness: 0.05,
			transparent: true,
			opacity: 0.28,
			depthWrite: false,
		});
	}

	createBee(
		size: number,
		options?: { visible?: boolean; cloneWingMaterial?: boolean },
	): { group: Group; wingL: Mesh; wingR: Mesh } {
		const group = new Group();
		if (options?.visible === false) group.visible = false;

		const abdomen = new Mesh(this.abdomenGeo, this.abdomenMat);
		abdomen.position.set(0, 0, -0.012);
		group.add(abdomen);

		for (let s = 0; s < 2; s++) {
			const stripeGeo = new BoxGeometry(0.009, 0.007, 0.003);
			const stripe = new Mesh(stripeGeo, this.stripeMat);
			stripe.position.set(0, 0, -0.012 - 0.005 + s * 0.007);
			group.add(stripe);
		}

		const thorax = new Mesh(this.thoraxGeo, this.thoraxMat);
		thorax.position.set(0, 0.001, -0.003);
		group.add(thorax);

		const head = new Mesh(this.headGeo, this.headMat);
		head.position.set(0, 0, 0.006);
		group.add(head);

		const eyeGeo = new SphereGeometry(0.002, 4, 4);
		const eyeL = new Mesh(eyeGeo, this.eyeMat);
		eyeL.position.set(0.0035, 0.0015, 0.0065);
		group.add(eyeL);
		const eyeR = new Mesh(eyeGeo, this.eyeMat);
		eyeR.position.set(-0.0035, 0.0015, 0.0065);
		group.add(eyeR);

		const legOffsets: [number, number][] = [
			[0.004, -0.004],
			[-0.004, -0.004],
			[0.005, -0.001],
			[-0.005, -0.001],
			[0.004, 0.002],
			[-0.004, 0.002],
		];
		for (const [lx, lz] of legOffsets) {
			const leg = new Mesh(this.legGeo, this.legMat);
			leg.position.set(lx, -0.01, lz - 0.003);
			leg.rotation.x = 0.4;
			group.add(leg);
		}

		const wingMaterial = options?.cloneWingMaterial ? this.wingMat.clone() : this.wingMat;
		if (options?.cloneWingMaterial) {
			wingMaterial.userData.baseOpacity = 0.28;
		}

		const wingL = new Mesh(this.wingGeo, wingMaterial);
		wingL.position.set(-0.007, 0.004, -0.002);
		wingL.rotation.set(0, 0.3, 0.25);
		if (options?.cloneWingMaterial) wingL.userData.baseOpacity = 0.28;
		group.add(wingL);

		const wingRMaterial = options?.cloneWingMaterial ? this.wingMat.clone() : wingMaterial;
		if (options?.cloneWingMaterial) {
			wingRMaterial.userData.baseOpacity = 0.28;
		}
		const wingR = new Mesh(this.wingGeo, wingRMaterial);
		wingR.position.set(0.007, 0.004, -0.002);
		wingR.rotation.set(0, -0.3, -0.25);
		if (options?.cloneWingMaterial) wingR.userData.baseOpacity = 0.28;
		group.add(wingR);

		group.scale.setScalar(size);
		return { group, wingL, wingR };
	}

	dispose() {
		this.headGeo.dispose();
		this.thoraxGeo.dispose();
		this.abdomenGeo.dispose();
		this.wingGeo.dispose();
		this.legGeo.dispose();
		this.headMat.dispose();
		this.thoraxMat.dispose();
		this.abdomenMat.dispose();
		this.stripeMat.dispose();
		this.legMat.dispose();
		this.eyeMat.dispose();
		this.wingMat.dispose();
	}
}
