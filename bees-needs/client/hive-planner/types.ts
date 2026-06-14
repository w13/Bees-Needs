export interface HiveConfig {
	deepBroodBoxes: number;
	honeySupers: number;
	framesPerBox: number;
	queenYear?: number | null;
	queenMark?: string | null;
	queenNotes?: string | null;
}

export interface Site {
	id: string;
	name: string;
	hives: HiveConfig[];
}

export interface SuggestedTask {
	playbookId: string;
	variables: Record<string, number>;
	label: string;
}

export interface GearItem {
	name: string;
	quantity: number;
	unit?: string;
	category: string;
}

export interface HivePlannerOptions {
	sites: Site[];
	initialSiteId?: string;
	initialHiveIndex?: number;
	hideContextPickers?: boolean;
	fetchJson: (path: string, options?: RequestInit) => Promise<unknown>;
	onAddToPlan: (task: { siteId: string; playbookId: string; variables: Record<string, number> }) => Promise<void>;
	onSitesUpdated: (sites: Site[]) => void;
}

export interface HivePlannerHandle {
	unmount: () => void;
	openHive: (siteId: string, hiveIndex: number) => void;
}
