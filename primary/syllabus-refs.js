// ============================================================
// PRIMARY — page references for the syllabus event pages.
// Printed page labels from the local source documents:
//   PCL  = T-6B Pocket Checklist A1-T6BAA-FCL-100 (Change 2, Aug 2023)
//   NFM  = T-6B NATOPS Flight Manual A1-T6BAA-NFM-100
//   eps[JPPT wording] → { pcl, nfm, note }
// ============================================================
const SYL_REFS = {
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
};
