const CACHE = "bees-needs-v6";
const PRECACHE = [
	"/",
	"/index.html",
	"/styles.css",
	"/app.js",
	"/analytics.js",
	"/records.js",
	"/sync-queue.js",
	"/ui-controls.js",
	"/assets/hive-planner.js",
	"/icon.svg",
	"/manifest.webmanifest",
];

self.addEventListener("install", (event) => {
	event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)));
	self.skipWaiting();
});

self.addEventListener("activate", (event) => {
	event.waitUntil(
		caches.keys().then((keys) =>
			Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))),
		),
	);
	self.clients.claim();
});

self.addEventListener("sync", (event) => {
	if (event.tag === "bees-needs-queue") {
		event.waitUntil(
			self.clients.matchAll().then((clients) => {
				for (const client of clients) {
					client.postMessage({ type: "sync-queue" });
				}
			}),
		);
	}
});

self.addEventListener("fetch", (event) => {
	if (event.request.method !== "GET") return;

	event.respondWith(
		caches.match(event.request).then((cached) => {
			const network = fetch(event.request)
				.then((response) => {
					if (response.ok && event.request.url.startsWith(self.location.origin)) {
						const clone = response.clone();
						caches.open(CACHE).then((cache) => cache.put(event.request, clone));
					}
					return response;
				})
				.catch(() => cached);

			return cached ?? network;
		}),
	);
});
