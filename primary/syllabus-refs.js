// ============================================================
// PRIMARY — page references for the syllabus event pages.
// Printed page labels from the local source documents:
//   PCL  = T-6B Pocket Checklist A1-T6BAA-FCL-100 (Change 2, Aug 2023)
//   NFM  = T-6B NATOPS Flight Manual A1-T6BAA-NFM-100
//   Hollywood = COMTRAWINGFIVEINST 3710.17D (page numbers)
// Local TW-5 and VT-6 documents (Hollywood Script, FWOP, VT-6 SOP,
// VT-6 Standards) are cited and summarized only, never quoted.
//   checklists[name] / eps[name] → { pcl, nfm, hw, note }
//   events[event code or block] → [{ kind: "PROCEDURE" | "TECHNIQUE", t, src }]
// ============================================================
const SYL_REFS = {
  checklists: {
    "Before exterior inspection": { pcl: "N-2", nfm: "2-4" },
    "Full strap-in with all flight equipment": { pcl: "N-9", nfm: "2-12", hw: "p. 4–6" },
    "Cockpit": { pcl: "N-9", nfm: "2-12", hw: "p. 6–9" },
    "Engine start (auto)": { pcl: "N-10", nfm: "2-16", hw: "p. 10–12" },
    "Before taxi": { pcl: "N-11", nfm: "2-17", hw: "p. 12–18" },
    "Taxi": { pcl: "N-12", nfm: "2-19", hw: "p. 19" },
    "Overspeed governor check": { pcl: "N-12", nfm: "2-19", hw: "p. 19–20" },
    "Before takeoff": { pcl: "N-13", nfm: "2-21", hw: "p. 20–21" },
    "Lineup check": { pcl: "N-13", nfm: "2-21", hw: "p. 22–23" },
    "After takeoff": { pcl: "N-14", nfm: "2-22", hw: "p. 23–24" },
    "Climb (passing 10,000 feet)": { pcl: "N-14", nfm: "2-23", hw: "p. 25" },
    "Operations check": { pcl: "N-14", nfm: "2-23", hw: "p. 25" },
    "Descent": { pcl: "N-14", nfm: "2-23", hw: "p. 26" },
    "Before landing": { pcl: "N-14", nfm: "2-25", hw: "p. 28" },
    "After landing": { pcl: "N-15", nfm: "2-29", hw: "p. 30" },
    "Engine shutdown": { pcl: "N-16", nfm: "2-30", hw: "p. 31–32" },
  },
  eps: {
    // FAM2102
    "No start": { pcl: "EE-3", nfm: "3-4" },
    "Hung start": { pcl: "EE-3", nfm: "3-4" },
    "Hot start": { pcl: "EE-3", nfm: "3-4" },
    "Loss of start ready light during start sequence": { pcl: "EE-3", nfm: "3-4", note: "No PCL page of its own; NFM 3-4 lists it among the reasons to abort the start manually." },
    "Battery bus light during start": { pcl: "EE-3", nfm: "3-4", note: "No PCL page of its own; NFM 3-4 lists it among the reasons to abort the start manually." },
    "Fire on ground": { pcl: "EE-5", nfm: "3-4", note: "No PCL page by this name. Per NFM 3-4 (Fire Warning on Ground), when evidence of a fire exists during start or ground ops, perform Emergency Engine Shutdown on the Ground." },
    "Emergency engine shutdown": { pcl: "EE-5", nfm: "3-4" },
    "Emergency ground egress": { pcl: "EG-23", nfm: "3-5" },
    // FAM2103
    "Abort takeoff": { pcl: "EF-3", nfm: "3-5" },
    "Aircraft departs prepared surface": { pcl: "EE-5", nfm: "3-7", note: "No PCL page by this name. Per NFM 3-7, if it appears likely the aircraft will depart the prepared surface, execute Emergency Engine Shutdown on the Ground." },
    "Engine failure immediately after takeoff": { pcl: "EF-7", nfm: "3-7" },
    "Engine failure during flight": { pcl: "EE-25", nfm: "3-7" },
    "Immediate air-start": { pcl: "EE-21", nfm: "3-17" },
    "PMU NORM air-start": { pcl: "EE-27", nfm: "3-15" },
    "PMU OFF air-start": { pcl: "EE-29", nfm: "3-16" },
    "Un-commanded power changes/LOP": { pcl: "EE-7", nfm: "3-18" },
    "Un-commanded prop feather": { pcl: "EE-7", nfm: "3-18" },
    // FAM2104
    "Chip detector warning": { pcl: "EE-17", nfm: "3-23" },
    "Oil system malfunction or low oil pressure": { pcl: "EE-19", nfm: "3-23" },
    "Low fuel pressure": { pcl: "EC-3", nfm: "3-30" },
    "Hydraulic system malfunctions (hydraulic pump failure)": { pcl: "EA-3", nfm: "3-31" },
    "Landing gear emergency extension": { pcl: "EA-11", nfm: "3-52.1" },
    "OBOGS fail message": { pcl: "ED-3", nfm: "3-35", note: "The OBOGS FAIL MESSAGE checklist (ED-3) has no memory steps of its own; it leads into OBOGS Failure / Overtemp / Physiological Symptoms (ED-5), which does." },
    "Runaway trim": { pcl: "EG-9", nfm: "3-37" },
    "Precautionary emergency landing (PEL)": { pcl: "EE-23", nfm: "3-47" },
    "BFI": { pcl: "EB-11", nfm: "3-28" },
    // FAM2105
    "Smoke and fume elimination": { pcl: "ED-19", nfm: "3-21" },
    "Fire warning in flight": { pcl: "EE-11", nfm: "3-21" },
    "Forced landing": { pcl: "EE-33", nfm: "3-46" },
    "Controlled ejection": { pcl: "EG-25", nfm: "3-43" },
    "Eject": { pcl: "EG-27", nfm: "3-43" },
    "Immediate ejection": { pcl: "EG-27", nfm: "3-43" },
  },
  events: {
    FAM21: [
      { kind: "PROCEDURE", t: "Checklists are mandatory and run challenge–action–response with a hand on each item; four are done from memory. Only the asterisked EP steps are memorized, but know the rest of each procedure and the systems behind it.", src: "FTI §401, §403 (4-2)" },
      { kind: "PROCEDURE", t: "The UTD has no visual system; it is for procedures and instruments. Chair-fly before each sim.", src: "FTI §111 (1-12)" },
      { kind: "PROCEDURE", t: "Simulated EP actions are prefaced with “simulated,” and control changes hands only with a three-way exchange.", src: "FWOP §3.11 (3-4)" },
      { kind: "PROCEDURE", t: "Crews are responsible for the Hollywood Script; FWOP adds further checklist points.", src: "FWOP §3.16 (3-8)" },
      { kind: "PROCEDURE", t: "The quad-fold checklist is used on all syllabus events.", src: "VT-6 SOP §202 (2-1)" },
      { kind: "PROCEDURE", t: "Sims count as graded events for scheduling and crew rest (self-scheduled practice sims don’t). If you fail the first of two back-to-back sims, the second is recoded as a supervised practice (XX85).", src: "VT-6 SOP §104 (1-2), §301.d (3-1)" },
      { kind: "TECHNIQUE", t: "Memory items word for word. The checklist skills from these sims are expected to carry forward — keep reviewing the Hollywood Script and NFM Section II.", src: "VT-6 Standards p. 3, 5" },
      { kind: "TECHNIQUE", t: "“Discuss” means you lead the brief, using the FTI, NFM and FWOP. A suggested structure for briefing a system is on pp. 8–9.", src: "VT-6 Standards p. 6, 8–9" },
      { kind: "TECHNIQUE", t: "Send your IP a short plan message the day prior; chair-fly and study in groups.", src: "VT-6 Standards p. 7, 13" },
    ],
    FAM2101: [
      { kind: "PROCEDURE", t: "Strap-in order and common errors.", src: "FTI §405 (4-6)" },
      { kind: "PROCEDURE", t: "CRM and dual-concurrence rules, the challenge–action–response method, the memorized checklists, and the pin / strap-in / ICS check before the Cockpit checklist.", src: "Hollywood p. 4–5" },
      { kind: "PROCEDURE", t: "The Hollywood Script doesn’t cover Before Exterior Inspection — use PCL N-2 and NFM 2-4.", src: "Hollywood p. 3" },
      { kind: "PROCEDURE", t: "CRM skills and threat and error management; flight crew coordination.", src: "FTI §109 (1-7); NFM Sec VIII Ch 2 (8-2-1)" },
      { kind: "TECHNIQUE", t: "“Respect the seat” — don’t practice strap-in without an IP.", src: "VT-6 Standards p. 11" },
    ],
    FAM2102: [
      { kind: "PROCEDURE", t: "Be ready to abort a start manually if the PMU doesn’t; the manual-abort criteria are in the NFM.", src: "FTI §407 (4-8); NFM 3-4" },
      { kind: "PROCEDURE", t: "Ejection mindset and the ejection CRM call, including what to do with a loss of ICS.", src: "FTI §702 (7-3)" },
      { kind: "PROCEDURE", t: "Stop before troubleshooting a problem on the ground; dropped seat-pin procedure.", src: "FWOP §10.1 (10-1)" },
    ],
    FAM2103: [
      { kind: "PROCEDURE", t: "Aborted takeoff and engine failure during flight, flown per the FTI.", src: "FTI §701 (7-3), §706 (7-19)" },
    ],
    FAM2104: [
      { kind: "PROCEDURE", t: "The emergency landing pattern and the PEL. In this block the PEL is complete once you say “PEL – Execute.”", src: "FTI §703 (7-5), §704 (7-14)" },
    ],
    FAM2105: [
      { kind: "PROCEDURE", t: "Ejection mindset and the ejection CRM call; emergency voice reports.", src: "FTI §702 (7-3), §707 (7-22)" },
      { kind: "PROCEDURE", t: "Local controlled-ejection areas.", src: "FWOP §10.11 (10-7)" },
    ],
  },
};
