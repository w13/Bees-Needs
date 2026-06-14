const DB_NAME = "bees-needs-sync";
const STORE_NAME = "queue";

function openDb() {
	return new Promise((resolve, reject) => {
		const req = indexedDB.open(DB_NAME, 1);
		req.onupgradeneeded = () => req.result.createObjectStore(STORE_NAME, { keyPath: "id", autoIncrement: true });
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

async function registerBackgroundSync() {
	if (!("serviceWorker" in navigator)) return;
	try {
		const reg = await navigator.serviceWorker.ready;
		if ("sync" in reg) await reg.sync.register("bees-needs-queue");
	} catch {
		/* Background Sync unavailable in this browser */
	}
}

export async function enqueueRequest(method, path, body) {
	const db = await openDb();
	await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, "readwrite");
		tx.objectStore(STORE_NAME).add({
			method,
			path,
			body: body ?? null,
			createdAt: Date.now(),
		});
		tx.oncomplete = () => resolve(undefined);
		tx.onerror = () => reject(tx.error);
	});
	await registerBackgroundSync();
}

export async function drainQueue(fetchFn) {
	const db = await openDb();
	const items = await new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, "readonly");
		const req = tx.objectStore(STORE_NAME).getAll();
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});

	const errors = [];
	for (const item of items) {
		try {
			await fetchFn(item.path, {
				method: item.method,
				headers: item.body ? { "Content-Type": "application/json" } : undefined,
				body: item.body ? JSON.stringify(item.body) : undefined,
			});
			await new Promise((resolve, reject) => {
				const tx = db.transaction(STORE_NAME, "readwrite");
				tx.objectStore(STORE_NAME).delete(item.id);
				tx.oncomplete = () => resolve(undefined);
				tx.onerror = () => reject(tx.error);
			});
		} catch (err) {
			errors.push(err);
			break;
		}
	}
	return errors;
}

export async function queueSize() {
	const db = await openDb();
	return new Promise((resolve, reject) => {
		const tx = db.transaction(STORE_NAME, "readonly");
		const req = tx.objectStore(STORE_NAME).count();
		req.onsuccess = () => resolve(req.result);
		req.onerror = () => reject(req.error);
	});
}

export function installSyncHandlers(onDrain) {
	window.addEventListener("online", () => void onDrain());
	if ("serviceWorker" in navigator) {
		navigator.serviceWorker.addEventListener("message", (event) => {
			if (event.data?.type === "sync-queue") void onDrain();
		});
	}
}
