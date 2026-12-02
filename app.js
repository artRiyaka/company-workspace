/* Folio — shared library and private desks for the four people at Arden Collective. */

const STORAGE_KEY = "folio.workspace.v1";

const PEOPLE = [
  { id: "elena", name: "Elena Voss", role: "Partner", initials: "EV", color: "#0f5c56" },
  { id: "marcus", name: "Marcus Hale", role: "Delivery", initials: "MH", color: "#8d4324" },
  { id: "amira", name: "Amira Soltani", role: "Research", initials: "AS", color: "#243e66" },
  { id: "owen", name: "Owen Park", role: "Operations", initials: "OP", color: "#3d5a28" },
];

const DOCS = [
  {
    id: "principles",
    title: "Engagement principles",
    kind: "corporate",
    project: "",
    year: 2023,
    historical: true,
    order: 60,
    summary: "How an engagement starts, decides, and leaves a trail.",
    tags: ["engagement", "listen", "recommendation", "closeout", "capacity"],
    paragraphs: [
      "Every engagement has three movements: listen, shape, and leave a trail.",
      "The first two weeks are for evidence. Interview the people who do the work, not only the people who sponsor it.",
      "Shape means one written recommendation: the decision, the tradeoffs, and what Arden will not do.",
      "Leave a trail means every project ends with a closeout in the shared library so the next engagement starts from evidence.",
      "A person holds at most two live client projects. Elena holds the client relationship. Marcus owns delivery rhythm. Amira owns evidence. Owen owns the operating file.",
    ],
  },
  {
    id: "pricing",
    title: "Pricing and scoping",
    kind: "corporate",
    project: "",
    year: 2024,
    historical: true,
    order: 70,
    summary: "Fixed-fee discovery, written boundaries, and what counts as a change.",
    tags: ["discovery", "fee", "scope", "change", "retainer", "rate"],
    paragraphs: [
      "Discovery is a fixed fee, agreed before kickoff. The standard discovery band is 18 to 24 working days. Discovery is not billed by the hour.",
      "Delivery after discovery is a fixed phase or a monthly retainer. A fixed phase needs a written boundary: what is in, what is next, and what triggers a change.",
      "A change is a new user group, a new system integration, or a new success metric. Small copy and layout adjustments inside an agreed screen are not a change.",
      "Name the concrete edge in every scope. Northwind names the clinics and excludes the billing system. Brightline names the sites and the staffed hours. Copper and Pine names the store count.",
      "Client documents show the fee and the boundary. They do not show a day rate.",
    ],
  },
  {
    id: "voice",
    title: "Writing voice",
    kind: "corporate",
    project: "",
    year: 2024,
    historical: true,
    order: 68,
    summary: "How Arden writes to clients: status, evidence, then the ask.",
    tags: ["writing", "client", "note", "tone", "voice"],
    paragraphs: [
      "Client writing is calm, specific, and short. Open with the decision or the status, then the evidence, then the ask.",
      "Use we for Arden and the client’s name for the client. Do not write the team when you mean a person.",
      "Numbers are figures. Dates include the month. If something is unknown, say unknown and who will find it.",
      "Internal notes may be warmer. Client-facing sentences should still be readable by a clinic manager, a dispatcher, or a store lead.",
    ],
  },
  {
    id: "security",
    title: "Security baseline",
    kind: "corporate",
    project: "",
    year: 2024,
    historical: true,
    order: 66,
    summary: "How client material is classified, stored, and kept out of private notes.",
    tags: ["restricted", "confidential", "classification", "access", "security"],
    paragraphs: [
      "Client material is classified before it is filed. The classes are Internal, Client-confidential, and Restricted.",
      "Restricted material is summarized before it is stored. Keep the lesson, not the raw record. That includes patient-level detail, freight customer contracts, and staff home contact.",
      "Each project folder has one owner. Access is granted by person and reviewed when someone leaves a project.",
      "Private working notes stay in that person’s conversations. They join the shared library only when someone files them.",
      "Client files are not moved through personal messaging apps.",
    ],
  },
  {
    id: "onboarding",
    title: "First month",
    kind: "corporate",
    project: "",
    year: 2025,
    historical: true,
    order: 90,
    summary: "The first month for a new colleague, from shadowing to filing.",
    tags: ["onboarding", "colleague", "month", "week"],
    paragraphs: [
      "In the first month a new colleague reads the engagement principles, the closeout for the project they join, and the security baseline, while shadowing the work and filing one library entry.",
      "Week two is a supervised interview. Week three is drafting a section of a client note. Week four is the library entry, reviewed against the security baseline.",
      "Ask how the weekly rhythm works before you promise a date to a client.",
    ],
  },
  {
    id: "northwind-close",
    title: "Northwind closeout",
    kind: "project",
    project: "Northwind Clinics",
    year: 2024,
    historical: true,
    order: 78,
    summary: "Intake redesign for three clinics, and the scope that must be reopened.",
    tags: ["northwind", "clinic", "intake", "billing", "scope"],
    paragraphs: [
      "Intake was redesigned for three clinics. The billing system stayed out of scope.",
      "What shipped: a shorter intake path for returning patients, a front-desk script, and a one-page Monday status for the clinic lead.",
      "Front-desk staff were compensating for a form that asked for insurance twice. Sponsors thought the delay was clinical. It was clerical.",
      "The recommendation that held: cut duplicate questions before adding any new clinical field.",
      "If Northwind expands beyond the three named clinics, reopen scope. A fourth clinic is a new scope. Do not assume the billing exclusion still fits.",
    ],
  },
  {
    id: "northwind-interviews",
    title: "Northwind interviews",
    kind: "project",
    project: "Northwind Clinics",
    year: 2024,
    historical: true,
    order: 80,
    summary: "What front desk, clinicians, and the sponsor actually disagreed about.",
    tags: ["northwind", "interview", "desk", "clinician", "sponsor"],
    paragraphs: [
      "We spoke with front-desk leads, two clinicians, and the operations sponsor.",
      "Front desk said the form is the bottleneck at opening. They keep a paper cheat sheet.",
      "Clinicians want allergy and medication prominence, and they distrust auto-filled history.",
      "The sponsor wants time-to-room to drop within one quarter, measured only at the three pilot clinics.",
      "The sponsor asked for a patient app. Staff asked for a better desk form. The evidence supported the desk form.",
      "Repeat this method: interview the person who opens the building, not only the person who owns the metric.",
    ],
  },
  {
    id: "brightline-retro",
    title: "Brightline retrospective",
    kind: "project",
    project: "Brightline Freight",
    year: 2025,
    historical: true,
    order: 98,
    summary: "Two-site dispatch console, the missing handoff, and the third-site rule.",
    tags: ["brightline", "site", "handoff", "console", "dispatch"],
    paragraphs: [
      "Phase 1 was a dispatch console for two sites, staffed from 05:00 to 22:00.",
      "What worked: one queue, color reserved for exceptions, and a printed fallback if the console fails at shift start.",
      "The overnight handoff was under-specified. Site leads were using a group chat the project never saw.",
      "The console must be usable by a lead who was not in the design workshops, within one shift of training.",
      "Do not add a third site until the handoff is a screen, not a chat.",
    ],
  },
  {
    id: "brightline-ops",
    title: "Brightline operating constraints",
    kind: "project",
    project: "Brightline Freight",
    year: 2025,
    historical: true,
    order: 100,
    summary: "Staffed hours, the printed fallback, and what stays out of scope.",
    tags: ["brightline", "fallback", "shift", "held", "staffed"],
    paragraphs: [
      "Both sites are staffed from 05:00 to 22:00 local.",
      "If the console is down at the start of a shift, the fallback is the printed run sheet dated the previous evening.",
      "Dispatchers asked for plain status words: waiting, rolling, held, done. No coded abbreviations on the main board.",
      "The fuel-card system is out of scope.",
      "A held load must be visible without opening a second page.",
    ],
  },
  {
    id: "copper-archive",
    title: "Copper & Pine pilot archive",
    kind: "project",
    project: "Copper & Pine",
    year: 2025,
    historical: true,
    order: 108,
    summary: "Four-store pilot, the Friday note, and how the founder reads.",
    tags: ["copper", "pine", "store", "founder", "count", "friday"],
    paragraphs: [
      "The inventory pilot covered four stores. A fifth store stayed on the old count sheet as a control.",
      "The weekly rhythm was a Monday exception list, a Wednesday supplier chase, and a Friday one-paragraph note to the founder.",
      "The founder reads on a phone before the stores open. The Friday note leads with the stores that missed count, the reason, and the single ask. Notes longer than a short screen were not read.",
    ],
  },
  {
    id: "copper-field",
    title: "Copper & Pine field notes",
    kind: "project",
    project: "Copper & Pine",
    year: 2025,
    historical: true,
    order: 110,
    summary: "Shelf photos, late exports, and the back room question.",
    tags: ["copper", "pine", "shelf", "export", "room", "control"],
    paragraphs: [
      "Store leads trusted a shelf photo more than a spreadsheet export.",
      "When the number and the shelf disagreed, the shelf was right and the export was late.",
      "Back room stock was invisible to the pilot. Phase 2 has to say whether the back room is in scope.",
      "The control store asked to join in week three. The request was declined so the comparison would still mean something.",
    ],
  },
  {
    id: "planning",
    title: "Q4 2026 planning memo",
    kind: "corporate",
    project: "",
    year: 2026,
    historical: true,
    order: 120,
    summary: "What this quarter is committed to, and the capacity rule.",
    tags: ["quarter", "capacity", "phase", "room", "clinic"],
    paragraphs: [
      "This quarter the work is to finish the Brightline handoff as a screen, decide whether Copper and Pine phase 2 includes the back room, and keep Northwind to the three clinics unless a new scope is signed.",
      "Capacity stays at two live projects per person. Owen is not booked as a fourth delivery lead. Amira’s research time is protected on Tuesdays.",
      "There is no new role this quarter.",
    ],
  },
];

const TASKS = [
  {
    id: "client-note",
    title: "Client status note",
    blurb: "A short client note. The writing voice is applied even if you do not mention it.",
    focus: "Friday status for Copper & Pine: stores that missed count, and what the founder needs to see",
    pin: { docId: "voice", paragraph: 0 },
    closing: "One decision you need from the client, kept inside the boundary in the passages above.",
  },
  {
    id: "briefing",
    title: "Internal briefing",
    blurb: "A briefing for the other three people, built only from what is already filed.",
    focus: "Can Brightline Freight add a third site yet, and what is still unfinished?",
    pin: null,
    closing: "Share this as a reading of the library, and say if something you know is not filed yet.",
  },
  {
    id: "scope",
    title: "Scope check",
    blurb: "Checks the request against how a boundary and a change are defined.",
    focus: "Northwind wants a fourth clinic added to the intake work. Does that fit the current scope?",
    pin: { docId: "pricing", paragraph: 2 },
    closing: "If the sources treat it as outside the named edge, it needs a written boundary before any promise.",
  },
  {
    id: "meeting",
    title: "Meeting prep",
    blurb: "What to walk in knowing, from history already on file.",
    focus: "What should we remember before a Copper & Pine phase 2 conversation about the back room?",
    pin: null,
    closing: "If a fact you plan to say is not in the sources, file it after the meeting so the other three can use it.",
  },
];

const SUGGESTIONS = [
  "What did we decide about a fourth Northwind clinic?",
  "How is discovery priced?",
  "What is the Brightline fallback at the start of a shift?",
  "How should restricted client material be stored?",
];

const SEED_THREADS = [
  { id: "seed-elena-1", employeeId: "elena", at: "2026-12-01T15:10:00.000Z", query: "If Northwind asks to add a fourth clinic, what did we already decide?" },
  { id: "seed-elena-2", employeeId: "elena", at: "2026-11-26T11:00:00.000Z", query: "How should we describe a discovery fee to a client?" },
  { id: "seed-marcus-1", employeeId: "marcus", at: "2026-12-01T09:40:00.000Z", query: "What has to be true before Brightline adds a third site?" },
  { id: "seed-marcus-2", employeeId: "marcus", at: "2026-11-24T16:20:00.000Z", query: "What fallback did we promise if the dispatch console is down at the start of a shift?" },
  { id: "seed-amira-1", employeeId: "amira", at: "2026-11-28T13:15:00.000Z", query: "Which interview method should we repeat from Northwind?" },
  { id: "seed-amira-2", employeeId: "amira", at: "2026-11-21T10:05:00.000Z", query: "What did store leads trust more than the inventory export?" },
  { id: "seed-owen-1", employeeId: "owen", at: "2026-12-01T08:30:00.000Z", query: "What are the three classes of client material, and what do we store for restricted records?" },
  { id: "seed-owen-2", employeeId: "owen", at: "2026-11-19T14:45:00.000Z", query: "What should a new colleague read and do in the first month?" },
];

const NAV = [
  { id: "today", label: "Today", icon: "today" },
  { id: "conversations", label: "Conversations", icon: "chat" },
  { id: "library", label: "Library", icon: "library" },
  { id: "tasks", label: "Tasks", icon: "tasks" },
];

const ICONS = {
  today: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
  chat: '<path d="M6 17l-2 3V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6z"/>',
  library: '<path d="M6 4h9a2 2 0 0 1 2 2v14H8a2 2 0 0 0-2 2V4z"/><path d="M6 20a2 2 0 0 1 2-2h11"/>',
  tasks: '<path d="M9 7h10M9 12h10M9 17h7"/><path d="M5 7h.01M5 12h.01M5 17h.01"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  back: '<path d="M15 6l-6 6 6 6"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
};

const STOP = new Set("a an the of to and or for in on with from about what how when where who is are was were be been being this that those these our your their into over after before than then as at by it its we they you i do did does can could should would will just if not but so have has had which while also them his her she he any all each per via within without across out off only other more most some such nor too very may might must need needs using use used again further once here there why onto your you're we're that's it's don't".split(/\s+/));

const state = {
  personId: "elena",
  extras: [],
  threads: [],
  route: "today",
  threadId: null,
  peopleOpen: false,
  libraryQuery: "",
  libraryFilter: "all",
  taskId: "client-note",
  taskFocus: "",
  taskResult: null,
  noteSavedId: null,
  pending: null,
  addDraft: { title: "", kind: "corporate", project: "", body: "" },
  addError: "",
};

let requestToken = 0;
let toastTimer = 0;

function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));
}

function icon(name) {
  return `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
}

function uid() {
  return Math.random().toString(36).slice(2, 10);
}

function allDocs() {
  return [...DOCS, ...state.extras];
}

function docById(id) {
  return allDocs().find((doc) => doc.id === id);
}

function currentPerson() {
  return PEOPLE.find((person) => person.id === state.personId) || PEOPLE[0];
}

function rawTokens(text) {
  return String(text)
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 2 && !STOP.has(word));
}

function stem(word) {
  if (word.length > 5 && word.endsWith("ing")) return word.slice(0, -3);
  if (word.length > 4 && word.endsWith("ed")) return word.slice(0, -2);
  if (word.length > 5 && word.endsWith("es") && !word.endsWith("ss")) return word.slice(0, -2);
  if (word.length > 4 && word.endsWith("s") && !word.endsWith("ss")) return word.slice(0, -1);
  return word;
}

function tokenSet(text) {
  const set = new Set();
  rawTokens(text).forEach((word) => {
    set.add(word);
    set.add(stem(word));
  });
  return set;
}

function overlap(queryWords, text) {
  const set = tokenSet(text);
  let count = 0;
  queryWords.forEach((word) => {
    const base = stem(word);
    if (set.has(word) || set.has(base) || set.has(`${base}s`) || set.has(`${base}es`)) count += 1;
  });
  return count;
}

function uniqueWords(text) {
  return [...new Set(rawTokens(text))];
}

function retrieve(query) {
  const words = uniqueWords(query);
  if (!words.length) return [];
  const hits = [];
  allDocs().forEach((doc) => {
    const titleBlob = [doc.title, doc.project, doc.summary, ...(doc.tags || [])].join(" ");
    const titleMatches = overlap(words, titleBlob);
    const projectBoost = doc.project && query.toLowerCase().includes(doc.project.toLowerCase()) ? 4 : 0;
    doc.paragraphs.forEach((paragraph, index) => {
      const matched = overlap(words, paragraph);
      if (matched < 1) return;
      if (matched < 2 && titleMatches < 1) return;
      const score = matched * 4 + titleMatches * 2 + projectBoost + (matched === words.length ? 3 : 0);
      hits.push({ doc, paragraph, index, score, matched, automatic: false });
    });
  });
  hits.sort((a, b) => b.score - a.score || b.matched - a.matched);
  if (!hits.length) return [];
  const best = hits[0].score;
  const ranked = hits.filter((hit) => hit.score >= best * 0.62);
  const chosen = [];
  const perDoc = {};
  ranked.forEach((hit) => {
    const count = perDoc[hit.doc.id] || 0;
    if (count >= 2) return;
    if (count === 1 && hit.matched < 2) return;
    chosen.push(hit);
    perDoc[hit.doc.id] = count + 1;
  });
  return chosen.slice(0, 3);
}

function applyPin(hits, pin) {
  if (!pin) return hits;
  const doc = docById(pin.docId);
  if (!doc) return hits;
  const paragraph = doc.paragraphs[pin.paragraph];
  const existing = hits.find((hit) => hit.doc.id === doc.id && hit.paragraph === paragraph);
  if (existing) {
    existing.automatic = true;
    return hits;
  }
  hits.push({ doc, paragraph, index: pin.paragraph, score: 0, automatic: true });
  return hits;
}

function listNames(names) {
  if (names.length === 1) return names[0];
  if (names.length === 2) return `${names[0]} and ${names[1]}`;
  return `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

function isGreeting(query) {
  const trimmed = query.trim().toLowerCase();
  return /^(hi|hello|hey|thanks|thank you|good morning|good afternoon|good evening)\b/.test(trimmed) && uniqueWords(query).length < 3;
}

function buildAnswer(query, task) {
  if (isGreeting(query)) {
    return {
      empty: true,
      intro: "Ask about the work and this desk will bring the shared library with it. The conversation stays private to you.",
      sections: [],
      sources: [],
      closing: "",
      suggestions: SUGGESTIONS,
    };
  }
  const retrieved = retrieve(query);
  const hadMatch = retrieved.length > 0;
  const hits = applyPin(retrieved, task?.pin);
  if (!hits.length) {
    return {
      empty: true,
      intro: "Nothing already on file answers that closely. If the whole team should be able to use it, file a note in the library and ask again.",
      sections: [],
      sources: [],
      closing: "",
      suggestions: [],
    };
  }
  const grouped = [];
  hits.forEach((hit) => {
    let section = grouped.find((item) => item.docId === hit.doc.id);
    if (!section) {
      section = { docId: hit.doc.id, paragraphs: [], automatic: false };
      grouped.push(section);
    }
    section.paragraphs.push(hit.paragraph);
    section.automatic = section.automatic || !!hit.automatic;
  });
  const sections = grouped.sort((a, b) => Number(a.automatic) - Number(b.automatic));
  const seen = new Set();
  const sources = [];
  sections.forEach((section) => {
    if (seen.has(section.docId)) return;
    seen.add(section.docId);
    sources.push({ docId: section.docId, automatic: section.automatic });
  });
  const titles = sources.map((source) => docById(source.docId)?.title).filter(Boolean);
  let intro;
  if (task && !hadMatch) {
    intro = "Nothing on file matches that request closely. The passage below is included because this task always applies it.";
  } else if (task) {
    intro = `${task.title}. The closest material on file is ${listNames(titles)}. Passages are quoted unchanged.`;
  } else {
    intro = `The closest material on file is ${listNames(titles)}. It is quoted below, unchanged. This stays in your private conversation.`;
  }
  return {
    empty: false,
    intro,
    sections,
    sources,
    closing: task && hadMatch ? task.closing : "",
    suggestions: [],
    taskTitle: task?.title || "",
  };
}

function titleFrom(query) {
  const clean = query.replace(/\s+/g, " ").trim();
  if (clean.length <= 52) return clean;
  return `${clean.slice(0, 50).replace(/\s+\S*$/, "")}…`;
}

function formatWhen(iso) {
  const then = new Date(iso).getTime();
  if (Number.isNaN(then)) return "";
  const minutes = Math.round((Date.now() - then) / 60000);
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return hours === 1 ? "1 hour ago" : `${hours} hours ago`;
  const days = Math.round(hours / 24);
  if (days === 1) return "yesterday";
  if (days < 14) return `${days} days ago`;
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(iso));
}

function seedThreads() {
  return SEED_THREADS.map((seed) => {
    const answer = buildAnswer(seed.query);
    return {
      id: seed.id,
      employeeId: seed.employeeId,
      title: titleFrom(seed.query),
      origin: seed.query,
      updatedAt: seed.at,
      messages: [
        { role: "user", content: seed.query, at: seed.at },
        { role: "assistant", at: seed.at, ...answer },
      ],
    };
  });
}

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      personId: state.personId,
      extras: state.extras,
      threads: state.threads,
    }));
  } catch {
    /* The sample still runs if the browser cannot store it. */
  }
}

function myThreads() {
  return state.threads
    .filter((thread) => thread.employeeId === state.personId)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

function greeting(date) {
  const hour = date.getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

function othersFirstNames(person) {
  const names = PEOPLE.filter((item) => item.id !== person.id).map((item) => item.name.split(" ")[0]);
  return listNames(names);
}

function filedLabel(doc) {
  if (doc.historical) return `On file · ${doc.year}`;
  return `Added ${formatWhen(doc.addedAt)} · ${doc.addedBy}`;
}

function kindLabel(doc) {
  if (doc.kind === "project") return doc.project || "Project";
  return "Corporate";
}

function navActive() {
  return state.route === "add" ? "library" : state.route;
}

function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
}

function renderNav(current) {
  return NAV.map((item) => `
    <button class="${current === "sidebar" ? "nav-btn" : "tab-btn"}" type="button" data-action="go" data-route="${item.id}" aria-current="${navActive() === item.id ? "page" : "false"}">
      ${icon(item.icon)}
      <span>${item.label}</span>
    </button>
  `).join("");
}

function renderPeopleMenu(person) {
  if (!state.peopleOpen) return "";
  const options = PEOPLE.map((item) => `
    <button class="person-option" type="button" data-action="switch-person" data-id="${item.id}" aria-current="${item.id === person.id}">
      <span class="avatar tiny" style="background:${item.color}">${item.initials}</span>
      <span><strong>${esc(item.name)}</strong><small>${esc(item.role)}</small></span>
      ${item.id === person.id ? `<span class="check">${icon("check")}</span>` : ""}
    </button>
  `).join("");
  return `
    <div class="person-menu" role="menu">
      <header>
        <p class="eyebrow">Private desks</p>
        <p>The library stays shared. Conversations do not.</p>
      </header>
      ${options}
      <button class="menu-restore" type="button" data-action="restore">Restore sample workspace</button>
    </div>
  `;
}

function renderShell() {
  const person = currentPerson();
  const labels = {
    today: "Today",
    conversations: "Conversations",
    library: "Library",
    tasks: "Tasks",
    add: "File",
  };
  document.getElementById("sidebar").innerHTML = `
    <button class="brand" type="button" data-action="go" data-route="today">
      <span class="mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="28" height="28">
          <rect width="32" height="32" rx="8" fill="currentColor"/>
          <circle cx="11" cy="12" r="2" fill="#f4f1ea"/>
          <circle cx="21" cy="12" r="2" fill="#f4f1ea"/>
          <circle cx="11" cy="21" r="2" fill="#f4f1ea"/>
          <circle cx="21" cy="21" r="2" fill="#f4f1ea"/>
        </svg>
      </span>
      <span><strong>Folio</strong><small>Arden Collective</small></span>
    </button>
    <nav class="nav" aria-label="Primary">${renderNav("sidebar")}</nav>
    <p class="side-note">Four desks. One library. Historical work is already on file.</p>
  `;
  document.getElementById("topbar").innerHTML = `
    <div class="topbar-lead">
      <span class="mark mobile-only" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="26" height="26">
          <rect width="32" height="32" rx="8" fill="currentColor"/>
          <circle cx="11" cy="12" r="2" fill="#f4f1ea"/>
          <circle cx="21" cy="12" r="2" fill="#f4f1ea"/>
          <circle cx="11" cy="21" r="2" fill="#f4f1ea"/>
          <circle cx="21" cy="21" r="2" fill="#f4f1ea"/>
        </svg>
      </span>
      <p>${labels[state.route] || "Folio"}</p>
    </div>
    <div class="person">
      <button class="person-button" type="button" data-action="toggle-people" aria-expanded="${state.peopleOpen}" aria-haspopup="menu">
        <span class="avatar" style="background:${person.color}">${person.initials}</span>
        <span><strong>${esc(person.name)}</strong><small>${esc(person.role)}</small></span>
      </button>
      ${renderPeopleMenu(person)}
    </div>
  `;
  document.getElementById("tabbar").innerHTML = renderNav("tab");
  document.body.classList.toggle("thread-open", state.route === "conversations" && !!state.threadId);
}

function avatarRow(person) {
  return PEOPLE.map((item) => `
    <span class="avatar tiny ${item.id === person.id ? "is-you" : ""}" style="background:${item.color}" title="${esc(item.name)}">${item.initials}</span>
  `).join("");
}

function renderToday() {
  const person = currentPerson();
  const dateLabel = new Intl.DateTimeFormat("en", { weekday: "long", month: "long", day: "numeric" }).format(new Date());
  const threads = myThreads().slice(0, 3);
  const recent = [...allDocs()].sort((a, b) => b.order - a.order).slice(0, 4);
  const threadRows = threads.length
    ? threads.map((thread) => `
      <button class="link-row" type="button" data-action="open-thread" data-id="${thread.id}">
        <strong>${esc(thread.title)}</strong>
        <span class="meta">${esc(formatWhen(thread.updatedAt))}</span>
      </button>
    `).join("")
    : `<p class="empty">No private conversations yet.</p>`;
  return `
    <div class="page">
      <p class="eyebrow">${esc(dateLabel)}</p>
      <div class="page-head">
        <div>
          <h1 class="page-title">${greeting(new Date())}, ${esc(person.name.split(" ")[0])}.</h1>
          <p class="subhead">You share the library with ${esc(othersFirstNames(person))}. This desk is yours.</p>
        </div>
      </div>
      <div class="with-row">
        <div class="avatar-row">${avatarRow(person)}</div>
        <p class="hint">Shared with the whole Arden team.</p>
      </div>
      <ul class="stats">
        <li><strong>${allDocs().length}</strong><span>documents on file</span></li>
        <li><strong>${myThreads().length}</strong><span>private conversations</span></li>
        <li><strong>4</strong><span>people sharing the library</span></li>
      </ul>
      <section class="ask-card">
        <p class="eyebrow">Ask privately</p>
        <form class="ask-row" id="quick-ask" style="margin-top:10px">
          <input id="quick-ask-input" name="question" placeholder="Ask about a client, a scope, or a decision already on file" autocomplete="off">
          <button class="btn primary" type="submit">Ask</button>
        </form>
        <div class="chips">
          ${SUGGESTIONS.map((item) => `<button class="chip" type="button" data-action="quick-ask" data-text="${esc(item)}">${esc(item)}</button>`).join("")}
        </div>
      </section>
      <section class="section-block">
        <div class="section-label"><h2>Desk tasks</h2><button class="text-btn" type="button" data-action="go" data-route="tasks">All tasks</button></div>
        <div class="shortcut-grid">
          ${TASKS.map((task) => `
            <button class="shortcut" type="button" data-action="open-task" data-id="${task.id}">
              <strong>${esc(task.title)}</strong>
              <span>${esc(task.blurb)}</span>
            </button>
          `).join("")}
        </div>
      </section>
      <div class="two-col">
        <section>
          <div class="section-label"><h2>Your conversations</h2></div>
          <div class="link-list">${threadRows}</div>
        </section>
        <section>
          <div class="section-label">
            <h2>Recently on file</h2>
            <button class="text-btn" type="button" data-action="go" data-route="add">Add a document</button>
          </div>
          <div class="recent-list">
            ${recent.map((doc) => `
              <button class="link-row" type="button" data-action="open-doc" data-id="${doc.id}">
                <strong>${esc(doc.title)}</strong>
                <span class="meta">${esc(filedLabel(doc))}</span>
              </button>
            `).join("")}
          </div>
        </section>
      </div>
    </div>
  `;
}

function answerBody(message) {
  const who = message.taskTitle ? message.taskTitle : "Library";
  if (message.empty) {
    const chips = (message.suggestions || []).map((item) => `
      <button class="chip" type="button" data-action="suggest" data-text="${esc(item)}">${esc(item)}</button>
    `).join("");
    return `
      <p class="who">${esc(who)}</p>
      <p>${esc(message.intro)}</p>
      ${chips ? `<div class="chips">${chips}</div>` : ""}
    `;
  }
  const sections = message.sections.map((section) => {
    const doc = docById(section.docId);
    const label = doc ? doc.title : "Document";
    return `
      <section class="excerpt">
        <button class="excerpt-kicker" type="button" data-action="open-doc" data-id="${esc(section.docId)}">
          ${esc(label)}
          ${section.automatic ? '<span class="badge auto">Applied automatically</span>' : ""}
        </button>
        ${section.paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
      </section>
    `;
  }).join("");
  const sources = (message.sources || []).map((source) => {
    const doc = docById(source.docId);
    if (!doc) return "";
    return `
      <button class="source-btn" type="button" data-action="open-doc" data-id="${esc(doc.id)}">
        <strong>${esc(doc.title)}</strong>
        <span>${esc(kindLabel(doc))} · ${esc(filedLabel(doc))}${source.automatic ? " · Applied automatically" : ""}</span>
      </button>
    `;
  }).join("");
  return `
    <p class="who">${esc(who)}</p>
    <p class="answer-intro">${esc(message.intro)}</p>
    ${sections}
    ${message.closing ? `<p class="answer-close"><span>Before you send</span>${esc(message.closing)}</p>` : ""}
    <div class="sources"><p class="sources-label" style="width:100%">From the shared library</p>${sources}</div>
  `;
}

function renderThread(thread) {
  const person = currentPerson();
  const pendingHere = state.pending && state.pending.threadId === (thread && thread.id);
  if (!thread) {
    return `
      <div class="thread">
        <header class="thread-head">
          <button class="btn ghost small back-btn" type="button" data-action="close-thread">${icon("back")} Back</button>
          <div>
            <p class="eyebrow">New</p>
            <h2>New conversation</h2>
          </div>
        </header>
        <div class="thread-scroll">
          <div class="thread-empty">
            <span class="badge private">Private to ${esc(person.name)}</span>
            <p>Ask about work already on file. The answer will cite the shared library and stay on this desk.</p>
            <div class="chips">
              ${SUGGESTIONS.map((item) => `<button class="chip" type="button" data-action="suggest" data-text="${esc(item)}">${esc(item)}</button>`).join("")}
            </div>
          </div>
        </div>
        ${composer()}
      </div>
    `;
  }
  const messages = thread.messages.map((message) => {
    if (message.role === "user") {
      return `<div class="msg user"><p>${esc(message.content)}</p></div>`;
    }
    return `<div class="msg assistant">${answerBody(message)}</div>`;
  }).join("");
  return `
    <div class="thread">
      <header class="thread-head">
        <button class="btn ghost small back-btn" type="button" data-action="close-thread">${icon("back")} Back</button>
        <div>
          <span class="badge private">Private to ${esc(person.name)}</span>
          <h2 style="margin-top:6px">${esc(thread.title)}</h2>
        </div>
      </header>
      <div class="thread-scroll" data-last>
        ${messages}
        ${pendingHere ? `<div class="pending" role="status"><span>Checking the shared library</span><i></i><i></i><i></i></div>` : ""}
      </div>
      ${composer()}
    </div>
  `;
}

function composer() {
  const disabled = state.pending ? "disabled" : "";
  return `
    <form class="composer" id="composer-form">
      <textarea id="composer" rows="1" placeholder="Ask the shared library" ${disabled}></textarea>
      <button class="send" id="send-btn" type="submit" aria-label="Send" disabled ${disabled}>${icon("arrow")}</button>
    </form>
  `;
}

function renderConversations() {
  const threads = myThreads();
  const active = state.threadId === "new" ? null : state.threads.find((thread) => thread.id === state.threadId && thread.employeeId === state.personId);
  const open = state.threadId === "new" || !!active;
  const items = threads.map((thread) => `
    <button class="thread-item ${thread.id === state.threadId ? "is-on" : ""}" type="button" data-action="open-thread" data-id="${thread.id}">
      <strong>${esc(thread.title)}</strong>
      <span class="thread-meta">${esc(formatWhen(thread.updatedAt))}</span>
    </button>
  `).join("");
  return `
    <div class="split ${open ? "is-open" : ""}">
      <section class="list">
        <header class="list-head">
          <div>
            <h1>Private conversations</h1>
            <p class="hint">Only ${esc(currentPerson().name.split(" ")[0])} can see this list.</p>
          </div>
          <button class="btn small primary" type="button" data-action="new-thread">New</button>
        </header>
        <div class="list-scroll">
          ${items || `<p class="empty">No private conversations yet.</p>`}
        </div>
      </section>
      ${open ? renderThread(state.threadId === "new" ? null : active) : `
        <section class="thread">
          <div class="thread-empty">
            <h2>Select a conversation</h2>
            <p class="hint">Or start a new one. Answers cite the shared library and stay on this desk.</p>
          </div>
        </section>
      `}
    </div>
  `;
}

function filteredDocs() {
  const query = state.libraryQuery.trim().toLowerCase();
  return [...allDocs()]
    .filter((doc) => {
      if (state.libraryFilter === "corporate" && doc.kind !== "corporate") return false;
      if (state.libraryFilter === "project" && doc.kind !== "project") return false;
      if (state.libraryFilter === "historical" && !doc.historical) return false;
      if (!query) return true;
      const blob = [doc.title, doc.project, doc.summary, doc.addedBy, ...(doc.tags || []), ...doc.paragraphs].join(" ").toLowerCase();
      return blob.includes(query);
    })
    .sort((a, b) => b.order - a.order);
}

function renderLibrary() {
  const docs = filteredDocs();
  const filters = [
    ["all", "All"],
    ["corporate", "Corporate"],
    ["project", "Project"],
    ["historical", "On file"],
  ];
  const cards = docs.length
    ? docs.map((doc) => `
      <button class="doc-card" type="button" data-action="open-doc" data-id="${doc.id}">
        <span class="kicker ${doc.kind === "project" ? "kind-project" : "kind-corporate"}">${esc(doc.kind === "project" ? "Project" : "Corporate")}${doc.project ? ` · ${esc(doc.project)}` : ""}</span>
        <h3>${esc(doc.title)}</h3>
        <p class="dek">${esc(doc.summary || doc.paragraphs[0])}</p>
        <p class="meta">${esc(filedLabel(doc))}</p>
      </button>
    `).join("")
    : `<p class="empty">Nothing in the library matches that.</p>`;
  return `
    <div class="page">
      <div class="page-head">
        <div>
          <h1 class="page-title">Shared library</h1>
          <p class="subhead">Visible to Elena, Marcus, Amira, and Owen. A private conversation stays out until someone files it. Historical work is already here.</p>
        </div>
        <button class="btn primary" type="button" data-action="go" data-route="add">Add a document</button>
      </div>
      <input class="search" id="library-search" type="search" placeholder="Search the library" value="${esc(state.libraryQuery)}" autocomplete="off">
      <div class="filters">
        ${filters.map(([id, label]) => `
          <button type="button" data-action="filter" data-filter="${id}" aria-pressed="${state.libraryFilter === id}">${label}</button>
        `).join("")}
      </div>
      <div class="cards" id="library-list">${cards}</div>
    </div>
  `;
}

function renderTasks() {
  const task = TASKS.find((item) => item.id === state.taskId) || TASKS[0];
  const focus = state.taskFocus || task.focus;
  const pending = state.pending && state.pending.taskId === task.id;
  const result = state.taskResult;
  return `
    <div class="page narrow">
      <div class="page-head">
        <div>
          <h1 class="page-title">Desk tasks</h1>
          <p class="subhead">Each task reads the shared library before it writes. Company material that belongs to the task is included even when the request does not name the document.</p>
        </div>
      </div>
      <div class="task-list">
        ${TASKS.map((item) => `
          <button class="task-card ${item.id === task.id ? "is-on" : ""}" type="button" data-action="select-task" data-id="${item.id}">
            <h3>${esc(item.title)}</h3>
            <p>${esc(item.blurb)}</p>
          </button>
        `).join("")}
      </div>
      <form class="task-work" id="task-form">
        <label class="field">
          <span>Focus</span>
          <textarea id="task-focus" name="focus">${esc(focus)}</textarea>
        </label>
        <div class="row-actions">
          <button class="btn primary" type="submit" ${pending ? "disabled" : ""}>${pending ? "Checking the library…" : "Draft from the library"}</button>
        </div>
      </form>
      ${pending ? `<div class="pending" role="status"><span>Checking the shared library</span><i></i><i></i><i></i></div>` : ""}
      ${result ? `
        <article class="result" aria-live="polite">
          ${answerBody(result)}
          ${result.empty ? "" : `
            <div class="row-actions" style="margin-top:16px">
              ${state.noteSavedId
                ? `<button class="btn primary" type="button" data-action="open-saved">Open private note</button>`
                : `<button class="btn primary" type="button" data-action="keep-note">Keep as private note</button>`}
            </div>
          `}
        </article>
      ` : ""}
    </div>
  `;
}

function renderAdd() {
  const draft = state.addDraft;
  const projectHidden = draft.kind === "project" ? "" : "hidden";
  return `
    <div class="page narrow">
      <div class="page-head">
        <div>
          <h1 class="page-title">File a document</h1>
          <p class="subhead">This becomes shared knowledge for all four people, and later answers can use it.</p>
        </div>
        <button class="btn ghost" type="button" data-action="go" data-route="library">Back to library</button>
      </div>
      <form id="add-form" class="panel">
        <div class="field">
          <span>Title</span>
          <input name="title" value="${esc(draft.title)}" placeholder="Closeout, constraint, or decision" autocomplete="off">
        </div>
        <fieldset style="border:0;padding:14px 0 0;margin:0">
          <legend class="field" style="padding:0"><span>Kind</span></legend>
          <div class="choice-row" style="margin-top:8px">
            <label class="choice"><input type="radio" name="kind" value="corporate" ${draft.kind !== "project" ? "checked" : ""}><span>Corporate</span></label>
            <label class="choice"><input type="radio" name="kind" value="project" ${draft.kind === "project" ? "checked" : ""}><span>Project</span></label>
          </div>
        </fieldset>
        <label class="field" id="project-field" style="margin-top:12px" ${projectHidden}>
          <span>Project</span>
          <input name="project" value="${esc(draft.project)}" placeholder="Project name" autocomplete="off">
        </label>
        <label class="field" style="margin-top:12px">
          <span>Note</span>
          <textarea name="body" placeholder="Write the fact, the boundary, and the lesson the other three should inherit.">${esc(draft.body)}</textarea>
        </label>
        ${state.addError ? `<p class="form-error" role="alert">${esc(state.addError)}</p>` : ""}
        <div class="row-actions" style="margin-top:14px">
          <button class="btn primary" type="submit">File in the shared library</button>
        </div>
      </form>
    </div>
  `;
}

function render(options = {}) {
  renderShell();
  const screen = document.getElementById("screen");
  const view = {
    today: renderToday,
    conversations: renderConversations,
    library: renderLibrary,
    tasks: renderTasks,
    add: renderAdd,
  }[state.route] || renderToday;
  screen.innerHTML = view();
  if (options.scroll) window.scrollTo(0, 0);
  const scroller = document.querySelector(".thread-scroll");
  if (scroller && state.route === "conversations") scroller.scrollTop = scroller.scrollHeight;
  const titles = {
    today: "Today",
    conversations: "Conversations",
    library: "Library",
    tasks: "Tasks",
    add: "File a document",
  };
  document.title = `${titles[state.route] || "Folio"} — Folio`;
}

function openDoc(id) {
  const doc = docById(id);
  if (!doc) return;
  const reader = document.getElementById("reader");
  reader.innerHTML = `
    <div class="reader-inner">
      <div class="reader-top">
        <p class="kicker ${doc.kind === "project" ? "kind-project" : "kind-corporate"}">${esc(kindLabel(doc))}</p>
        <button class="btn ghost small" type="button" data-action="close-reader">Close</button>
      </div>
      <h2>${esc(doc.title)}</h2>
      <p class="meta">${esc(filedLabel(doc))} · Shared with all four people</p>
      <p class="dek" style="margin-top:10px">${esc(doc.summary || "")}</p>
      ${doc.paragraphs.map((paragraph) => `<p class="passage">${esc(paragraph)}</p>`).join("")}
      <div class="row-actions" style="margin-top:22px">
        <button class="btn primary" type="button" data-action="ask-about-doc" data-id="${esc(doc.id)}">Ask about this privately</button>
      </div>
    </div>
  `;
  if (!reader.open) reader.showModal();
}

function closeReader() {
  const reader = document.getElementById("reader");
  if (reader.open) reader.close();
}

function startPrivateAsk(query) {
  const text = query.trim();
  if (!text) return;
  closeReader();
  const existing = state.threads.find((thread) => thread.employeeId === state.personId && thread.origin === text);
  state.route = "conversations";
  if (existing) {
    state.threadId = existing.id;
    state.pending = null;
    render();
    return;
  }
  const thread = {
    id: uid(),
    employeeId: state.personId,
    title: titleFrom(text),
    origin: text,
    updatedAt: new Date().toISOString(),
    messages: [{ role: "user", content: text, at: new Date().toISOString() }],
  };
  state.threads.unshift(thread);
  state.threadId = thread.id;
  save();
  runQuery({ query: text, threadId: thread.id, employeeId: state.personId });
}

function sendComposer() {
  if (state.pending) return;
  const text = document.getElementById("composer")?.value.trim() || "";
  if (!text) return;
  let thread = state.threads.find((item) => item.id === state.threadId && item.employeeId === state.personId);
  if (!thread) {
    thread = {
      id: uid(),
      employeeId: state.personId,
      title: titleFrom(text),
      origin: text,
      updatedAt: new Date().toISOString(),
      messages: [],
    };
    state.threads.unshift(thread);
    state.threadId = thread.id;
  }
  thread.messages.push({ role: "user", content: text, at: new Date().toISOString() });
  thread.updatedAt = new Date().toISOString();
  save();
  runQuery({ query: text, threadId: thread.id, employeeId: state.personId });
}

function runQuery({ query, threadId = null, employeeId, task = null }) {
  const token = ++requestToken;
  state.pending = { threadId, taskId: task?.id || null };
  render();
  window.setTimeout(() => {
    if (token !== requestToken) return;
    const result = buildAnswer(query, task);
    state.pending = null;
    if (task) {
      state.taskResult = { ...result, taskTitle: task.title };
      state.noteSavedId = null;
      render();
      return;
    }
    const thread = state.threads.find((item) => item.id === threadId);
    if (!thread || thread.employeeId !== employeeId) return;
    thread.messages.push({ role: "assistant", at: new Date().toISOString(), ...result });
    thread.updatedAt = new Date().toISOString();
    save();
    render();
  }, 480);
}

function draftTask() {
  if (state.pending) return;
  const task = TASKS.find((item) => item.id === state.taskId) || TASKS[0];
  const focus = document.getElementById("task-focus")?.value.trim() || task.focus;
  state.taskFocus = focus;
  state.noteSavedId = null;
  runQuery({ query: focus, employeeId: state.personId, task });
}

function keepNote() {
  if (!state.taskResult || state.taskResult.empty) return;
  if (state.noteSavedId) {
    state.route = "conversations";
    state.threadId = state.noteSavedId;
    render();
    return;
  }
  const task = TASKS.find((item) => item.id === state.taskId) || TASKS[0];
  const focus = state.taskFocus || task.focus;
  const thread = {
    id: uid(),
    employeeId: state.personId,
    title: task.title,
    origin: focus,
    updatedAt: new Date().toISOString(),
    messages: [
      { role: "user", content: focus, at: new Date().toISOString() },
      { role: "assistant", at: new Date().toISOString(), ...state.taskResult },
    ],
  };
  state.threads.unshift(thread);
  state.noteSavedId = thread.id;
  save();
  toast("Saved to your private conversations.");
  state.route = "conversations";
  state.threadId = thread.id;
  render();
}

function readAddForm() {
  const form = document.getElementById("add-form");
  if (!form) return;
  const data = new FormData(form);
  state.addDraft = {
    title: String(data.get("title") || ""),
    kind: String(data.get("kind") || "corporate"),
    project: String(data.get("project") || ""),
    body: String(data.get("body") || ""),
  };
}

function fileDocument() {
  readAddForm();
  const draft = state.addDraft;
  const title = draft.title.trim();
  const body = draft.body.trim();
  const project = draft.project.trim();
  if (!title || !body) {
    state.addError = "Add a title and the note itself.";
    render();
    return;
  }
  if (draft.kind === "project" && !project) {
    state.addError = "Name the project this belongs to.";
    render();
    return;
  }
  const paragraphs = body.split(/\n+/).map((line) => line.trim()).filter(Boolean);
  const person = currentPerson();
  state.extras.unshift({
    id: `doc-${uid()}`,
    title,
    kind: draft.kind,
    project: draft.kind === "project" ? project : "",
    year: new Date().getFullYear(),
    historical: false,
    order: Date.now(),
    summary: paragraphs[0].slice(0, 140),
    tags: uniqueWords(`${title} ${project}`),
    paragraphs,
    addedAt: new Date().toISOString(),
    addedBy: person.name,
  });
  state.addDraft = { title: "", kind: "corporate", project: "", body: "" };
  state.addError = "";
  save();
  toast("Filed for all four people.");
  state.route = "library";
  state.libraryQuery = "";
  state.libraryFilter = "all";
  render({ scroll: true });
}

function restore() {
  localStorage.removeItem(STORAGE_KEY);
  requestToken += 1;
  state.extras = [];
  state.threads = seedThreads();
  state.personId = "elena";
  state.route = "today";
  state.threadId = null;
  state.peopleOpen = false;
  state.taskResult = null;
  state.noteSavedId = null;
  state.pending = null;
  state.libraryQuery = "";
  state.libraryFilter = "all";
  save();
  toast("Sample workspace restored.");
  render({ scroll: true });
}

function go(route) {
  closeReader();
  state.route = route;
  state.peopleOpen = false;
  if (route !== "conversations") state.threadId = null;
  render({ scroll: true });
}

function onClick(event) {
  const actionEl = event.target.closest("[data-action]");
  if (state.peopleOpen && !event.target.closest(".person")) {
    state.peopleOpen = false;
    if (!actionEl) {
      render();
      return;
    }
  }
  if (!actionEl) return;
  const { action, route, id, text, filter } = actionEl.dataset;
  if (action === "go") go(route);
  if (action === "toggle-people") {
    state.peopleOpen = !state.peopleOpen;
    render();
  }
  if (action === "switch-person") {
    if (id !== state.personId) {
      requestToken += 1;
      state.pending = null;
      state.personId = id;
      state.threadId = null;
      state.taskResult = null;
      state.noteSavedId = null;
      save();
      const person = currentPerson();
      toast(`Private desk switched to ${person.name}.`);
    }
    state.peopleOpen = false;
    render({ scroll: true });
  }
  if (action === "restore") restore();
  if (action === "open-doc") openDoc(id);
  if (action === "close-reader") closeReader();
  if (action === "ask-about-doc") {
    const doc = docById(id);
    if (doc) startPrivateAsk(`What should we keep in mind from ${doc.title}?`);
  }
  if (action === "quick-ask") startPrivateAsk(text);
  if (action === "suggest") {
    const box = document.getElementById("composer");
    if (box) {
      box.value = text;
      sendComposer();
    } else {
      startPrivateAsk(text);
    }
  }
  if (action === "open-thread") {
    state.route = "conversations";
    state.threadId = id;
    render();
  }
  if (action === "new-thread") {
    state.route = "conversations";
    state.threadId = "new";
    render();
  }
  if (action === "close-thread") {
    state.threadId = null;
    render();
  }
  if (action === "open-task") {
    state.route = "tasks";
    state.taskId = id;
    state.taskFocus = "";
    state.taskResult = null;
    state.noteSavedId = null;
    render({ scroll: true });
  }
  if (action === "select-task") {
    state.taskId = id;
    state.taskFocus = "";
    state.taskResult = null;
    state.noteSavedId = null;
    render();
  }
  if (action === "keep-note" || action === "open-saved") keepNote();
  if (action === "filter") {
    state.libraryFilter = filter;
    const current = document.getElementById("library-search");
    if (current) state.libraryQuery = current.value;
    render();
  }
}

function onSubmit(event) {
  if (event.target.id === "gate-form") {
    event.preventDefault();
    openWorkspace();
  }
  if (event.target.id === "quick-ask") {
    event.preventDefault();
    startPrivateAsk(document.getElementById("quick-ask-input")?.value || "");
  }
  if (event.target.id === "composer-form") {
    event.preventDefault();
    sendComposer();
  }
  if (event.target.id === "task-form") {
    event.preventDefault();
    draftTask();
  }
  if (event.target.id === "add-form") {
    event.preventDefault();
    fileDocument();
  }
}

function onInput(event) {
  if (event.target.id === "composer") {
    const button = document.getElementById("send-btn");
    if (button) button.disabled = !event.target.value.trim() || !!state.pending;
    event.target.style.height = "auto";
    event.target.style.height = `${Math.min(event.target.scrollHeight, 140)}px`;
  }
  if (event.target.id === "library-search") {
    state.libraryQuery = event.target.value;
    const list = document.getElementById("library-list");
    if (!list) return;
    const previous = state.libraryFilter;
    state.libraryFilter = previous;
    const markup = filteredDocs();
    list.innerHTML = markup.length
      ? markup.map((doc) => `
        <button class="doc-card" type="button" data-action="open-doc" data-id="${doc.id}">
          <span class="kicker ${doc.kind === "project" ? "kind-project" : "kind-corporate"}">${esc(doc.kind === "project" ? "Project" : "Corporate")}${doc.project ? ` · ${esc(doc.project)}` : ""}</span>
          <h3>${esc(doc.title)}</h3>
          <p class="dek">${esc(doc.summary || doc.paragraphs[0])}</p>
          <p class="meta">${esc(filedLabel(doc))}</p>
        </button>
      `).join("")
      : `<p class="empty">Nothing in the library matches that.</p>`;
  }
  if (event.target.closest("#add-form")) {
    readAddForm();
    state.addError = "";
  }
}

function onChange(event) {
  if (event.target.name === "kind" && event.target.closest("#add-form")) {
    readAddForm();
    const field = document.getElementById("project-field");
    if (field) field.hidden = state.addDraft.kind !== "project";
  }
}

function onKeydown(event) {
  if (event.key === "Escape" && state.peopleOpen) {
    state.peopleOpen = false;
    render();
  }
  if (event.key === "Enter" && !event.shiftKey && event.target.id === "composer") {
    event.preventDefault();
    sendComposer();
  }
}

function openWorkspace() {
  const gate = document.getElementById("gate");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  gate.classList.add("is-leaving");
  window.setTimeout(() => {
    gate.hidden = true;
    document.getElementById("workspace").hidden = false;
    document.body.classList.add("in-app");
    render({ scroll: true });
  }, reduced ? 0 : 280);
}

function boot() {
  const saved = load();
  if (saved && Array.isArray(saved.threads) && Array.isArray(saved.extras)) {
    state.personId = saved.personId || "elena";
    state.extras = saved.extras;
    state.threads = saved.threads;
  } else {
    state.threads = seedThreads();
    save();
  }
  document.addEventListener("click", onClick);
  document.addEventListener("submit", onSubmit);
  document.addEventListener("input", onInput);
  document.addEventListener("change", onChange);
  document.addEventListener("keydown", onKeydown);
  const reader = document.getElementById("reader");
  reader.addEventListener("click", (event) => {
    if (event.target === reader) reader.close();
  });
}

boot();
