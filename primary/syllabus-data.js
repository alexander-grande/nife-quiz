// ============================================================
// PRIMARY — JPPT syllabus map + event detail.
// Source: CNATRAINST 1542.166E (24 Apr 2026), T-6B JPPT curriculum,
// cleared for public release. Page labels ("IV-5") are the JPPT's own.
// Course order follows the Complete Course Flow chart (p. I-3) and each
// block's prerequisites. Wording in quotes/lists is the JPPT's.
//
// Map node: b block, ev events, t title, m media, k kind
//   (sim | flight | check | solo | class), n events, h hours, p page,
//   pre prerequisites, ready = event pages exist
// ============================================================
const SYL_SRC = "CNATRAINST 1542.166E (24 Apr 2026)";

const SYL_FACTS = [
  { v: "63.8", u: "hrs", l: "Programmed flight hours", p: "I-7" },
  { v: "16.0", u: "hrs", l: "Minimum instrument time in the aircraft", p: "I-7" },
  { v: "5.0", u: "hrs", l: "Minimum night time in the aircraft", p: "I-7" },
  { v: "2.6", u: "hrs", l: "Minimum solo time", p: "I-7" },
  { v: "28", u: "wks", l: "TW-5 production weeks (126.9 training days)", p: "vii" },
];

// Training media, as the JPPT's abbreviation list defines them (p. xxi–xxvi)
const SYL_MEDIA = {
  "UTD":    "T-6B Unit Training Device (2F207B)",
  "OFT":    "T-6B Operational Flight Trainer (2F208B)",
  "VTD":    "Virtual Training Device",
  "UTD/MR": "Unit Training Device with Mixed Reality VR Headset",
  "T-6B":   "The aircraft",
  "CAI":    "Computer Aided Instruction",
  "MIL":    "Mediated Interactive Lecture",
  "Class":  "Classroom",
  "Lect":   "Lecture",
};

const SYL_GROUND = [
  { b: "G01", ev: "G0101–0108", t: "Administration / Indoctrination", m: "Class", k: "class", p: "II-1" },
  { b: "SY01", ev: "SY0101–0114, SY0190", t: "Systems 1 + exam", m: "Class", k: "class", p: "II-2" },
  { b: "SY02", ev: "SY0201–0211, SY0290", t: "Systems 2 + exam", m: "Class", k: "class", p: "II-3" },
  { b: "SY03", ev: "SY0301", t: "FMS Trainer 1", m: "Class", k: "class", p: "II-4" },
  { b: "PR01", ev: "PR0101–0105", t: "Operating Procedures", m: "Class", k: "class", p: "II-5" },
  { b: "G02", ev: "G0201, G0290", t: "Course Rules + exam", m: "Class", k: "class", p: "II-6" },
  { b: "G60", ev: "G6001", t: "VTD Orientation", m: "VTD", k: "class", p: "II-7" },
  { b: "FAM11", ev: "FAM1101–1106, FAM1190", t: "Familiarization Flight Procedures 1 + exam", m: "CAI", k: "class", p: "IV-2" },
  { b: "FAM12", ev: "FAM1201–1203, FAM1290", t: "Familiarization Flight Procedures 2 + exam", m: "CAI", k: "class", p: "IV-3" },
];

// Familiarization stage, in course-flow order, with the flight-support
// events that sit between the blocks.
const SYL_FAM = [
  { g: "Cockpit procedures", note: "Your first simulators: checklists and EPs in the UTD.", nodes: [
    { b: "FAM21", ev: "FAM2101–2105", t: "Familiarization Cockpit Procedures", m: "UTD", k: "sim", n: 5, h: 6.5, p: "IV-5",
      pre: "FAM1290 (Familiarization Exam 2), SY0301 (FMS Trainer 1), G0102-8 (Indoctrination), PR0105 (Emergency Procedures).", ready: true },
  ]},
  { g: "Instruments intro, VTD and OFT", note: "Basic instruments, then local course rules and patterns in the VTD and OFT.", nodes: [
    { b: "IN11", ev: "IN1101–1104", t: "Instruments 1", m: "CAI", k: "class", n: 4, h: 3.9, p: "V-2", pre: "FAM2105." },
    { b: "I21", ev: "I2101–2103", t: "Basic Instruments", m: "UTD", k: "sim", n: 3, h: 3.9, p: "V-9", pre: "IN1104 (Basic Instrument Review)." },
    { b: "FAM61", ev: "FAM6101–6102", t: "Day Familiarization", m: "VTD", k: "sim", n: 2, h: 2.6, p: "IV-9", pre: "FAM2105 (Familiarization Cockpit Procedures), G0290 (Course Rules Exam), G6001." },
    { b: "FAM62", ev: "FAM6201–6202", t: "Day Familiarization", m: "VTD", k: "sim", n: 2, h: 2.6, p: "IV-11", pre: "FAM6102 (Day Familiarization)." },
    { b: "FAM31", ev: "FAM3101–3102", t: "Familiarization", m: "OFT", k: "sim", n: 2, h: 2.6, p: "IV-13", pre: "FAM6202 (Day Familiarization), I2103 (Basic Instrument)." },
    { b: "FAM63", ev: "FAM6301", t: "RDO Pattern Party", m: "VTD", k: "sim", n: 1, h: 1.3, p: "IV-16", pre: "FAM3102 (Fam Flt Procedures)." },
    { b: "FAM32", ev: "FAM3201", t: "Basic Crosswind Familiarization", m: "OFT", k: "sim", n: 1, h: 1.3, p: "IV-17", pre: "FAM6301 (RDO Pattern Party)." },
    { b: "FAM13", ev: "FAM1301", t: "Familiarization Flight 0", m: "Lect", k: "class", n: 1, h: 3.0, p: "IV-4", pre: "FAM3201 (Crosswind OFT)." },
  ]},
  { g: "First flights", note: "FAM41 is flown with your on-wing. PEL and crosswind sims come between the flight blocks.", nodes: [
    { b: "FAM41", ev: "FAM4101–4104", t: "Day Familiarization", m: "T-6B", k: "flight", n: 4, h: 6.4, p: "IV-19", pre: "FAM1301 (Familiarization Flight 0)." },
    { b: "FAM33", ev: "FAM3301–3303", t: "PEL, ELP, and PEL/P Familiarization", m: "OFT", k: "sim", n: 3, h: 3.9, p: "IV-22", pre: "FAM4104 (Familiarization Flight)." },
    { b: "FAM34", ev: "FAM3401", t: "Advanced Crosswind Familiarization", m: "OFT", k: "sim", n: 1, h: 1.3, p: "IV-24", pre: "FAM3303 (PEL, PEL/P, and ELP Familiarization)." },
    { b: "FAM42", ev: "FAM4201–4204", t: "Day Familiarization", m: "T-6B", k: "flight", n: 4, h: 6.4, p: "IV-26", pre: "FAM3401 (Advanced Crosswind Familiarization)." },
    { b: "FAM12", ev: "FAM1206", t: "Safe for Solo", m: "MIL", k: "class", n: 1, h: 1.0, p: "IV-3", pre: "FAM4204." },
    { b: "FAM43", ev: "FAM4301–4304", t: "Day Familiarization", m: "T-6B", k: "flight", n: 4, h: 6.8, p: "IV-29", pre: "FAM4204 (Day Familiarization)." },
  ]},
  { g: "Check and solo", nodes: [
    { b: "FAM44", ev: "FAM4490", t: "Familiarization Check Flight", m: "T-6B", k: "check", n: 1, h: 1.7, p: "IV-32", pre: "FAM4304 (Day Familiarization), FAM1206 (Safe for Solo)." },
    { b: "FAM45", ev: "FAM4501", t: "Familiarization Solo Flight", m: "T-6B", k: "solo", n: 1, h: 1.5, p: "IV-34", pre: "FAM4490 (Familiarization Check Flight)." },
  ]},
  { g: "Aerobatics", nodes: [
    { b: "FAM12", ev: "FAM1207–1208", t: "Basic and Advanced Aerobatics", m: "CAI", k: "class", n: 2, h: 2.5, p: "IV-3", pre: "FAM4501, then FAM1207-8 in order." },
    { b: "FAM35", ev: "FAM3501", t: "Familiarization Aerobatics", m: "OFT", k: "sim", n: 1, h: 1.3, p: "IV-36", pre: "FAM1208 (Advanced Aerobatics), FAM4501 (FAM Solo Flight)." },
    { b: "FAM46", ev: "FAM4601–4602", t: "Familiarization Aerobatics", m: "T-6B", k: "flight", n: 2, h: 3.4, p: "IV-38", pre: "FAM3501 (Aerobatics Familiarization)." },
    { b: "FAM47", ev: "FAM4790", t: "Aerobatics Check Flight", m: "T-6B", k: "check", n: 1, h: 1.7, p: "IV-41", pre: "FAM4602 (Aerobatics Familiarization)." },
    { b: "FAM48", ev: "FAM4801", t: "Aerobatics Solo", m: "T-6B", k: "solo", n: 1, h: 1.7, p: "IV-43", pre: "FAM4790 (Aerobatics Check Flight)." },
  ]},
];

// After FAM4801 the course splits into three tracks that run side by side.
const SYL_TRACKS = [
  { id: "inst", name: "Instruments", nodes: [
    { b: "IN12", ev: "IN1201–1206, IN1290", t: "Instruments 2 + Basic Radio Instruments Exam", m: "Class", k: "class", n: 7, h: 12.2, p: "V-3", pre: "FAM4801 (Aerobatics Solo) prior to IN1201-6." },
    { b: "IN13", ev: "IN1301–1308, IN1390", t: "Instruments 3 + IFR Flight Planning Exam", m: "Class", k: "class", n: 9, h: 23, p: "V-4", pre: "IN1290 prior to IN1301-8." },
    { b: "I61", ev: "I6101–6103", t: "Radio Instruments", m: "VTD", k: "sim", n: 3, h: 3.9, p: "V-11", pre: "IN1290." },
    { b: "I22", ev: "I2201–2203", t: "Radio Instruments", m: "UTD", k: "sim", n: 3, h: 3.9, p: "V-13", pre: "I6103 (Radio Instruments)." },
    { b: "IN14", ev: "IN1401–1413, IN1490", t: "Instruments 4 + IFR Navigation Exam", m: "Class", k: "class", n: 14, h: 22.4, p: "V-5", pre: "IN1390 prior to IN1401-13." },
    { b: "I62", ev: "I6201–6202", t: "Radio Instruments", m: "VTD", k: "sim", n: 2, h: 2.6, p: "V-15", pre: "IN1490, I2203 (Radio Instruments)." },
    { b: "IN15", ev: "IN1501", t: "CRM Case Studies", m: "Lect", k: "class", n: 1, h: 1.0, p: "V-7", pre: "IN1490 prior to IN1501." },
    { b: "IN16", ev: "IN1601", t: "INAV (RI) Flight 0", m: "Lect", k: "class", n: 1, h: 2.0, p: "V-8", pre: "IN1501." },
    { b: "FAM12", ev: "FAM1204", t: "Rear Cockpit Preflight", m: "CAI", k: "class", n: 1, h: 0.5, p: "IV-3", pre: "IN1290 prior to FAM1204." },
    { b: "I31", ev: "I3101–3106", t: "Radio Instruments", m: "OFT", k: "sim", n: 6, h: 7.8, p: "V-17", pre: "I6202 (Radio Instruments), FAM1204." },
    { b: "I41", ev: "I4101–4104", t: "Radio Instruments", m: "T-6B", k: "flight", n: 4, h: 6.4, p: "V-20", pre: "I3106 (Radio Instruments), FAM1204 (Rear Cockpit Preflight), IN1601 (INAV Flight 0)." },
    { b: "SY03", ev: "SY0302", t: "FMS Trainer 2", m: "Class", k: "class", n: 1, p: "II-4", pre: "I4104 prior to SY0302." },
    { b: "I63", ev: "I6301", t: "Radio Instruments", m: "VTD", k: "sim", n: 1, h: 1.3, p: "V-23", pre: "I4104 (Radio Instruments), SY0302 (FMS Trainer 2)." },
    { b: "I32", ev: "I3201–3206", t: "Radio Instruments", m: "OFT", k: "sim", n: 6, h: 7.8, p: "V-25", pre: "I6301 (Radio Instruments)." },
    { b: "I42", ev: "I4201–4204", t: "Radio Instruments", m: "T-6B", k: "flight", n: 4, h: 6.4, p: "V-28", pre: "I3206 (Radio Instruments); FAM4901 (Night FAM) prior to night front seat landings." },
    { b: "I43", ev: "I4301–4304", t: "Instrument Navigation", m: "T-6B", k: "flight", n: 4, h: 6.8, p: "V-31", pre: "I4204 (Radio Instruments)." },
    { b: "I44", ev: "I4490", t: "Instrument Check Flight", m: "T-6B", k: "check", n: 1, h: 1.7, p: "V-34", pre: "I4304 (Instrument Navigation)." },
  ]},
  { id: "nav", name: "Navigation", nodes: [
    { b: "NA11", ev: "NA1101–1106, NA1190", t: "Navigation (VFR) + exam", m: "CAI", k: "class", n: 7, h: 9.0, p: "VI-2", pre: "IN1501 (CRM Case Studies)." },
    { b: "N31", ev: "N3101–3102", t: "Day/Night Navigation", m: "OFT", k: "sim", n: 2, h: 2.6, p: "VI-3", pre: "NA1190 (VFR Navigation Exam); FAM4901 prior to N3102." },
    { b: "N41", ev: "N4101–4102", t: "Day/Night Navigation", m: "T-6B", k: "flight", n: 2, h: 3.2, p: "VI-5", pre: "N3101 (Day Navigation) prior to N4101; FAM4901 (Night Fam) and N3102 prior to N4102." },
  ]},
  { id: "form", name: "Formation", nodes: [
    { b: "F11", ev: "F1101–1102, F1190", t: "Formation + exam", m: "CAI", k: "class", n: 3, h: 5.5, p: "VII-2", pre: "FAM4801 (Aero Solo Flight)." },
    { b: "F31", ev: "F3101", t: "Formation", m: "OFT", k: "sim", n: 1, h: 1.3, p: "VII-4", pre: "F1190." },
    { b: "F21", ev: "F2101", t: "Formation", m: "UTD/MR", k: "sim", n: 1, h: 1.3, p: "VII-6", pre: "F3101 (Formation)." },
    { b: "F12", ev: "F1201", t: "Formation Flight 0", m: "Lect", k: "class", n: 1, h: 2.0, p: "VII-3", pre: "F2101." },
    { b: "F41", ev: "F4101–4104", t: "Formation", m: "T-6B", k: "flight", n: 4, h: 6.4, p: "VII-8", pre: "F1201." },
    { b: "F42", ev: "F4290", t: "Formation Check Flight", m: "T-6B", k: "check", n: 1, h: 1.6, p: "VII-11", pre: "F4104 (Formation)." },
  ]},
];

// Night familiarization feeds the instrument and navigation tracks.
const SYL_NIGHT = [
  { b: "FAM12", ev: "FAM1205", t: "Night Procedures", m: "CAI", k: "class", n: 1, h: 0.8, p: "IV-3", pre: "FAM1205 prior to FAM4901." },
  { b: "FAM49", ev: "FAM4901", t: "Night Familiarization", m: "T-6B", k: "flight", n: 1, h: 1.7, p: "IV-45", pre: "FAM1205 (Night Procedures), FAM4501 (FAM Solo)." },
];
const SYL_END = { b: "G01", ev: "G0109", t: "Checkout", m: "Class", k: "class", p: "II-1", pre: "F4290, N4102, and I4490 prior to G0109." };

// ---------- Course Training Standards (Chapter IX), universal items ----------
const SYL_CTS = {
  1: { t: "General Knowledge/Procedures", p: "IX-2",
       beh: ["Demonstrate satisfactory knowledge of aircraft systems, procedures, flight training instructions, and directives."],
       std: ["Demonstrate a thorough understanding of aircraft system capabilities, aircraft directives, and applicable instructions.", "Demonstrate the ability to apply procedures from all applicable sources of guidance."] },
  2: { t: "Emergency Procedures", p: "IX-2",
       beh: ["Maintain in-depth knowledge of NATOPS and appropriate directives.", "Perform critical/noncritical action emergency procedures."],
       std: ["Correctly analyzes situation.", "Performs/recites critical action steps from memory.", "Uses checklist when conditions permit.", "Completes procedures in a timely manner."] },
  4: { t: "Basic Air Work", p: "IX-3",
       beh: ["Establish and maintain desired altitude, airspeed, and heading during flight."],
       std: ["Maintains aircraft within 100 feet, 10 KIAS, 10° of heading.", "Appropriately uses power, attitude, and trim.", "Levels off within 100 feet of desired altitude.", "Maintains smooth/positive control consistent with flight conditions.", "Correctly uses trim system to maintain aircraft control."] },
  5: { t: "In-Flight Checks/Fuel Management", p: "IX-4",
       beh: ["Complete checks as required."],
       std: ["Performs operations checks at least every 20 minutes.", "Performs the before landing checklist at required configuration points.", "Performs the pre-stalling, spinning, and aerobatics checklist when required.", "Does not go below Joker or Bingo fuel without informing the flight leader as applicable."] },
  7: { t: "Task Management", p: "IX-4",
       beh: ["Prioritize and manage tasks, based on existing and new information, while maintaining constructive behavior under stress."],
       std: ["Correctly prioritizes multiple tasks.", "Uses all available resources to manage workload.", "Asks for assistance when overloaded.", "Clearly states the problem and proposed solutions.", "Uses facts to come up with solutions."] },
  8: { t: "Communication", p: "IX-4",
       beh: ["Perform verbal and visual communication to include use of UHF/VHF radio, and intercockpit and formation intraflight communications."],
       std: ["Understands and responds to 90 percent of incoming calls.", "Correctly formulated, timely response with proper radio discipline and concise terminology.", "Required radio calls made per FLIP requirements.", "Visual signals per the applicable directives."] },
  9: { t: "Mission Planning", p: "IX-5",
       beh: ["Perform mission planning to include takeoff, climb, en route, descent, approach, and landing data: planning mission profile and alternate course of action where appropriate.", "Prepare flight log/chart/DD1801."],
       std: ["Uses required directives and forms.", "Plans mission in a timely manner to meet requirements.", "Completes all forms correctly.", "Complies with all directives."] },
  10: { t: "Ground Operations", p: "IX-5",
       beh: ["Inspect and wear personal equipment.", "Prepare aircraft for flight.", "Move aircraft to and from parking area to runway.", "Perform post flight duties."],
       std: ["Correctly inspects and wears personal equipment.", "Correctly and expeditiously performs exterior inspection, prestart, start, taxi, before takeoff, lineup, and shutdown checklists.", "Taxies safely via prescribed routing within three feet of centerline."] },
  11: { t: "Takeoff/Crosswind Takeoff", p: "IX-5",
       beh: ["Perform takeoff to include checking aircraft performance by means of precomputed takeoff data, retracting gear/flaps, and accelerating to climb airspeed."],
       std: ["Does not allow aircraft to move prior to brake release for takeoff.", "Applies appropriate crosswind controls.", "Maintains runway centerline within 10 feet.", "Rotates to and maintains proper takeoff attitude, becomes airborne at appropriate airspeed for existing conditions.", "Retracts gear and flaps when safely airborne and prior to exceeding aircraft limitations.", "Transitions to cross-check scan."] },
};

// ---------- Blocks with event pages ----------
// ep: T6_EPS id when the item is (or is run by) a critical action memory item
const SYL_BLOCKS = {
  FAM21: {
    title: "Familiarization Cockpit Procedures", media: "UTD", n: 5, h: 6.5, hx: 1.3, pages: "IV-5 – IV-8",
    events: ["FAM2101", "FAM2102", "FAM2103", "FAM2104", "FAM2105"],
    pre: ["FAM1290 (Familiarization Exam 2).", "SY0301 (FMS Trainer 1).", "G0102-8 (Indoctrination).", "PR0105 (Emergency Procedures)."],
    notes: [
      "The student shall bring all required flight gear and practice strapping in on FAM 2101-2103 in this block.",
      "FAM2101-3 shall only be scheduled as one event per day.",
      "FAM2101-5 may be conducted in the UTD/ER.",
      "To achieve desired EPs training objectives, EPs that result in executing a PEL or Forced Landing shall be considered complete when “PEL-Execute” or “Forced Landing-Execute” is verbalized by SNA as their execution is not introduced until FAM3300 Simulator event blocks.",
    ],
    eob: "FAM2105",
    quiz: true,   // block-quiz.html?b=FAM21
    // Block MIF (p. IV-7 – IV-8). r = CTS ref (number, or "N"); g = MIF; c = critical (+)
    mif: [
      { r: 1, i: "General Knowledge/Procedures", g: 3, c: true },
      { r: 2, i: "Emergency Procedures", g: 3, c: true },
      { r: 4, i: "Basic Air Work", g: 1 },
      { r: 5, i: "In-flight Checks/Fuel Management", g: 2, c: true },
      { r: 7, i: "Task Management", g: 1 },
      { r: "N", i: "Abort Start", g: 3, c: true, ep: "abort-start" },
      { r: "N", i: "Fire Warning on Ground (Fire Annunciator Illuminated)", g: 3, c: true, ep: "emer-shutdown-ground" },
      { r: "N", i: "Emergency Engine Shutdown on the Ground", g: 3, c: true, ep: "emer-shutdown-ground" },
      { r: "N", i: "Emergency Ground Egress", g: 3, c: true, ep: "emer-ground-egress" },
      { r: "N", i: "Abort Takeoff", g: 2, c: true, ep: "abort" },
      { r: "N", i: "Engine Failure Immediately After Takeoff", g: 2, c: true, ep: "eng-fail-after-takeoff" },
      { r: "N", i: "Engine Failure During Flight", g: 2, c: true, ep: "eng-fail-flight" },
      { r: "N", i: "PMU NORM Airstart", g: 2, c: true },
      { r: "N", i: "PMU OFF Airstart", g: 1 },
      { r: "N", i: "Uncommanded Prop Feather", g: 2, c: true, ep: "uncommanded-power" },
      { r: "N", i: "Immediate Airstart", g: 2, c: true, ep: "immediate-airstart" },
      { r: "N", i: "Uncommanded Power Changes/LOP", g: 2, c: true, ep: "uncommanded-power" },
      { r: "N", i: "Fire Warning in Flight (Fire Annunciator Illuminated)", g: 2, c: true, ep: "fire-in-flight" },
      { r: "N", i: "Smoke and Fume Elimination", g: 2, c: true, ep: "smoke-fume" },
      { r: "N", i: "PMU Failure", g: 1 },
      { r: "N", i: "Chip Detector Warning", g: 2, c: true, ep: "chip-detector" },
      { r: "N", i: "Oil System Malfunction or Low Oil Press", g: 2, c: true, ep: "low-oil-pressure" },
      { r: "N", i: "Electrical Failures", g: 1 },
      { r: "N", i: "Avionics Failures", g: 1 },
      { r: "N", i: "Fuel System Failures", g: 2, c: true },
      { r: "N", i: "Hydraulic System Failures", g: 2, c: true },
      { r: "N", i: "OBOGS System Fail", g: 2, c: true, ep: "obogs-failure" },
      { r: "N", i: "Trim System Malfunctions", g: 2, c: true },
      { r: "N", i: "Controlled Ejection", g: 2, c: true },
      { r: "N", i: "Immediate Ejection", g: 2, c: true, ep: "eject" },
      { r: "N", i: "Precautionary Emergency Landing", g: 2, c: true, ep: "pel" },
      { r: "N", i: "Landing Gear Emergency Extension", g: 2, c: true },
      { r: "N", i: "Forced Landing", g: 2, c: true, ep: "forced-landing" },
      { r: 8, i: "Communication", g: 1 },
      { r: 9, i: "Mission Planning", g: 1 },
      { r: 10, i: "Ground Operations", g: 2, c: true },
      { r: 11, i: "Takeoff", g: 1 },
      { r: "", i: "Special Syllabus Requirements", g: 1 },
    ],
  },
};

// ---------- Events (FAM21, p. IV-5 – IV-7) ----------
// checklists: req / opt, in the order the JPPT lists them
// eps: { ph: "ground" | "takeoff" | "air", t: JPPT wording, ep: T6_EPS id,
//        m: the block-MIF item it is graded under, when it has no ep }
const SYL_EVENTS = {
  FAM2101: {
    block: "FAM21", focus: "Normal checklists, start to shutdown",
    checklists: {
      req: ["Before exterior inspection", "Full strap-in with all flight equipment", "Cockpit", "Engine start (auto)", "Before taxi", "Taxi", "Overspeed governor check", "Before takeoff", "Lineup check", "After takeoff", "Operations check", "Before landing", "After landing", "Engine shutdown"],
      opt: ["Climb (passing 10,000 feet)", "Descent"],
    },
    eps: [],
    ssr: { t: "Blindfold cockpit check", lead: "SNA demonstrates a safe knowledge of location of the following:",
      items: ["Emergency firewall shutoff handle", "CFS handle", "PCL cutoff", "Flap selector", "Landing gear handle", "Emergency gear handle", "Backup VHF radio", "Bus tie switch", "PMU switch", "PROP SYS circuit breaker", "Pressurization control switch"] },
    discuss: ["Checklist challenge-action response format", "Dual concurrence/response CRM", "Memorized checklists", "Ground Handling signals", "Safety check/call prior to cockpit entry and departing aircraft", "Blindfold cockpit check"],
  },
  FAM2102: {
    block: "FAM21", focus: "Ground emergencies",
    checklists: {
      req: ["Full strap-in with all flight equipment", "Cockpit", "Engine start (auto)", "Before taxi", "Taxi", "Overspeed governor check", "Before takeoff", "Lineup check", "After takeoff", "Operations check", "Before landing", "After landing", "Engine shutdown"],
      opt: ["Climb (passing 10,000 feet)", "Descent"],
    },
    eps: [
      { ph: "ground", t: "No start", ep: "abort-start" },
      { ph: "ground", t: "Hung start", ep: "abort-start" },
      { ph: "ground", t: "Hot start", ep: "abort-start" },
      { ph: "ground", t: "Loss of start ready light during start sequence", ep: "abort-start" },
      { ph: "ground", t: "Battery bus light during start", ep: "abort-start" },
      { ph: "ground", t: "Fire on ground", ep: "emer-shutdown-ground", m: "Fire Warning on Ground (Fire Annunciator Illuminated)" },
      { ph: "ground", t: "Emergency engine shutdown", ep: "emer-shutdown-ground" },
      { ph: "ground", t: "Emergency ground egress", ep: "emer-ground-egress" },
    ],
    ssr: { t: "Loss of START READY light during start sequence" },
    discuss: ["No start", "Hung start", "Hot start", "Loss of start ready light during start sequence", "Battery bus light during start", "Fire warning on ground", "Emergency engine shutdown on the ground", "Emergency ground egress", "CFS and ejection CRM"],
  },
  FAM2103: {
    block: "FAM21", focus: "Engine failures, airstarts and power loss",
    eps: [
      { ph: "takeoff", t: "Abort takeoff", ep: "abort" },
      { ph: "takeoff", t: "Aircraft departs prepared surface", ep: "emer-shutdown-ground", m: "Emergency Engine Shutdown on the Ground" },
      { ph: "air", t: "Engine failure immediately after takeoff", ep: "eng-fail-after-takeoff" },
      { ph: "air", t: "Engine failure during flight", ep: "eng-fail-flight" },
      { ph: "air", t: "Immediate air-start", ep: "immediate-airstart" },
      { ph: "air", t: "PMU NORM air-start", m: "PMU NORM Airstart" },
      { ph: "air", t: "Un-commanded power changes/LOP", ep: "uncommanded-power" },
      { ph: "air", t: "Un-commanded prop feather", ep: "uncommanded-power" },
    ],
    discuss: ["Abort takeoff", "Aircraft departs prepared surface", "Engine failure immediately after takeoff", "Engine failure during flight", "Immediate air-start", "PMU NORM air-start", "PMU OFF air-start", "Un-commanded power changes/loss of power", "Un-commanded prop feather"],
  },
  FAM2104: {
    block: "FAM21", focus: "Systems malfunctions and the PEL",
    eps: [
      { ph: "air", t: "Chip detector warning", ep: "chip-detector" },
      { ph: "air", t: "Oil system malfunction or low oil pressure", ep: "low-oil-pressure" },
      { ph: "air", t: "Low fuel pressure", ep: "low-fuel-pressure", m: "Fuel System Failures" },
      { ph: "air", t: "Hydraulic system malfunctions (hydraulic pump failure)", m: "Hydraulic System Failures" },
      { ph: "air", t: "Landing gear emergency extension", m: "Landing Gear Emergency Extension" },
      { ph: "air", t: "OBOGS fail message", ep: "obogs-failure" },
      { ph: "air", t: "Runaway trim", m: "Trim System Malfunctions" },
      { ph: "air", t: "Precautionary emergency landing (PEL)", ep: "pel" },
    ],
    discuss: ["Chip detector warning", "Oil system malfunction or low oil pressure", "Low fuel pressure", "Hydraulic system malfunctions", "Landing gear emergency extension", "OBOGS fail message", "Runaway trim", "Precautionary emergency landing (PEL)", "BFI"],
  },
  FAM2105: {
    block: "FAM21", focus: "Fire, smoke, ejection — end of block",
    eps: [
      { ph: "air", t: "Smoke and fume elimination", ep: "smoke-fume" },
      { ph: "air", t: "Fire warning in flight", ep: "fire-in-flight" },
      { ph: "air", t: "Controlled ejection", m: "Controlled Ejection" },
      { ph: "air", t: "Eject", ep: "eject" },
    ],
    plus: "Any previous below MIF graded item or any required procedure or emergency.",
    discuss: ["Smoke and fume elimination", "Fire warning in flight", "Forced landing", "Controlled ejection", "Immediate ejection"],
  },
};
