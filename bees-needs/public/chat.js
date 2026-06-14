import { createChipPicker, createSegmented } from "./ui-controls.js";

const AUTHOR_KEY = "bees-needs-chat-author";
const POLL_MS = 15000;

/** @type {ReturnType<typeof setInterval> | null} */
let pollTimer = null;

/** @type {{ scope: "global" | "site"; siteId: string; sitePicker: ReturnType<typeof createChipPicker> | null; sites: { id: string; name: string }[]; root: HTMLElement | null } | null} */
let panelState = null;

function getAuthorName() {
	return localStorage.getItem(AUTHOR_KEY)?.trim() ?? "";
}

function saveAuthorName(name) {
	localStorage.setItem(AUTHOR_KEY, name.trim());
}

function formatWhen(iso) {
	const date = new Date(iso);
	if (Number.isNaN(date.getTime())) return iso;
	return date.toLocaleString(undefined, {
		month: "short",
		day: "numeric",
		hour: "numeric",
		minute: "2-digit",
	});
}

function escapeHtml(text) {
	return text
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;");
}

function chatUrl(scope, siteId) {
	if (scope === "site" && siteId) {
		return `/api/chat?siteId=${encodeURIComponent(siteId)}`;
	}
	return "/api/chat";
}

function renderMessages(listEl, messages, { showSiteTag }) {
	if (!messages.length) {
		listEl.innerHTML = `<li class="chat-empty">No messages yet — say hello.</li>`;
		return;
	}

	listEl.innerHTML = messages
		.map((msg) => {
			const siteTag =
				showSiteTag && msg.siteName
					? `<span class="chat-site-tag">${escapeHtml(msg.siteName)}</span>`
					: "";
			return `
			<li class="chat-message">
				<div class="chat-message-meta">
					<strong>${escapeHtml(msg.authorName)}</strong>
					${siteTag}
					<time datetime="${msg.createdAt}">${formatWhen(msg.createdAt)}</time>
				</div>
				<p class="chat-message-body">${escapeHtml(msg.body)}</p>
			</li>`;
		})
		.join("");

	listEl.scrollTop = listEl.scrollHeight;
}

async function loadMessages(root, fetchJson) {
	if (!panelState?.root) return;

	const listEl = root.querySelector("#chat-messages");
	const statusEl = root.querySelector("#chat-status");
	if (!listEl || !statusEl) return;

	statusEl.textContent = "Loading…";

	try {
		const messages = await fetchJson(chatUrl(panelState.scope, panelState.siteId));
		renderMessages(listEl, messages, { showSiteTag: panelState.scope === "global" });
		statusEl.textContent = "";
	} catch (err) {
		statusEl.textContent = err instanceof Error ? err.message : "Could not load messages";
	}
}

function updateScopeUi(root) {
	const siteField = root.querySelector("#chat-site-field");
	const titleEl = root.querySelector("#chat-title");
	if (!siteField || !titleEl || !panelState) return;

	const isSite = panelState.scope === "site";
	siteField.hidden = !isSite;

	if (isSite) {
		const siteId = panelState.sitePicker?.getValue() ?? panelState.siteId;
		const label = panelState.sites.find((s) => s.id === siteId)?.name ?? siteId ?? "site";
		titleEl.textContent = `Site chat — ${label}`;
		panelState.siteId = siteId;
	} else {
		titleEl.textContent = "Team chat";
	}
}

function startPoll(root, fetchJson) {
	stopChatPoll();
	pollTimer = setInterval(() => {
		void loadMessages(root, fetchJson);
	}, POLL_MS);
}

export function stopChatPoll() {
	if (pollTimer) {
		clearInterval(pollTimer);
		pollTimer = null;
	}
}

export function openChatForSite(siteId) {
	if (panelState) {
		panelState.scope = "site";
		panelState.siteId = siteId;
		panelState.sitePicker?.setValue(siteId);
		if (panelState.root) {
			updateScopeUi(panelState.root);
		}
	}
}

export function renderChatPanel(root, { sites, fetchJson, initialSiteId = null }) {
	stopChatPoll();
	root.innerHTML = `
		<div class="card chat-card">
			<div class="chat-header">
				<h2 id="chat-title">Team chat</h2>
				<p id="chat-status" class="hint chat-status" aria-live="polite"></p>
			</div>
			<div class="field">
				<span>Channel</span>
				<div id="chat-scope"></div>
			</div>
			<div class="field" id="chat-site-field" hidden>
				<span>Site</span>
				<div id="chat-site"></div>
			</div>
			<ul id="chat-messages" class="chat-messages" aria-live="polite"></ul>
			<div class="chat-compose">
				<label class="field chat-author-field">
					<span>Your name</span>
					<input type="text" id="chat-author" maxlength="80" placeholder="e.g. Alex" autocomplete="nickname">
				</label>
				<label class="field chat-body-field">
					<span>Message</span>
					<textarea id="chat-body" rows="3" maxlength="4000" placeholder="Notes for the team…"></textarea>
				</label>
				<button type="button" id="chat-send" class="btn btn-primary">Send</button>
			</div>
		</div>`;

	const scopePicker = createSegmented(root.querySelector("#chat-scope"), {
		options: [
			{ value: "global", label: "Global", icon: "🌍" },
			{ value: "site", label: "Site", icon: "📍" },
		],
		value: initialSiteId ? "site" : "global",
		allowEmpty: false,
		onChange: (value) => {
			if (!panelState) return;
			panelState.scope = value === "site" ? "site" : "global";
			updateScopeUi(root);
			void loadMessages(root, fetchJson);
		},
	});

	const sitePicker = createChipPicker(root.querySelector("#chat-site"), {
		items: sites.map((s) => ({ value: s.id, label: s.name })),
		value: initialSiteId ?? sites[0]?.id ?? "",
		ariaLabel: "Choose site for chat",
		onChange: (value) => {
			if (!panelState) return;
			panelState.siteId = value;
			updateScopeUi(root);
			void loadMessages(root, fetchJson);
		},
	});

	panelState = {
		scope: initialSiteId ? "site" : "global",
		siteId: initialSiteId ?? sites[0]?.id ?? "",
		sitePicker,
		sites,
		root,
	};

	if (initialSiteId) {
		scopePicker.setValue("site");
		sitePicker.setValue(initialSiteId);
	}

	const authorInput = root.querySelector("#chat-author");
	const bodyInput = root.querySelector("#chat-body");
	const sendBtn = root.querySelector("#chat-send");

	if (authorInput instanceof HTMLInputElement) {
		authorInput.value = getAuthorName();
	}

	async function sendMessage() {
		if (!(authorInput instanceof HTMLInputElement) || !(bodyInput instanceof HTMLTextAreaElement)) return;

		const authorName = authorInput.value.trim();
		const body = bodyInput.value.trim();
		const statusEl = root.querySelector("#chat-status");

		if (!authorName) {
			if (statusEl) statusEl.textContent = "Enter your name to post.";
			authorInput.focus();
			return;
		}
		if (!body) {
			if (statusEl) statusEl.textContent = "Write a message first.";
			bodyInput.focus();
			return;
		}

		saveAuthorName(authorName);
		sendBtn.disabled = true;
		if (statusEl) statusEl.textContent = "Sending…";

		try {
			const siteId = panelState?.scope === "site" ? panelState.siteId : null;
			await fetchJson("/api/chat", {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ siteId, authorName, body }),
			});
			bodyInput.value = "";
			if (statusEl) statusEl.textContent = "";
			await loadMessages(root, fetchJson);
		} catch (err) {
			if (statusEl) statusEl.textContent = err instanceof Error ? err.message : "Send failed";
		} finally {
			sendBtn.disabled = false;
		}
	}

	sendBtn.addEventListener("click", () => void sendMessage());
	bodyInput.addEventListener("keydown", (e) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			void sendMessage();
		}
	});

	updateScopeUi(root);
	void loadMessages(root, fetchJson);
	startPoll(root, fetchJson);
}
