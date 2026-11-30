// ============================================================
// JPPT SYLLABUS MAP — renders the course route from syllabus-data.js.
// Tap a block to open its card; ready blocks link to event pages.
// ============================================================
(function () {
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const KIND = {
    sim: "Simulator", flight: "Flight", check: "Check flight", solo: "Solo", class: "Academics / exam",
  };
  let uid = 0;
  const PENCIL = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>';

  // ---- facts + legend ----
  $("syl-facts").innerHTML = SYL_FACTS.map(f =>
    `<div class="syl-fact"><div class="syl-fact-v">${f.v}<span>${f.u}</span></div><div class="syl-fact-l">${esc(f.l)}</div><div class="syl-fact-p">JPPT p. ${f.p}</div></div>`).join("");
  $("syl-legend").innerHTML = Object.entries(KIND).map(([k, l]) =>
    `<span class="syl-leg"><span class="syl-mk mk-${k}" aria-hidden="true"></span>${l}</span>`).join("");

  // ---- one node ----
  function node(n) {
    const id = "syl-n" + (++uid);
    const meta = [n.m, n.n ? n.n + (n.n > 1 ? " events" : " event") : "", n.h ? n.h + " hrs" : ""].filter(Boolean).join(" · ");
    const media = SYL_MEDIA[n.m] ? `<div class="syl-d-row"><span>Media</span><span><b>${esc(n.m)}</b> — ${esc(SYL_MEDIA[n.m])}</span></div>` : "";
    let events = "";
    if (n.ready && SYL_BLOCKS[n.b]) {
      const blk = SYL_BLOCKS[n.b];
      events = `<div class="syl-d-events">${blk.events.map((e, i) => {
        const ev = SYL_EVENTS[e];
        return `<a class="syl-ev" href="event.html?e=${e}"><span class="syl-ev-code">${e}</span><span class="syl-ev-t">${esc(ev ? ev.focus : "")}</span>${e === blk.eob ? '<span class="syl-eob">EOB</span>' : ""}<span class="syl-ev-go" aria-hidden="true">&rarr;</span></a>`;
      }).join("")}</div>${blk.quiz ? `<div class="study-line"><span class="study-h">Study tools</span><a class="study-link" href="block-quiz.html?b=${n.b}">${PENCIL}Practice quiz <span>multiple choice on every graded item</span></a></div>` : ""}`;
    }
    return `<li class="syl-node k-${n.k}${n.ready ? " is-ready" : ""}">
      <button class="syl-btn" type="button" aria-expanded="false" aria-controls="${id}">
        <span class="syl-mk mk-${n.k}" aria-hidden="true"></span>
        <span class="syl-main">
          <span class="syl-code">${esc(n.ev)}</span>
          <span class="syl-title">${esc(n.t)}</span>
        </span>
        <span class="syl-meta">${esc(meta)}${n.ready ? '<span class="syl-ready-tag">Event pages</span>' : ""}</span>
        <span class="syl-chev" aria-hidden="true"></span>
      </button>
      <div class="syl-drawer" id="${id}"><div class="syl-drawer-in"><div class="syl-detail">
        ${media}
        <div class="syl-d-row"><span>Block</span><span><b>${esc(n.b)}</b> — ${esc(KIND[n.k])}</span></div>
        ${n.pre ? `<div class="syl-d-row"><span>Prereqs</span><span>${esc(n.pre)}</span></div>` : ""}
        <div class="syl-d-row"><span>JPPT</span><span>p. ${esc(n.p)}</span></div>
        ${events || (n.k === "class" ? "" : '<p class="syl-soon">Event pages for this block are coming.</p>')}
      </div></div></div>
    </li>`;
  }
  const list = nodes => `<ol class="syl-list">${nodes.map(node).join("")}</ol>`;

  $("syl-ground").innerHTML = list(SYL_GROUND);
  $("syl-fam").innerHTML = SYL_FAM.map(g =>
    `<section class="syl-group"><h2 class="syl-group-h">${esc(g.g)}</h2>${g.note ? `<p class="syl-group-s">${esc(g.note)}</p>` : ""}${list(g.nodes)}</section>`).join("");
  $("syl-night").innerHTML = `<div class="syl-night-h">Night</div>${list(SYL_NIGHT)}`;
  $("syl-tabs").innerHTML = SYL_TRACKS.map((t, i) =>
    `<button type="button" role="tab" class="syl-tab" id="tab-${t.id}" aria-controls="trk-${t.id}" aria-selected="${i === 0}">${esc(t.name)}</button>`).join("");
  $("syl-tracks").innerHTML = SYL_TRACKS.map((t, i) =>
    `<section class="syl-track${i === 0 ? " on" : ""}" id="trk-${t.id}" role="tabpanel" aria-labelledby="tab-${t.id}"><h2 class="syl-track-h">${esc(t.name)}</h2>${list(t.nodes)}</section>`).join("");
  $("syl-end").innerHTML = `<section class="syl-group"><h2 class="syl-group-h">Checkout</h2><p class="syl-group-s">After F4290, N4102 and I4490.</p>${list([SYL_END])}</section>`;

  // ---- interactions ----
  document.addEventListener("click", e => {
    const btn = e.target.closest(".syl-btn");
    if (btn) {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", open);
      btn.closest(".syl-node").classList.toggle("open", open);
      return;
    }
    const tab = e.target.closest(".syl-tab");
    if (tab) {
      document.querySelectorAll(".syl-tab").forEach(t => t.setAttribute("aria-selected", t === tab));
      document.querySelectorAll(".syl-track").forEach(s => s.classList.toggle("on", s.id === tab.getAttribute("aria-controls")));
    }
  });

  // open the first ready block so the way in is obvious
  const first = document.querySelector(".syl-node.is-ready .syl-btn");
  if (first) first.click();

  // nodes ease in as they scroll into view
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -40px 0px" });
    document.querySelectorAll(".syl-node, .syl-group-h").forEach(el => { el.classList.add("reveal"); io.observe(el); });
  }
})();
