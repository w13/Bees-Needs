export interface GearItem {
	id: string;
	name: string;
	quantity: number;
	unit?: string;
	category: "hive" | "tools" | "safety" | "consumables" | "other";
}

export interface PlaybookVariable {
	key: string;
	label: string;
	defaultValue: number;
	min?: number;
	max?: number;
	/** Gear item id(s) whose quantity scales with this variable */
	multiplierFor?: string | string[];
	/** Divide variable value by this before multiplying (e.g. 9 frames per bucket) */
	scaleDivisor?: number;
}

export interface Playbook {
	id: string;
	name: string;
	description: string;
	baseGear: GearItem[];
	variables?: PlaybookVariable[];
}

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
	address: string;
	constraints: string[];
	hives: HiveConfig[];
	lat?: number | null;
	lon?: number | null;
}

export interface SiteTask {
	siteId: string;
	playbookId: string;
	variables?: Record<string, number>;
}

export interface TaskResult {
	playbookId: string;
	playbookName: string;
	siteId: string;
	siteName: string;
	gear: GearItem[];
}

export interface DailyManifest {
	date: string;
	truckLoadingList: GearItem[];
	perSite: TaskResult[];
	shortages?: InventoryShortage[];
}

export interface InventoryShortage {
	gearId: string;
	name: string;
	needed: number;
	onHand: number;
}

export interface StoredManifest extends DailyManifest {
	id: string;
	generatedAt: string;
}

export interface ManifestSummary {
	id: string;
	planDate: string;
	generatedAt: string;
	taskCount: number;
	siteNames: string[];
}

export interface ApiError {
	error: string;
}

export interface AnalyticsKpis {
	totalPlannedVisits: number;
	totalManifests: number;
	activeSites: number;
	registeredSites: number;
	planningDays: number;
	avgVisitsPerDay: number;
}

export interface NamedMetric {
	id: string;
	name: string;
	count: number;
	percentage: number;
}

export interface DailyActivity {
	date: string;
	visits: number;
}

export interface DayOfWeekActivity {
	day: string;
	dayIndex: number;
	visits: number;
	percentage: number;
}

export interface SiteUtilization {
	siteId: string;
	siteName: string;
	visits: number;
	hiveCount: number;
	visitsPerHive: number;
}

export interface GearUsage {
	id: string;
	name: string;
	category: string;
	totalQuantity: number;
}

export interface HarvestBySite {
	siteId: string;
	siteName: string;
	totalLbs: number;
	frameCount: number;
}

export interface Analytics {
	kpis: AnalyticsKpis;
	siteVisits: NamedMetric[];
	siteUtilization: SiteUtilization[];
	playbookUsage: NamedMetric[];
	dailyActivity: DailyActivity[];
	dayOfWeek: DayOfWeekActivity[];
	topGear: GearUsage[];
	overdueTreatments: number;
	harvestTotalLbs: number;
	harvestBySite: HarvestBySite[];
}

export interface Inspection {
	id: string;
	siteId: string;
	hiveIndex: number;
	inspectedAt: string;
	queenSeen: boolean;
	broodPattern: string | null;
	temperament: string | null;
	observations: InspectionObservations;
	notes: string | null;
	planDate: string | null;
	createdAt: string;
}

export type InspectionObservations = Record<
	string,
	boolean | string | number | null | undefined
>;

export interface Treatment {
	id: string;
	siteId: string;
	hiveIndex: number;
	product: string;
	appliedAt: string;
	nextDueAt: string | null;
	notes: string | null;
}

export interface TreatmentDue extends Treatment {
	siteName: string;
}

export interface Harvest {
	id: string;
	siteId: string;
	hiveIndex: number | null;
	harvestedAt: string;
	frameCount: number;
	weightLbs: number | null;
	notes: string | null;
	manifestId: string | null;
}

export interface InventoryItem {
	gearId: string;
	quantity: number;
	parLevel: number;
	updatedAt: string;
}

export interface Attachment {
	id: string;
	parentType: "inspection" | "harvest";
	parentId: string;
	contentType: string;
	createdAt: string;
}

export interface WeatherResponse {
	siteId: string;
	summary: string;
	warning: "ok" | "caution" | "bad";
	tempMax: number;
	tempMin: number;
	windMax: number;
	precipProb: number;
}

export interface SeasonalPromptResponse {
	playbookId: string;
	playbookName: string;
	reason: string;
}

export interface ChatMessage {
	id: string;
	siteId: string | null;
	siteName?: string | null;
	authorName: string;
	body: string;
	createdAt: string;
}
