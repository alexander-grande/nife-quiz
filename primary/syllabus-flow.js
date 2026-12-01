// ============================================================
// PRIMARY — "How the sim flows" for the syllabus event pages.
// From the VT-6 simulator event briefing guides (FAM 2101–2105,
// CNATRAINST 1542.166E), summarized and cited, not reproduced; the
// checklist order is the PCL's normal procedures. Memory checklists per
// FTI §401.
//   SYL_PLAN            planned route and device for the FAM21 sims
//   SYL_FLOW[event]     { strap, cl, ext, briefNote, at, extras, videos }
//     strap: true = full strap-in with all flight gear required
//     cl:    "full" = full checklists from Cockpit; "abbrev" = Simulator
//            Abbreviated Checklist
//     ext:   Before Exterior Inspection is run (FAM2101 only)
//     at:    { EP name → flow step } for EPs that belong to a different
//            step than their ph group (e.g. engine failure after takeoff)
//     extras: topic ids the briefing guide adds to the brief
//     videos: EICAS videos the briefing guide lists
// ============================================================
const SYL_PLAN = {
  FAM21: { to: "KNSE, Runway 05", area: "North MOA", alt: "MOA limits", device: "UTD or OFT", src: "VT-6 FAM21 sim briefing guides" },
};

const SYL_FLOW = {
  FAM2101: {
    strap: true, cl: "full", ext: true,
    extras: ["checklist-study"],
    videos: ["Normal start on external power", "Normal start on battery power"],
  },
  FAM2102: {
    strap: true, cl: "full",
    extras: ["start-notes"],
    videos: ["Normal start (external power)", "Normal start (battery power)", "No start", "Hung start", "Hot start", "Loss of START READY"],
  },
  FAM2103: {
    strap: true, cl: "abbrev",
    at: { "Engine failure immediately after takeoff": "takeoff" },
    extras: ["abort-braking"],
    videos: ["Engine flameout", "Engine seizure", "Uncommanded power change", "Uncommanded prop feather"],
  },
  FAM2104: {
    strap: false, cl: "abbrev",
    briefNote: "If time runs short, the discuss items can be finished during the event or in the debrief.",
  },
  FAM2105: {
    strap: false, cl: "abbrev",
    extras: ["ejection-mindset"],
  },
};
