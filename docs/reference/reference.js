const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const root = document.documentElement;
const systemMotion = matchMedia("(prefers-reduced-motion: reduce)");
const reduce = $("#reduce");
reduce.checked = systemMotion.matches;
systemMotion.addEventListener("change", () => { reduce.checked = systemMotion.matches; });
$("#theme").onchange = event => { root.dataset.theme = event.target.value; };
$("#large").onchange = event => root.classList.toggle("large", event.target.checked);

function showSection(hash) {
  const current = all("nav a").find(link => link.hash === hash) ?? $("nav a");
  for (const link of all("nav a")) {
    const active = link === current;
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
    $(link.hash).hidden = !active;
  }
}
window.addEventListener("hashchange", () => {
  showSection(location.hash);
  window.scrollTo(0, 0);
});
showSection(location.hash);

// A critically damped spring sampled over the reference duration.
const samples = Array.from({ length: 31 }, (_, i) => {
  const t = 8.5 * i / 30;
  return i === 30 ? 1 : 1 - (1 + t) * Math.exp(-t);
});
const spring = CSS.supports("animation-timing-function", "linear(0, 1)")
  ? "linear(" + samples.join(",") + ")" : "cubic-bezier(.17,.8,.25,1)";
function respond(target, event, start) {
  if (!event.detail) return; // Keyboard actions take effect immediately.
  if (reduce.checked) target.animate([{ opacity: .35 }, { opacity: 1 }], 150);
  else target.animate([start, { transform: "none" }], { duration: 240, easing: spring });
}

function range(input, draw) {
  const output = input.closest(".specimen").querySelector("output");
  input.oninput = () => {
    const n = input.valueAsNumber;
    const fraction = (n - Number(input.min)) / (Number(input.max) - Number(input.min));
    const value = draw(n, fraction);
    input.setAttribute("aria-valuetext", value);
    output.textContent = value;
  };
  input.oninput();
}
for (const input of all(".rail input")) {
  range(input, (n, fraction) => {
    input.parentElement.style.setProperty("--pos", fraction * 100 + "%");
    return input.closest("#player") ? Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0") : "Page " + n;
  });
}

// Measure the live elements again on reversal. Keep the same controls and playback value.
const player = $("#player");
const expand = $("#expand");
expand.onclick = event => {
  const pieces = all("#player .still, #player .row > div:not(.crop), #expand, #player .rail, #player .value");
  const startHeight = player.getBoundingClientRect().height;
  const before = pieces.map(piece => piece.getBoundingClientRect());
  for (const animation of player.getAnimations({ subtree: true })) animation.cancel();
  const open = player.classList.toggle("open");
  expand.setAttribute("aria-expanded", String(open));
  $("#expand span").textContent = open ? "Close" : "Open";
  expand.setAttribute("aria-label", open ? "Close player" : "Open player");
  if (!event.detail) return;
  if (reduce.checked) return respond(player, event);
  const after = pieces.map(piece => piece.getBoundingClientRect());
  const timing = { duration: 350, easing: spring };
  player.animate([{ height: startHeight + "px" }, { height: player.offsetHeight + "px" }], timing);
  pieces.forEach((piece, i) => {
    const a = before[i], b = after[i];
    const transform = "translate(" + (a.x - b.x) + "px," + (a.y - b.y) + "px)";
    const from = { transform };
    const to = { transform: "none" };
    if (piece.matches(".still")) {
      // Resize the crop without distorting the illustration or changing the grid tracks.
      Object.assign(from, { width: a.width + "px", height: a.height + "px" });
      Object.assign(to, { width: b.width + "px", height: b.height + "px" });
    }
    piece.animate([from, to], timing);
  });
};

for (const button of all(".shelf button")) {
  button.onclick = () => document.getElementById(button.getAttribute("aria-controls")).focus();
}
$("#missing").onchange = event => {
  const slot = $('[aria-controls="row-Undertow"]');
  slot.querySelector("img").hidden = $("#row-Undertow img").hidden = event.target.checked;
  slot.querySelector("span").hidden = !event.target.checked;
};
$("#long").onchange = event => {
  const title = event.target.checked ? "Night Orbit and the Geometry of Distant Worlds" : "Night Orbit";
  $("#row-Orbit strong").textContent = title;
  $('[aria-controls="row-Orbit"]').setAttribute("aria-label", "Find " + title);
};
for (const chapter of all("#chapters button")) {
  chapter.onclick = () => {
    $("#chapters [aria-current]").removeAttribute("aria-current");
    chapter.setAttribute("aria-current", "step");
  };
}
const bookmark = $("#bookmark");
bookmark.onclick = event => {
  const saved = bookmark.getAttribute("aria-pressed") !== "true";
  bookmark.setAttribute("aria-pressed", String(saved));
  respond(bookmark.querySelector(saved ? "svg:last-of-type" : "svg:first-of-type"), event, { transform: "scale(.86)" });
};

function divisions(selector, count) {
  return Array.from({ length: count }, () => $(selector).appendChild(document.createElement("i")));
}
const units = divisions("#units", Number($("#goal").max));
range($("#goal"), n => {
  units.forEach((unit, i) => unit.classList.toggle("used", i < n));
  return n + " of " + units.length;
});
const ticks = divisions("#capacity", 51);
const pointer = $("#capacity").appendChild(document.createElement("b"));
range($("#disk"), (n, fraction) => {
  const free = Number($("#disk").max) - n;
  ticks.forEach((tick, i) => tick.classList.toggle("used", i < fraction * (ticks.length - 1)));
  pointer.style.setProperty("--pos", fraction * 100 + "%");
  $("#capacity").classList.toggle("low", free <= 10);
  $("#warning").textContent = free <= 10 ? "⚠ Low storage" : "";
  return n + " of 500 GB · " + free + " GB left";
});
range($("#transfer"), (n, fraction) => {
  $("#measures .progress i").style.width = fraction * 100 + "%";
  return n + " of 500 MB";
});

const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
range($("#point"), current => {
  const bars = $("#series").selectedIndex === 1;
  const samples = bars ? [18, 36, 22, 41, 56, 30, 49] : [16, 19, 18, 22, 24, 19, 17];
  const points = samples.map((sample, i) => [i * 50 + 25, 76 - (bars ? sample : (sample - 14) * 6)]);
  const [x, y] = points[current];
  const shape = bars
    ? points.map(([cx, cy], i) => `<rect x="${cx - 12}" y="${cy}" width="24" height="${76 - cy}" rx="4" fill="${i === current ? "var(--ds-tint)" : "currentColor"}"/>`).join("")
    : `<polyline points="${points.join(" ")}" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round" fill="none"/>
       <circle cx="${x}" cy="${y}" r="6" fill="var(--ds-tint)" stroke="var(--ds-ground)" stroke-width="2"/>`;
  const values = samples.map((n, i) => i === current ? `<strong>${n}</strong>` : `<span>${n}</span>`);
  $("#plot").innerHTML = `<svg viewBox="0 0 350 84" preserveAspectRatio="none">${shape}</svg><div class="values">${values.join("")}</div>`;
  return weekdays[current] + " · " + samples[current] + (bars ? " min" : " °C");
});
$("#series").onchange = () => $("#point").oninput();

function library(ready) {
  $(".empty").hidden = ready;
  $(".ready").hidden = !ready;
}
function sync(failed) {
  const status = $(".sync small");
  status.textContent = failed ? "⚠ Sync failed" : "Synced";
  status.classList.toggle("error", failed);
  $("#retry").hidden = !failed;
}
$("#add").onclick = event => {
  library(true);
  $(".ready").focus();
  respond($(".ready"), event, { transform: "translateY(8px)" });
};
$("#retry").onclick = () => {
  sync(false);
  $(".sync small").focus();
};
$("#reset").onclick = () => {
  library(false);
  sync(true);
};

const asks = [
  { figure: "96%", label: "used", warn: true, thing: "Storage", text: "Full in about 6 days. The largest folder is Downloads.", answers: [["Free up space", "Clearing Downloads"], ["Remind me", "Tomorrow at 09:00"]] },
  { figure: "3", label: "to review", thing: "Reading notes", text: "Two devices changed the same notes while one was offline.", answers: [["Keep both", "Both kept"], ["Compare", "Opened"]] },
  { figure: "2 h", label: "waiting", thing: "Counterform", text: "The new edition replaces the one on this device. Highlights carry over.", answers: [["Replace", "Replaced"], ["Keep", "Kept"]] },
];
const answered = new Map();
function drawAsks(focus) {
  $("#asks").innerHTML = asks.map((ask, i) => {
    const done = answered.get(i);
    const answers = done === undefined
      ? ask.answers.map(([verb], j) => `<button data-row="${i}" data-answer="${j}" aria-label="${verb}: ${ask.thing}"${i === asks.findIndex((_, k) => !answered.has(k)) && j === 0 ? ' class="lit"' : ""}>${verb}</button>`).join("")
      : `<span>${ask.answers[done][1]}</span><button data-row="${i}" aria-label="Undo: ${ask.thing}">Undo</button>`;
    return `<li${done === undefined ? "" : ' class="done"'}><div><strong class="lead">${ask.figure}</strong><small>${ask.warn && done === undefined ? '<span class="warn" aria-hidden="true">⚠</span> ' : ""}${ask.label}</small></div>
      <div><strong class="thing">${ask.thing}</strong><p>${ask.text}</p></div><div class="answers">${answers}</div></li>`;
  }).join("");
  $("#answers .count").textContent = asks.length - answered.size + " waiting";
  if (focus !== undefined) $(`#asks [data-row="${focus}"]`).focus();
}
$("#asks").onclick = event => {
  const button = event.target.closest("button");
  if (!button) return;
  const row = Number(button.dataset.row);
  if (button.dataset.answer) answered.set(row, Number(button.dataset.answer));
  else answered.delete(row);
  drawAsks(row);
};
drawAsks();

const limit = $("#limit"), rule = $("#rule"), choices = all(".switch button");
const written = () => [limit.value, rule.value, choices.findIndex(choice => choice.getAttribute("aria-pressed") === "true")];
let kept = written(), saved = false;
function check() {
  const percent = /^\d+$/.test(limit.value) ? Number(limit.value) : 0;
  const problems = [
    [limit, $("#limit-note"), percent >= 1 && percent <= 100 ? "" : "⚠ Enter a number from 1 to 100.", "An alert opens above this."],
    [rule, $("#rule-note"), rule.value.trim() ? "" : "⚠ Give the rule a name.", ""],
  ];
  for (const [input, note, problem, hint] of problems) {
    input.closest(".field").classList.toggle("bad", Boolean(problem));
    input.setAttribute("aria-invalid", String(Boolean(problem)));
    note.textContent = problem || hint;
    note.classList.toggle("error", Boolean(problem));
    note.hidden = !note.textContent;
  }
  limit.style.width = Math.max(1, limit.value.length) + "ch";
  const changes = written().filter((value, i) => value !== kept[i]).length;
  $(".save [role=status]").textContent = changes ? changes + (changes === 1 ? " change" : " changes") : saved ? "Saved" : "0 changes";
  $("#save").disabled = !changes || problems.some(([, , problem]) => problem);
  $("#discard").disabled = !changes;
}
function choose(index) {
  choices.forEach((choice, i) => choice.setAttribute("aria-pressed", String(i === index)));
  check();
}
choices.forEach((choice, i) => { choice.onclick = () => choose(i); });
$("#form").oninput = check;
$("#form").onsubmit = event => {
  event.preventDefault();
  if ($("#save").disabled) return;
  kept = written();
  saved = true;
  check();
};
$("#discard").onclick = () => {
  [limit.value, rule.value] = kept;
  choose(kept[2]);
};
check();
