// ============================================================
// JPPT EVENT PAGE — event.html?e=FAM2101
// Needs T6_EPS (data.js) and syllabus-data.js. Optional:
//   SYL_REFS   (syllabus-refs.js)   PCL / NFM page labels for the EPs
//   SYL_TOPICS (syllabus-topics.js) the write-ups behind each discuss
//              item and graded item, with SYL_TOPIC_OF (item → topic
//              ids) and SYL_TOPIC_EP (topic → memory item id)
// ============================================================
(function () {
  const root = document.getElementById("ev-root");
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const REFS = typeof SYL_REFS !== "undefined" ? SYL_REFS : { eps: {} };
  const TOPICS = typeof SYL_TOPICS !== "undefined" ? SYL_TOPICS : {};
  const TOPIC_OF = typeof SYL_TOPIC_OF !== "undefined" ? SYL_TOPIC_OF : {};
  const TOPIC_EP = typeof SYL_TOPIC_EP !== "undefined" ? SYL_TOPIC_EP : {};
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
  const refsFor = name => {
    const r = REFS.eps && REFS.eps[name];
    if (!r) return "";
    return [r.pcl && ref("PCL " + r.pcl), r.nfm && ref("NFM " + r.nfm)].filter(Boolean).join("");
  };
  const stepText = l => l.action ? `${l.item} – ${l.action}` : l.item;
  // nwc-data.js needs epKeyText (ground/data.js); define it if that file isn't loaded
  if (typeof window.epKeyText !== "function") window.epKeyText = l => l.type === "step" ? stepText(l) : l.text;
  const HAS_NWC = typeof T6_NWC !== "undefined" && typeof nwcList === "function";
  // the key's steps for a graded EP, with its NWCs in a nested dropdown
  function epKeyHTML(ep) {
    const d = HAS_NWC ? (T6_NWC[ep.id] || {}) : {};
    const list = HAS_NWC ? nwcList(ep) : [];
    let nwc = "", last = null;
    list.forEach(it => {
      if (it.after !== last) { nwc += `<div class="nwc-after">${it.after ? "After " + esc(it.after) : "Before the corrective action"}</div>`; last = it.after; }
      nwc += nwcItemHTML(it);
    });
    return `<div class="mif-key">
      <div class="mif-key-h">Memory item &middot; ${esc(ep.title)}</div>
      ${d.ind ? `<p class="mif-key-ind"><b>Indications:</b> ${esc(d.ind)}</p>` : ""}
      ${d.front && d.front.length ? `<ul class="mif-key-front">${d.front.map(f => `<li>${esc(f)}</li>`).join("")}</ul>` : ""}
      <div class="ev-steps">${epSteps(ep)}</div>
      ${nwc ? `<details class="mif-nwc"><summary>Notes, warnings &amp; cautions <span class="mif-nwc-n">${esc(nwcTally(ep))}</span>${chev}</summary><div class="mif-nwc-body">${nwc}<p class="mif-nwc-hint">Know the gist; only the starred steps are word for word.</p></div></details>` : ""}
    </div>`;
  }
  function epSteps(ep) {
    return ep.lines.map(l => l.type === "step"
      ? `<div class="ev-step${l.sub ? " sub" : ""}"><span class="ev-step-n">${l.sub ? "" : "*"}${l.n}.</span><span>${esc(stepText(l))}</span></div>`
      : `<div class="ev-step if">${esc(l.text)}</div>`).join("");
  }
  const topicIds = name => [].concat(TOPIC_OF[name] || []);
  // the write-up for one or more topics
  function topicHTML(ids) {
    return ids.map(id => TOPICS[id]).filter(Boolean).map(tp => `
      <div class="tp">
        ${ids.length > 1 ? `<div class="tp-t">${esc(tp.t)}</div>` : ""}
        ${tp.what ? `<p class="tp-what">${esc(tp.what)}</p>` : ""}
        ${tp.rec ? `<div class="tp-sub">How to recognize it</div><ul class="tp-know">${tp.rec.map(k => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
        ${tp.do ? `<div class="tp-sub">What to do <span>PROCEDURE${tp.doRef ? " &middot; " + esc(tp.doRef) : ""}</span></div><ol class="tp-do">${tp.do.map(k => `<li>${esc(k)}</li>`).join("")}</ol>` : ""}
        ${tp.know && tp.know.length ? `${tp.rec || tp.do ? '<div class="tp-sub">Also know</div>' : ""}<ul class="tp-know">${tp.know.map(k => `<li>${esc(k)}</li>`).join("")}</ul>` : ""}
        ${tp.src ? `<div class="tp-src">${esc(tp.src)}</div>` : ""}
      </div>`).join("");
  }
  // the memory item a topic is run with, if any
  const epFor = ids => { for (const id of ids) if (TOPIC_EP[id] && EPS[TOPIC_EP[id]]) return EPS[TOPIC_EP[id]]; return null; };
  const drillLink = ep => `<a class="ev-drill" href="ep-drill.html?ep=${ep.id}&amp;from=${code}">Write out ${esc(ep.short || ep.title)} &rarr;</a>`;
  const chev = '<span class="dd-chev" aria-hidden="true"></span>';

  // ---------- emergencies (cards with the key's steps) ----------
  const epId = item => "ep-" + (ev.eps || []).indexOf(item);
  function epCard(item) {
    const ep = item.ep && EPS[item.ep];
    const refs = refsFor(item.t);
    const r = REFS.eps && REFS.eps[item.t], note = r && r.note ? `<p class="ev-ep-note">${esc(r.note)}</p>` : "";
    if (!ep) {
      return `<div class="ev-ep" id="${epId(item)}"><div class="ev-ep-top"><span class="ev-ep-t">${esc(item.t)}</span><span class="ev-badge b-check">Checklist EP</span></div>${note}${refs ? `<div class="ev-refs">${refs}</div>` : ""}</div>`;
    }
    const via = ep.title.toUpperCase() !== item.t.toUpperCase() ? `<div class="ev-ep-via">Memory item: ${esc(ep.title)}</div>` : "";
    return `<details class="ev-ep has-steps" id="${epId(item)}">
      <summary><div class="ev-ep-top"><span class="ev-ep-t">${esc(item.t)}</span><span class="ev-badge b-cami">Memory item</span></div>${via}</summary>
      ${note}<div class="ev-steps">${epSteps(ep)}</div>
      <div class="ev-ep-foot">${refs}<a class="ev-drill" href="ep-drill.html?ep=${ep.id}&amp;from=${code}">Write it out &rarr;</a></div>
    </details>`;
  }
  const EP_PH = { ground: "Ground emergencies", takeoff: "On the runway", air: "In-flight emergencies" };
  function epGroups(eps) {
    return Object.entries(EP_PH).map(([k, h]) => {
      const list = eps.filter(e => e.ph === k);
      if (!list.length) return "";
      return `<div class="ev-epg"><div class="ev-epg-h">${h}</div><div class="ev-eps">${list.map(epCard).join("")}</div></div>`;
    }).join("");
  }

  // ---------- discuss items: each opens to its write-up ----------
  function discussItem(d) {
    const ids = topicIds(d), body = topicHTML(ids), ep = epFor(ids);
    const tag = ep ? '<span class="ev-badge b-cami">Memory item</span>' : "";
    if (!body && !ep) return `<li class="dd dd-empty"><div class="dd-sum"><span class="dd-t">${esc(d)}</span></div></li>`;
    return `<li><details class="dd">
      <summary class="dd-sum"><span class="dd-t">${esc(d)}</span>${tag}${chev}</summary>
      <div class="dd-body">${body}${ep ? `<div class="dd-foot">${drillLink(ep)}</div>` : ""}</div>
    </details></li>`;
  }

  // ---------- graded items: every row opens ----------
  function mifRow(m, hot) {
    const pips = [1, 2, 3, 4, 5].map(g => `<span class="pip${g <= m.g ? " on" : ""}${g === 4 ? " std" : ""}"></span>`).join("");
    const row = `<div class="mif-row${hot ? " hot" : ""}${m.c ? " crit" : ""}">
      <span class="mif-ref">${m.r}</span>
      <span class="mif-i">${esc(m.i)}</span>
      <span class="mif-g" aria-label="MIF ${m.g}${m.c ? ", critical" : ""}"><span class="pips">${pips}</span><b>${m.g}${m.c ? "+" : ""}</b></span>
      ${chev}
    </div>`;
    const cts = SYL_CTS[m.r];
    const ids = topicIds(m.i);
    const ep = (m.ep && EPS[m.ep]) || epFor(ids);
    let body = "";
    if (cts) {
      body = `<div class="cts-body"><div class="cts-col"><div class="cts-h">Behavior</div><ul>${cts.beh.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div class="cts-col"><div class="cts-h">Standards</div><ul>${cts.std.map(b => `<li>${esc(b)}</li>`).join("")}</ul></div>
        <div class="cts-p">Course Training Standard ${m.r} &middot; JPPT p. ${cts.p}</div></div>`;
    } else {
      const grade = m.r === "N"
        ? `<p class="mif-how">Graded as an emergency procedure: analyze the situation correctly, recite or perform the critical action steps from memory, use the checklist when conditions permit, and finish in a timely manner (CTS 2, p. IX-2).</p>`
        : "";
      body = `<div class="dd-body">${m.r === "N" ? (ep ? epKeyHTML(ep) : `<p class="mif-nokey">No memory (starred) steps on the T-6B EP key: this one is run from the PCL.</p>`) : ""}${topicHTML(ids)}${grade}${ep ? `<div class="dd-foot">${drillLink(ep)}</div>` : ""}</div>`;
    }
    return `<details class="mif-dd"><summary>${row}</summary>${body}</details>`;
  }
  // an EP with an explicit MIF item (m) highlights only that row; otherwise
  // every row run with the same memory item
  const hotIds = new Set((ev.eps || []).filter(e => !e.m).map(e => e.ep).filter(Boolean));
  const hotMif = new Set((ev.eps || []).map(e => e.m).filter(Boolean));
  const isHot = m => (m.ep && hotIds.has(m.ep)) || hotMif.has(m.i);

  // ---------- how the sim flows ----------
  const FLOW = typeof SYL_FLOW !== "undefined" ? SYL_FLOW[code] : null;
  const PLAN = typeof SYL_PLAN !== "undefined" ? SYL_PLAN[ev.block] : null;
  const CL_STEP = {
    "Before exterior inspection": "start", "Cockpit": "start", "Engine start (auto)": "start",
    "Before taxi": "taxi", "Taxi": "taxi", "Overspeed governor check": "taxi", "Before takeoff": "taxi",
    "Lineup check": "takeoff", "After takeoff": "climb", "Climb (passing 10,000 feet)": "climb", "Operations check": "climb",
    "Descent": "land", "Before landing": "land", "After landing": "land", "Engine shutdown": "land",
  };
  const CL_ORDER = Object.keys(CL_STEP);
  const CL_MEM = new Set(["Lineup check", "After takeoff", "Operations check", "Before landing"]);
  function flowHTML() {
    if (!FLOW) return "";
    const full = FLOW.cl === "full", cl = ev.checklists || { req: [], opt: [] };
    const clFor = k => [...cl.req.map(c => ({ c })), ...(cl.opt || []).map(c => ({ c, opt: true }))].filter(x => CL_STEP[x.c] === k).sort((a, b) => CL_ORDER.indexOf(a.c) - CL_ORDER.indexOf(b.c));
    const chips = list => list.length ? `<ul class="fl-cl">${list.map(x => `<li class="${x.opt ? "opt" : ""}">${esc(x.c)}${CL_MEM.has(x.c) ? '<span class="fl-mem">memory</span>' : ""}${x.opt ? '<span class="fl-opt">optional</span>' : ""}</li>`).join("")}</ul>` : "";
    const stepOf = e => (FLOW.at && FLOW.at[e.t]) || { ground: "start", takeoff: "takeoff", air: "area" }[e.ph];
    const epsFor = k => {
      const list = (ev.eps || []).filter(e => stepOf(e) === k);
      return list.length ? `<div class="fl-eps">${list.map(e => `<a class="fl-ep" href="#${epId(e)}">${esc(e.t)}</a>`).join("")}</div>` : "";
    };
    const steps = [];
    const add = (k, t, tm, body) => steps.push({ k, t, tm, body });
    add("brief", "Brief", "0.5 hr", `<p>Go through the ${ev.discuss.length} discuss items with your IP.${FLOW.briefNote ? " " + esc(FLOW.briefNote) : ""}</p>`);
    add("start", full ? "Strap in and start" : "Strap in and get airborne",
      "", `<p>${FLOW.strap ? "Full strap-in with all your flight gear. It&rsquo;s required on FAM2101–2103 so you get the practice." : "Full strap-in is not required on this event."}${FLOW.ext ? " Run the Before Exterior Inspection first; it&rsquo;s done on FAM2101 only." : ""}${full
        ? " Full checklists from Cockpit on. Before the Cockpit checklist: pins check, battery on, cancel Master Warning and Caution, ICS check."
        : " Run the Simulator Abbreviated Checklist to get airborne quickly, because there are so many EPs to cover."}</p>${chips(clFor("start"))}${epsFor("start")}${ev.ssr && !ev.ssr.items ? `<p class="fl-ssr">SSR: ${esc(ev.ssr.t)}</p>` : ""}`);
    if (full) add("taxi", "Taxi", "", chips(clFor("taxi")));
    add("takeoff", `Takeoff${PLAN ? " &middot; " + esc(PLAN.to) : ""}`, "", chips(clFor("takeoff")) + epsFor("takeoff"));
    if (full) add("climb", `Climb out${PLAN ? " to the " + esc(PLAN.area) : ""}`, "", chips(clFor("climb")));
    const air = epsFor("area");
    if (air) add("area", `In the ${PLAN ? esc(PLAN.area) : "area"}`, "", `<p>The IP gives these emergencies${PLAN ? `, staying within ${esc(PLAN.alt)}` : ""}.${FLOW.cl === "abbrev" ? " An EP that ends in a PEL or forced landing is complete when you say &ldquo;PEL &ndash; Execute&rdquo; or &ldquo;Forced Landing &ndash; Execute.&rdquo;" : ""}</p>${air}`);
    if (full) add("land", "Return and land", "", chips(clFor("land")));
    add("out", "Leaving the sim", "", `<p>Before Leaving Aircraft isn&rsquo;t run in the sim. Stow your fittings, O2 hose and comm cord, take every piece of gear, and do the pins check before you leave.</p>`);
    add("debrief", "Debrief", "0.5 hr", "");
    return `<section class="ev-card ev-flow">
    <h2 class="ev-h">How the sim flows <span class="ev-h-s">${esc(blk.media)} &middot; ${hx} hr</span></h2>
    ${PLAN ? `<div class="fl-plan"><span><b>Takeoff</b> ${esc(PLAN.to)}</span><span><b>Area</b> ${esc(PLAN.area)}</span><span><b>Altitude</b> ${esc(PLAN.alt)}</span><span><b>Device</b> ${esc(PLAN.device)}</span></div>` : ""}
    <ol class="fl">${steps.map(st => `<li class="fl-step fl-${st.k}"><div class="fl-head"><span class="fl-t">${st.t}</span>${st.tm ? `<span class="fl-tm">${st.tm}</span>` : ""}</div>${st.body ? `<div class="fl-body">${st.body}</div>` : ""}</li>`).join("")}</ol>
    <p class="ev-fine">The plan, strap-in and checklist rules come from the VT-6 sim briefing guide for ${code}; the checklist order is the PCL&rsquo;s, and the four memory checklists are per FTI &sect;401. EPs sit where they happen in flight: the IP picks the order and timing. Sim length is the block average (JPPT p. IV-5); brief and debrief times are p. xv. ${idx < 3 ? "FAM2101–2103 are one per day." : "At least one hour between this debrief and the brief for another dual or sim event (p. I-8)."}</p>
  </section>`;
  }
  const extras = FLOW && FLOW.extras ? FLOW.extras.filter(id => TOPICS[id]) : [];
  const extraItem = id => `<li><details class="dd"><summary class="dd-sum"><span class="dd-t">${esc(TOPICS[id].t)}</span>${chev}</summary><div class="dd-body">${topicHTML([id])}</div></details></li>`;

  // fallback for events without flow data: the time bar and checklist chips
  const dayHTML = () => `
  <section class="ev-card ev-day">
    <h2 class="ev-h">Your sim period</h2>
    <div class="ev-day-bar" role="img" aria-label="Brief 0.5 hours, simulator ${hx} hours, debrief 0.5 hours">
      <span class="seg seg-b" style="flex:0.5"><b>Brief</b> 0.5</span>
      <span class="seg seg-s" style="flex:${hx}"><b>${esc(blk.media)}</b> ${hx}</span>
      <span class="seg seg-d" style="flex:0.5"><b>Debrief</b> 0.5</span>
    </div>
    <p class="ev-fine">Hours. Sim length is the block&rsquo;s average per event (H/X, p. IV-5); brief and debrief are the scheduled times for a simulator/UTD event (p. xv). ${idx < 3 ? "FAM2101–2103 are scheduled one per day." : "At least one hour between this debrief and the brief for another dual or sim event (p. I-8)."}</p>
    ${clList}
  </section>`;

  // ---------- page ----------
  const prev = blk.events[idx - 1], next = blk.events[idx + 1];
  const hx = blk.hx;
  const pelNote = ev.block === "FAM21" && ((ev.eps || []).some(e => e.ep === "pel" || e.ep === "forced-landing") || ev.discuss.some(d => /forced landing|PEL\)/i.test(d)));
  const cl = ev.checklists;
  let cln = 0;
  const clList = cl ? `<div class="ev-cl-line">
      <div class="ev-cl-h">Checklists required <span>JPPT p. IV-5</span></div>
      <ol class="ev-chips">${cl.req.map(c => `<li><b>${++cln}</b>${esc(c)}</li>`).join("")}${(cl.opt || []).map(c => `<li class="opt"><b>opt</b>${esc(c)}</li>`).join("")}</ol>
      <p class="ev-fine">Optional items are time permitting. Run them from the PCL (N-2 to N-16), with challenge&ndash;action&ndash;response wording from the Hollywood Script.</p>
    </div>` : "";

  const CARDS = typeof SYL_CARDS !== "undefined" ? SYL_CARDS : {};
  const decks = [
    { name: code, cards: CARDS[code] || [] },
  ].filter(d => d.cards.length);

  root.innerHTML = `
  <header class="page-head ev-head">
    <div class="eyebrow">${esc(ev.block)} &middot; ${esc(blk.title)} &middot; ${esc(blk.media)}</div>
    <h1>${code}</h1>
    <div class="sub">${esc(ev.focus)}</div>
  </header>

  <nav class="ev-stepper" aria-label="Events in ${esc(ev.block)}">
    ${blk.events.map((e, i) => `<a href="?e=${e}" class="ev-stop${e === code ? " cur" : ""}${i < idx ? " done" : ""}"${e === code ? ' aria-current="page"' : ""}><span class="ev-stop-dot"></span><span class="ev-stop-c">${e.slice(-2)}</span>${e === blk.eob ? '<span class="ev-stop-eob">EOB</span>' : ""}</a>`).join('<span class="ev-stop-line"></span>')}
  </nav>

  ${FLOW ? flowHTML() : dayHTML()}

  <section class="ev-card">
    <h2 class="ev-h">Discuss items <span class="ev-h-s">tap one for what you need to know</span></h2>
    <ul class="dd-list">${ev.discuss.map(discussItem).join("")}</ul>
    ${extras.length || (FLOW && FLOW.videos) ? `<h3 class="ev-h3">Also on the briefing guide</h3>
    ${extras.length ? `<ul class="dd-list">${extras.map(extraItem).join("")}</ul>` : ""}
    ${FLOW && FLOW.videos ? `<p class="ev-videos"><b>EICAS videos to review:</b> ${FLOW.videos.map(esc).join(" &middot; ")}</p>` : ""}` : ""}
    <p class="ev-fine">The JPPT expects you to arrive with thorough knowledge of the event&rsquo;s discuss items and SSRs, plus procedural knowledge of every item in the block (p. I-6). Weak knowledge here can earn a Ready Room UNSAT (glossary, p. xx). The write-ups are summaries in our own words, with the source pages to read.</p>
  </section>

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
        : `<p>Every event in ${esc(ev.block)} is graded against the same block MIF, and it must be met by <a href="?e=${blk.eob}">${blk.eob}</a>, the end-of-block event. ${hotIds.size || hotMif.size ? "Highlighted items are on today&rsquo;s required list." : ""}</p>`}
      <ul class="ev-legend">
        <li><span class="pips"><span class="pip on"></span><span class="pip on"></span><span class="pip on"></span><span class="pip std"></span><span class="pip"></span></span> MIF number = proficiency level required. &ldquo;Standard&rdquo; equates to Good (G/4) (p. IX-1).</li>
        <li><b class="crit-mark">+</b> Critical item: required, and must reach MIF in this block (glossary 8).</li>
        <li><b>N</b> No separate CTS entry in the JPPT; these EPs are graded under Emergency Procedures (CTS 2).</li>
        <li>Tap any item for what it covers and how it&rsquo;s graded.</li>
      </ul>
      ${blk.quiz ? `<div class="study-line"><span class="study-h">Study tools</span><a class="study-link" href="block-quiz.html?b=${esc(ev.block)}"><svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>Practice quiz <span>multiple choice on every item below</span></a></div>` : ""}
    </div>
    <div class="mif-head"><span>CTS</span><span>Item</span><span>MIF</span><span></span></div>
    <div class="mif">${blk.mif.map(m => mifRow(m, isHot(m))).join("")}</div>
  </section>

  <section class="ev-card ev-block">
    <h2 class="ev-h">About the ${esc(ev.block)} block</h2>
    <div class="ev-block-stats"><span><b>${blk.n}</b> events</span><span><b>${blk.h}</b> hrs</span><span><b>${blk.hx}</b> hrs / event</span><span>JPPT pp. ${esc(blk.pages)}</span></div>
    <h3 class="ev-h3">Prerequisites</h3>
    <ul class="ev-plain">${blk.pre.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
    <h3 class="ev-h3">Syllabus notes</h3>
    <ul class="ev-plain">${blk.notes.map(p => `<li>${esc(p)}</li>`).join("")}</ul>
  </section>

  ${decks.length ? `<section class="ev-card nc" id="notecards">
    <h2 class="ev-h">Notecards <span class="ev-h-s">${decks[0].cards.length} cards &middot; tap to flip</span></h2>
    ${decks.length > 1 ? `<div class="nc-tabs" role="tablist">${decks.map((d, i) => `<button type="button" role="tab" class="nc-tab" data-deck="${i}" aria-selected="${i === 0}">${esc(d.name)} <span>${d.cards.length}</span></button>`).join("")}</div>` : ""}
    <div class="nc-card" id="nc-card" role="button" tabindex="0" aria-label="Flip card">
      <div class="nc-inner" id="nc-inner">
        <div class="nc-face nc-front"><div class="nc-cat" id="nc-cat"></div><div class="nc-q" id="nc-q"></div><div class="nc-hint">Tap to flip</div></div>
        <div class="nc-face nc-back"><div class="nc-a" id="nc-a"></div><div class="nc-src" id="nc-src"></div></div>
      </div>
    </div>
    <div class="nc-controls">
      <button class="btn small" type="button" id="nc-prev" aria-label="Previous card">&larr;</button>
      <span class="nc-count" id="nc-count"></span>
      <button class="btn small" type="button" id="nc-next" aria-label="Next card">&rarr;</button>
      <button class="btn small" type="button" id="nc-shuffle">Shuffle</button>
    </div>
    <p class="ev-fine">Space or Enter flips, arrow keys move; on a phone, swipe. The deck covers this event&rsquo;s discuss items and SSR.</p>
  </section>` : ""}

  <nav class="ev-pager">
    ${prev ? `<a class="ev-pg" href="?e=${prev}"><span>&larr; Previous</span><b>${prev}</b></a>` : `<a class="ev-pg" href="syllabus.html"><span>&larr; Back to</span><b>Syllabus</b></a>`}
    ${next ? `<a class="ev-pg nx" href="?e=${next}"><span>Next &rarr;</span><b>${next}</b></a>` : `<a class="ev-pg nx" href="syllabus.html"><span>Next block &rarr;</span><b>Syllabus</b></a>`}
  </nav>

  <p class="note">Source: CNATRAINST 1542.166E (24 Apr 2026), Chapters IV and IX; memory-item steps from the T-6B EP &amp; Op Limits Key; write-ups summarize the NFM, PCL and FTI. Check the R&amp;I binder &mdash; Read &amp; Initial notices may supersede any of this.</p>`;

  // EP chips in the flow open the matching card
  document.querySelectorAll(".fl-ep").forEach(a => a.addEventListener("click", () => {
    const el = document.querySelector(a.getAttribute("href"));
    if (el && el.tagName === "DETAILS") el.open = true;
  }));

  // Going to the EP drill: remember which dropdowns were open and where the
  // page was scrolled, so coming back puts you right where you left off
  // (covers browsers that reload the page instead of restoring it).
  const RET = "ev-return";
  const allDetails = () => [...document.querySelectorAll("#main details")];
  document.querySelectorAll(".ev-drill").forEach(a => a.addEventListener("click", () => {
    try {
      const open = allDetails().map((d, i) => d.open ? i : -1).filter(i => i >= 0);
      sessionStorage.setItem(RET, JSON.stringify({ code, open, y: window.scrollY }));
    } catch (e) {}
  }));
  try {
    const r = JSON.parse(sessionStorage.getItem(RET) || "null");
    sessionStorage.removeItem(RET);
    if (r && r.code === code) {
      const ds = allDetails();
      r.open.forEach(i => { if (ds[i]) ds[i].open = true; });
      if ("scrollRestoration" in history) history.scrollRestoration = "manual";
      requestAnimationFrame(() => window.scrollTo(0, r.y));
    }
  } catch (e) {}
  // Restored from the back/forward cache: already where we left it.
  window.addEventListener("pageshow", e => { if (e.persisted) try { sessionStorage.removeItem(RET); } catch (x) {} });

  // ---------- notecards ----------
  if (decks.length) {
    const $ = id => document.getElementById(id);
    let deck = 0, order = [], pos = 0;
    const cur = () => decks[deck].cards[order[pos]];
    const flip = to => $("nc-inner").classList.toggle("flipped", to);
    function show() {
      const c = cur(), inner = $("nc-inner");
      // Snap back to the front with no animation before swapping text,
      // so the next card's answer never shows mid-turn.
      if (inner.classList.contains("flipped")) {
        inner.style.transition = "none";
        inner.classList.remove("flipped");
        void inner.offsetWidth;
        inner.style.transition = "";
      }
      $("nc-cat").textContent = c.c;
      $("nc-q").textContent = c.q;
      $("nc-a").textContent = c.a;
      $("nc-src").textContent = c.s;
      $("nc-count").textContent = `${pos + 1} / ${order.length}`;
    }
    function load(i, shuffle) {
      deck = i;
      order = decks[i].cards.map((_, k) => k);
      if (shuffle) for (let k = order.length - 1; k > 0; k--) { const j = Math.floor(Math.random() * (k + 1)); [order[k], order[j]] = [order[j], order[k]]; }
      pos = 0; show();
    }
    const move = d => { pos = (pos + d + order.length) % order.length; show(); };
    $("nc-card").addEventListener("click", () => flip(!$("nc-inner").classList.contains("flipped")));
    $("nc-card").addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); $("nc-card").click(); } });
    $("nc-prev").addEventListener("click", () => move(-1));
    $("nc-next").addEventListener("click", () => move(1));
    $("nc-shuffle").addEventListener("click", () => load(deck, true));
    document.querySelectorAll(".nc-tab").forEach(t => t.addEventListener("click", () => {
      document.querySelectorAll(".nc-tab").forEach(x => x.setAttribute("aria-selected", x === t));
      load(+t.dataset.deck, false);
    }));
    document.addEventListener("keydown", e => {
      if (!$("notecards").contains(document.activeElement)) return;
      if (e.key === "ArrowRight") move(1); else if (e.key === "ArrowLeft") move(-1);
    });
    // swipe left/right on the card
    let x0 = null;
    $("nc-card").addEventListener("touchstart", e => { x0 = e.touches[0].clientX; }, { passive: true });
    $("nc-card").addEventListener("touchend", e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { e.preventDefault(); move(dx < 0 ? 1 : -1); }
    });
    load(0, false);
  }
})();
