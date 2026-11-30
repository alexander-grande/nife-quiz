// ============================================================
// JPPT EVENT PAGE — event.html?e=FAM2101
// Needs T6_EPS (data.js), syllabus-data.js, and optionally
// SYL_REFS (syllabus-refs.js: PCL / Hollywood page references and
// labeled TECHNIQUE notes from the local wing/squadron documents).
// ============================================================
(function () {
  const root = document.getElementById("ev-root");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const REFS = typeof SYL_REFS !== "undefined" ? SYL_REFS : { checklists: {}, eps: {}, events: {} };
  const EPS = Object.fromEntries(T6_EPS.map(ep => [ep.id, ep]));

  const code = (new URLSearchParams(location.search).get("e") || "").toUpperCase();
  const ev = SYL_EVENTS[code];
  if (!ev) {
    const firsts = Object.keys(SYL_EVENTS);
    root.innerHTML = `<header class="page-head"><h1>Event not found</h1><div class="sub">There is no page for “${esc(code)}” yet. Event pages so far: ${firsts.map(e => `<a href="?e=${e}">${e}</a>`).join(", ")}.</div></header>`;
    return;
  }
  const blk = SYL_BLOCKS[ev.block];
  const idx = blk.events.indexOf(code);
  const isEOB = code === blk.eob;
  document.title = `${code} | MIF Master`;

  // ---------- helpers ----------
  const ref = r => r ? `<span class="ev-ref">${esc(r)}</span>` : "";
  const refsFor = (map, name) => {
    const r = map && map[name];
    if (!r) return "";
    return [r.pcl && ref("PCL " + r.pcl), r.nfm && ref("NFM " + r.nfm), r.hw && ref("Hollywood " + r.hw)].filter(Boolean).join("");
  };
  const stepText = l => l.action ? `${l.item} – ${l.action}` : l.item;
  function epSteps(ep) {
    return ep.lines.map(l => l.type === "step"
      ? `<div class="ev-step${l.sub ? " sub" : ""}"><span class="ev-step-n">${l.sub ? "" : "*"}${l.n}.</span><span>${esc(stepText(l))}</span></div>`
      : `<div class="ev-step if">${esc(l.text)}</div>`).join("");
  }
  function epCard(item) {
    const ep = item.ep && EPS[item.ep];
    const refs = refsFor(REFS.eps, item.t);
    const r = REFS.eps && REFS.eps[item.t], note = r && r.note ? `<p class="ev-ep-note">${esc(r.note)}</p>` : "";
    if (!ep) {
      return `<div class="ev-ep"><div class="ev-ep-top"><span class="ev-ep-t">${esc(item.t)}</span><span class="ev-badge b-check">Checklist EP</span></div>${note}${refs ? `<div class="ev-refs">${refs}</div>` : ""}</div>`;
    }
    const via = ep.title.toUpperCase() !== item.t.toUpperCase() ? `<div class="ev-ep-via">Memory item: ${esc(ep.title)}</div>` : "";
    return `<details class="ev-ep has-steps">
      <summary><div class="ev-ep-top"><span class="ev-ep-t">${esc(item.t)}</span><span class="ev-badge b-cami">Memory item</span></div>${via}</summary>
      ${note}<div class="ev-steps">${epSteps(ep)}</div>
      <div class="ev-ep-foot">${refs}<a class="ev-drill" href="ep-drill.html?ep=${ep.id}">Drill it &rarr;</a></div>
    </details>`;
  }

  // checklist route: the JPPT's list, laid out by phase of the sim
  const PHASES = [
    { ph: "Preflight", items: ["Before exterior inspection", "Full strap-in with all flight equipment"] },
    { ph: "Start", items: ["Cockpit", "Engine start (auto)"] },
    { ph: "Taxi", items: ["Before taxi", "Taxi", "Overspeed governor check", "Before takeoff"] },
    { ph: "Takeoff", items: ["Lineup check", "After takeoff"] },
    { ph: "Airborne", items: ["Climb (passing 10,000 feet)", "Operations check", "Descent"] },
    { ph: "Recovery", items: ["Before landing", "After landing", "Engine shutdown"] },
  ];
  function route(cl) {
    const req = new Set(cl.req), opt = new Set(cl.opt || []);
    let n = 0;
    return `<ol class="ev-route">${PHASES.map(p => {
      const items = p.items.filter(i => req.has(i) || opt.has(i));
      if (!items.length) return "";
      return `<li class="ev-phase"><div class="ev-phase-h">${p.ph}</div><ol class="ev-cl">${items.map(i => {
        const o = opt.has(i);
        return `<li class="ev-cli${o ? " opt" : ""}"><span class="ev-cli-n">${o ? "opt" : ++n}</span><span class="ev-cli-t">${esc(i)}${o ? ' <em>time permitting</em>' : ""}</span>${(r => r ? `<span class="ev-refs">${r}</span>` : "")(refsFor(REFS.checklists, i))}</li>`;
      }).join("")}</ol></li>`;
    }).join("")}</ol>`;
  }

  // EPs grouped by phase, the way the JPPT labels them
  const EP_PH = { ground: "Ground emergencies", takeoff: "On the runway", air: "In-flight emergencies" };
  function epGroups(eps) {
    return Object.entries(EP_PH).map(([k, h]) => {
      const list = eps.filter(e => e.ph === k);
      if (!list.length) return "";
      return `<div class="ev-epg"><div class="ev-epg-h">${h}</div><div class="ev-eps">${list.map(epCard).join("")}</div></div>`;
    }).join("");
  }

  // MIF: grade pips 1–5, + = critical
  function mifRow(m, hot) {
    const pips = [1, 2, 3, 4, 5].map(g => `<span class="pip${g <= m.g ? " on" : ""}${g === 4 ? " std" : ""}"></span>`).join("");
    const cts = SYL_CTS[m.r];
    const label = m.ep ? `<a href="ep-drill.html?ep=${m.ep}">${esc(m.i)}</a>` : esc(m.i);
    const refCell = m.r === "" ? "" : `<span class="mif-ref">${m.r}</span>`;
    const row = `<div class="mif-row${hot ? " hot" : ""}${m.c ? " crit" : ""}">
      ${refCell || '<span class="mif-ref"></span>'}
      <span class="mif-i">${label}</span>
      <span class="mif-g" aria-label="MIF ${m.g}${m.c ? ", critical" : ""}"><span class="pips">${pips}</span><b>${m.g}${m.c ? "+" : ""}</b></span>
    </div>`;
    if (!cts) return row;
    return `<details class="mif-cts">
      <summary>${row}</summary>
      <div class="cts-body"><div class="cts-col"><div class="cts-h">Behavior</div><ul>${cts.beh.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
      <div class="cts-col"><div class="cts-h">Standards</div><ul>${cts.std.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
      <div class="cts-p">CTS ${m.r} &middot; JPPT p. ${cts.p}</div></div>
    </details>`;
  }
  const hotIds = new Set((ev.eps || []).map(e => e.ep).filter(Boolean));
  const hotMif = new Set((ev.eps || []).map(e => e.m).filter(Boolean));
  const isHot = m => (m.ep && hotIds.has(m.ep)) || hotMif.has(m.i);

  // ---------- page ----------
  const evRefs = (REFS.events && REFS.events[code]) || [];
  const blkRefs = (REFS.events && REFS.events[ev.block]) || [];
  const prev = blk.events[idx - 1], next = blk.events[idx + 1];
  const hx = blk.hx;
  // the "PEL-Execute" note only matters on events that include a PEL or forced landing
  const pelNote = ev.block === "FAM21" && ((ev.eps || []).some(e => e.ep === "pel" || e.ep === "forced-landing") || ev.discuss.some(d => /forced landing|PEL\)/i.test(d)));

  root.innerHTML = `
  <header class="page-head ev-head">
    <div class="eyebrow">${esc(ev.block)} &middot; ${esc(blk.title)} &middot; ${esc(blk.media)}</div>
    <h1>${code}</h1>
    <div class="sub">${esc(ev.focus)}</div>
  </header>

  <nav class="ev-stepper" aria-label="Events in ${esc(ev.block)}">
    ${blk.events.map((e, i) => `<a href="?e=${e}" class="ev-stop${e === code ? " cur" : ""}${i < idx ? " done" : ""}"${e === code ? ' aria-current="page"' : ""}><span class="ev-stop-dot"></span><span class="ev-stop-c">${e.slice(-2)}</span>${e === blk.eob ? '<span class="ev-stop-eob">EOB</span>' : ""}</a>`).join('<span class="ev-stop-line"></span>')}
  </nav>

  <section class="ev-card ev-day">
    <h2 class="ev-h">Your sim period</h2>
    <div class="ev-day-bar" role="img" aria-label="Brief 0.5 hours, simulator ${hx} hours, debrief 0.5 hours">
      <span class="seg seg-b" style="flex:0.5"><b>Brief</b> 0.5</span>
      <span class="seg seg-s" style="flex:${hx}"><b>${esc(blk.media)}</b> ${hx}</span>
      <span class="seg seg-d" style="flex:0.5"><b>Debrief</b> 0.5</span>
    </div>
    <p class="ev-fine">Hours. Sim length is the block&rsquo;s average per event (H/X, p. IV-5); brief and debrief are the scheduled times for a simulator/UTD event (p. xv). ${idx < 3 ? "FAM2101–2103 are scheduled one per day." : "At least one hour between this debrief and the brief for another dual or sim event (p. I-8)."}</p>
  </section>

  <section class="ev-card">
    <h2 class="ev-h">Discuss items <span class="ev-h-s">come ready to talk through each one</span></h2>
    <ul class="ev-discuss">${ev.discuss.map(d => {
      const onList = (ev.eps || []).some(e => e.t.toLowerCase() === d.toLowerCase());
      const r = onList ? "" : refsFor(REFS.eps, d);
      return `<li>${esc(d)}${r ? `<span class="ev-refs">${r}</span>` : ""}</li>`;
    }).join("")}</ul>
    <p class="ev-fine">The JPPT expects you to arrive with thorough knowledge of the event&rsquo;s discuss items and SSRs, plus procedural knowledge of every item in the block (p. I-6). Weak knowledge here can earn a Ready Room UNSAT (glossary, p. xx).</p>
  </section>

  ${ev.checklists ? `<section class="ev-card">
    <h2 class="ev-h">Checklists you&rsquo;ll run <span class="ev-h-s">required, in the JPPT&rsquo;s order</span></h2>
    ${route(ev.checklists)}
    <p class="ev-fine">Grouped by phase for readability; the list itself is the JPPT&rsquo;s (p. IV-5). Run them from the PCL with challenge&ndash;action&ndash;response wording from the Hollywood Script.</p>
  </section>` : ""}

  ${ev.eps && ev.eps.length ? `<section class="ev-card">
    <h2 class="ev-h">Emergencies required <span class="ev-h-s">tap a memory item to check your steps</span></h2>
    ${epGroups(ev.eps)}
    ${ev.plus ? `<p class="ev-plus"><b>Also on ${code}:</b> ${esc(ev.plus)}</p>` : ""}
    ${pelNote ? `<p class="ev-plus"><b>PEL / forced landing:</b> ${esc(blk.notes[3])} (p. IV-5)</p>` : ""}
  </section>` : ""}

  ${ev.ssr ? `<section class="ev-card ev-ssr">
    <h2 class="ev-h">Special syllabus requirement <span class="ev-h-s">one-time, ungraded demo</span></h2>
    <div class="ev-ssr-t">${esc(ev.ssr.t)}</div>
    ${ev.ssr.lead ? `<p class="ev-ssr-lead">${esc(ev.ssr.lead)}</p>` : ""}
    ${ev.ssr.items ? `<ol class="ev-ssr-list">${ev.ssr.items.map(i => `<li><label><input type="checkbox"> <span>${esc(i)}</span></label></li>`).join("")}</ol>
      <p class="ev-fine">Check them off as you touch each one, eyes closed. Nothing is saved.</p>` : ""}
  </section>` : ""}

  <section class="ev-card">
    <h2 class="ev-h">How it&rsquo;s graded <span class="ev-h-s">block MIF &middot; ${esc(ev.block)}</span></h2>
    <div class="ev-mif-intro">
      ${isEOB
        ? `<p><b>${code} is the end-of-block event.</b> To move past it you must meet or exceed MIF on every critical item, and on every optional item attempted, by the end of the block. Not every critical item has to be flown on this event if you already met MIF on it (glossary 13, p. xviii).</p>`
        : `<p>Every event in ${esc(ev.block)} is graded against the same block MIF, and it must be met by <a href="?e=${blk.eob}">${blk.eob}</a>, the end-of-block event. ${hotIds.size ? "Items highlighted below are on today&rsquo;s required list." : ""}</p>`}
      <ul class="ev-legend">
        <li><span class="pips"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip std"></span><span class="pip"></span></span> MIF number = proficiency level required. &ldquo;Standard&rdquo; equates to Good (G/4) (p. IX-1).</li>
        <li><b class="crit-mark">+</b> Critical item: required, and must reach MIF in this block (glossary 8).</li>
        <li><b>N</b> In the CTS column, the JPPT gives these no separate CTS entry. EPs are graded under Emergency Procedures (CTS 2): analyze correctly, critical action steps from memory, checklist when conditions permit, timely.</li>
        <li>Tap a numbered item for its full Course Training Standard.</li>
      </ul>
    </div>
    <div class="mif-head"><span>CTS</span><span>Item</span><span>MIF</span></div>
    <div class="mif">${blk.mif.map(m => mifRow(m, isHot(m))).join("")}</div>
  </section>

  ${(evRefs.length || blkRefs.length) ? `<section class="ev-card ev-tech">
    <h2 class="ev-h">From the wing &amp; squadron <span class="ev-h-s">summaries &mdash; read the source</span></h2>
    <ul class="ev-tips">${[...evRefs, ...blkRefs].map(r => `<li><span class="ev-badge ${r.kind === "TECHNIQUE" ? "b-tech" : "b-proc"}">${esc(r.kind)}</span> ${esc(r.t)} ${ref(r.src)}</li>`).join("")}</ul>
  </section>` : ""}

  <section class="ev-card ev-block">
    <h2 class="ev-h">About the ${esc(ev.block)} block</h2>
    <div class="ev-block-stats"><span><b>${blk.n}</b> events</span><span><b>${blk.h}</b> hrs</span><span><b>${blk.hx}</b> hrs / event</span><span>JPPT pp. ${esc(blk.pages)}</span></div>
    <h3 class="ev-h3">Prerequisites</h3>
    <ul class="ev-plain">${blk.pre.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <h3 class="ev-h3">Syllabus notes</h3>
    <ul class="ev-plain">${blk.notes.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
  </section>

  <nav class="ev-pager">
    ${prev ? `<a class="ev-pg" href="?e=${prev}"><span>&larr; Previous</span><b>${prev}</b></a>` : `<a class="ev-pg" href="syllabus.html"><span>&larr; Back to</span><b>Syllabus</b></a>`}
    ${next ? `<a class="ev-pg nx" href="?e=${next}"><span>Next &rarr;</span><b>${next}</b></a>` : `<a class="ev-pg nx" href="syllabus.html"><span>Next block &rarr;</span><b>Syllabus</b></a>`}
  </nav>

  <p class="note">Source: CNATRAINST 1542.166E (24 Apr 2026), Chapter IV and IX; memory-item steps from the T-6B EP &amp; Op Limits Key. PROCEDURE comes from the JPPT, PCL and directives; TECHNIQUE is squadron guidance. Check the R&amp;I binder &mdash; Read &amp; Initial notices may supersede any of this.</p>`;
})();
