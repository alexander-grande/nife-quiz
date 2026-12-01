// ============================================================
// PRIMARY — write-ups behind the syllabus event pages' dropdowns.
// Summaries in our own words of the NFM, PCL, FTI and JPPT, each with
// its source pages. Local TW-5 / VT-6 documents are summarized, never
// quoted. Memory-item steps are NOT repeated here — they come from
// T6_EPS (data.js, the official key).
//   SYL_TOPICS[id]   → { t, what, know: [..], src }
//   SYL_TOPIC_OF     → discuss item / MIF item text → topic id(s)
//   SYL_TOPIC_EP     → topic id → T6_EPS id of the memory item it runs
// ============================================================
const SYL_TOPICS = {};

Object.assign(SYL_TOPICS, {
  "ssr": {
    t: "Special Syllabus Requirements",
    what: "One-time, ungraded demonstration items. They're recommended for a particular event but can be done any time during the block.",
    know: [
      "FAM21 has two: the blindfold cockpit check (FAM2101) and loss of START READY during the start sequence (FAM2102).",
      "The MIF lists SSRs at 1 for the block, so they must be completed before you finish FAM21.",
    ],
    src: "JPPT glossary 30 (p. xx); p. IV-6 – IV-8",
  },
});

// Group A topics: ground ops, starts, CRM, takeoff (FAM2101–FAM2103).
// Written in plain language from the NFM, PCL, FTI, Hollywood Script and FWOP.
// Local documents (Hollywood, FWOP, VT-6 Standards) are paraphrased, not quoted.
Object.assign(SYL_TOPICS, {
  "checklist-car": {
    t: "Checklist Challenge–Action–Response",
    what: "Every non-memory checklist in the T-6B is run as challenge, action, response: you say the item, do or check it, then say the result. This is mandatory checklist discipline, and most of your practice happens in the sims.",
    know: [
      "Challenge = read the item aloud. Action = touch or look at the control and set it if needed. Response = say the position or setting out loud.",
      "Put a hand on each item as you check it, so you are confirming the switch position and not just reciting from memory.",
      "Announce when you start a checklist, when you hold it (if you're interrupted), and when it's complete, so both cockpits always know where you are.",
      "Only the spoken words in the Hollywood Script are said aloud. Everything else is a silent check or action. Use the quad-fold in the jet; the script is for study only.",
      "Steps marked (BOTH) must be checked in both cockpits (if occupied). Wait for the rear-cockpit response before moving on.",
      "Graded on missing items, rushing, and taking too long. Aim for a smooth, efficient flow.",
    ],
    src: "FTI §401, §406; NFM 2-3; Hollywood p.3–5",
  },

  "dual-concurrence": {
    t: "Dual Concurrence / Response CRM",
    what: "Two pilots means two chances to catch an error. Items marked (BOTH) get checked and answered from both cockpits, and control of the aircraft and its systems changes hands only with clear, positive communication.",
    know: [
      "A (BOTH) step is an essential item checked in both cockpits if occupied. Don't move on until the IP responds. The rear-cockpit answer is printed in italics in the Hollywood Script.",
      "Seat pins, CFS pins, starter/ignition switches and the EICAS display check are (BOTH) items. In EPs, so are the seat pins, CFS handles, harness release and the ejection handle.",
      "Transfer control with a positive three-way verbal exchange over the ICS. If the ICS fails, the pilot taking control shakes the stick and the pilot giving it up raises both hands.",
      "The canopy, brakes, comms and avionics also need coordination. Only the pilot at the controls moves the gear and flaps. Don't touch the PCL, stick, pedals, gear or flaps unless you have control or are told to.",
      "Assertiveness is a CRM skill. If the IP skips a step or does it wrong, speak up. Sandbag syndrome means riding along and assuming the other pilot has it covered.",
      "The IP is PIC and is responsible for the checklist, but that doesn't remove your responsibility to make sure every step gets done.",
    ],
    src: "NFM 2-3, 2-4, 3-5, 3-43, 8-2-1 to 8-2-4; FTI §109; TW-5 Checklist Study Guide, Encl. (1); Hollywood p.3–5; FWOP App D (D-2)",
  },

  "memorized-checklists": {
    t: "Memorized Checklists",
    what: "Four normal checklists happen during critical phases of flight, when your eyes need to be outside. You run them from memory: Lineup Check, After Takeoff, Operations Check and Before Landing.",
    know: [
      "Lineup Check is done from memory to cut down your time on the runway after you're cleared for takeoff.",
      "After Takeoff is the exception to the announce rule. You don't call its start or completion the way you do for every other checklist.",
      "Keep the quad-fold handy the whole flight as a backup reference for these four.",
      "These are different from EP memory items. For emergencies, only the asterisk (*) steps are memorized. You still need to understand the rest of the steps and the systems behind them.",
      "VT-6 SOP: make a position report after every Operations Check. On FAM flights, name the nearest suitable divert.",
    ],
    src: "FTI §401, §403; Hollywood p.4, p.22–23; NFM 3-3; VT-6 SOP §202.d",
  },

  "ground-signals": {
    t: "Ground Handling Signals",
    what: "Hand signals between you and the plane captain (lineman), used during start, chocks and taxi when you can't talk on the radio. The NFM puts them all in Figure 8-4-1, and TW-5 expects you to memorize and practice every one.",
    know: [
      "Acknowledgement: thumb up means a check item is good. Thumb down means it's bad or do not continue. Give a thumbs-up to the lineman after a good start.",
      "Start engine: the pilot holds up a finger when ready, and when it's clear the signalman points at the engine and circles his other hand. External power: a closed fist pulled from an open palm.",
      "Engine fire: the signalman's hand makes a horizontal figure-eight. Cut engine: hand drawn across the throat. Emergency stop: arms crossed over the head with fists clenched.",
      "Pull chocks: fists sweep apart with thumbs out. Stop: arms raised with fists clenched. Come ahead: a beckoning motion, where the pace shows the speed you want. Turns: the signalman points at the brake opposite the turn.",
      "Flaps: hands open from the wrists to lower, snap closed to raise. Turnover of command: both hands point to the next signalman.",
      "At KNSE a lineman is required for start and acts as fire watch. Nav lights ON tell the lineman the engine is turning, so leave them on until the prop stops.",
    ],
    src: "NFM 8-4-1 to 8-4-3 (Fig 8-4-1); Hollywood p.5, p.11; FTI §407; FWOP §6.1, §3.19.d",
  },

  "safety-check": {
    t: "Safety Check: Entering and Leaving the Cockpit",
    what: "Respect the Seat. Before you lean into the cockpit and before you step off the wing, visually confirm the ejection seat and CFS are safe and say so out loud. An ejection seat or CFS fired by accident on the ground can kill.",
    know: [
      "Arriving: open the canopy, then before leaning in, confirm the seat pin and CFS pin are installed and the rear ISS is in SOLO. Make the TW-5 call: front reports two pins, rear adds solo.",
      "Never get in or out without the seat pin installed. Keep the warning streamer clear of the ejection handle. With the pin out, stay aware of the handle and keep kneeboards and checklists away from it.",
      "Leaving: confirm both pins are in, the PCL is OFF, the starter and ignition are NORM, and the rear ISS is SOLO. Make the TW-5 departing call.",
      "Why ISS SOLO: in BOTH, pulling one unpinned handle fires both seats, even if the other seat is pinned.",
      "The seat pin and CFS pin are not interchangeable. Never use the CFS pin to safe the seat. Close and latch the CFS pin box before closing the canopy, or you can damage the canopy.",
      "Dropped seat pin while strapped in: tell the other pilot, stay strapped in, keep movement to a minimum, and follow the FWOP dropped-pin procedure. That means shutting down and waiting for maintenance at KNSE.",
    ],
    src: "FTI §404; NFM 2-4, 2-29 to 2-31, 1-54 to 1-55; Hollywood p.5, p.32; FWOP §10.1.2",
  },

  "blindfold": {
    t: "Blindfold Cockpit Check",
    what: "FAM2101 SSR: with your eyes closed, you show you can safely find 11 controls you might need in an emergency. When there's smoke, darkness or high stress, you need to reach the right handle without hunting, and fumbling around can bump the stick or pull the wrong breaker.",
    know: [
      "Emergency firewall shutoff handle: front cockpit left console, aft end (Fig 1-5). Lift the guard and pull up 2 to 2.5 inches. It mechanically shuts off fuel, hydraulic fluid and bleed air at the firewall.",
      "CFS handle: left console aft of the PCL, both cockpits. Remove the pin, rotate 90° counterclockwise, pull up (20 to 40 pounds). It fractures only your own cockpit's transparency.",
      "PCL cutoff: PCL on the left console, both cockpits. The cutoff finger lift releases the gate so the PCL can go to OFF. The gate prevents an accidental shutdown.",
      "Flap selector: left console, outboard of the PCL in each cockpit. UP / TO (23°) / LDG (50°). The two selectors are interconnected, and it's powered through FLAP CONT on the battery bus.",
      "Landing gear handle: lower left instrument panel, both cockpits, mechanically linked. Normal gear up/down. The handle lights red whenever any red gear indicator is on.",
      "Emergency gear handle (EMER LDG GR): lower left instrument panel, front cockpit only. Push the button and pull. Accumulator pressure extends the gear with no electrical power needed, and the gear can't be retracted afterward.",
      "Backup VHF radio: standby VHF control head, front cockpit right console. VHF comms independent of the integrated avionics. The aux battery powers it for about 30 minutes in an emergency.",
      "Bus tie switch: front cockpit right console (engine/electrical panel). NORM ties the battery and generator buses. OPEN isolates them and brings up the BUS TIE caution.",
      "PMU switch: front cockpit right console (engine/electrical panel). OFF puts the engine in manual mode. Cycling NORM–OFF–NORM resets the PMU.",
      "PROP SYS circuit breaker: battery bus CB panel, front cockpit left console. It powers the prop feather dump solenoid, and pulling it removes an errant feather signal.",
      "Pressurization control switch: environmental control panel, front cockpit right console. It's a guarded switch with NORM / DUMP / RAM/DUMP positions. DUMP vents cockpit pressure, but bleed inflow continues.",
    ],
    src: "JPPT FAM21 SSR (IV-6); NFM 1-10 (Fig 1-5), 1-14, 1-16 (Fig 1-12), 1-17, 1-19, 1-21, 1-28, 1-31 to 1-33, 1-44, 1-48, 1-63, 1-170, 3-19",
  },

  "abort-start": {
    t: "Abort Start Procedure",
    what: "During an AUTO start, the PMU watches N1, ITT and fuel flow and should kill a bad start by itself. You're the backup. If the PMU doesn't catch it, or its protection is gone, you abort manually with the Abort Start memory item.",
    know: [
      "Abort manually for: a hot start (ITT likely to exceed 1000 °C, or to stay at 871–1000 °C for > 5 seconds), a hung start (N1 stops rising), or a no start (no ITT rise within 10 seconds of fuel flow).",
      "Also abort for a red BATT BUS warning, or if the PCL moves or ST READY goes out during the start. Once ST READY is out, the PMU won't protect the start.",
      "The PMU auto-aborts if ITT exceeds 940 °C for 2 seconds, 870 °C for 4 seconds, or 840 °C for 19 seconds, if N1 acceleration is under 50% of normal, or if there's no light-off within 10 seconds.",
      "Which method: started with the PCL in OFF, use AUTO/RESET. PCL out of OFF but short of the IDLE gate, use either. PCL past the IDLE gate, PCL OFF only.",
      "If fuel went in, do a Motoring Run: STARTER MANUAL for 20 seconds, then back to NORM by hand. Aborted battery start: use external power if available. Aborted external-power start: no more attempts.",
      "Starter duty cycle is four 20-second cycles, with cool-downs of 30 seconds, 2 minutes, 5 minutes, then 30 minutes. Report any overtemp to maintenance, including how hot and how long.",
    ],
    src: "NFM 1-18, 1-19, 2-17, 3-4, 5-7; PCL EE-3; FTI §407",
  },

  "no-start": {
    t: "No Start",
    what: "The engine turns over and fuel flows, but it never lights off. Unburned fuel is building up in the engine, so the start has to be stopped.",
    know: [
      "Expected sequence: hydraulic pressure rises, then N1 rotation, then fuel flow, then light-off (the first ITT rise) shortly after. Call “light-off” when you see the ITT rise.",
      "Manual criterion: no ITT rise within 10 seconds after fuel flow shows. Then run the Abort Start memory item.",
      "The PMU should abort by itself if light-off hasn't happened within 10 seconds of selecting AUTO/RESET. Its clock starts at AUTO/RESET, but yours starts at fuel flow.",
      "Fuel went in, so do a Motoring Run to clear the residual fuel before any further start attempt.",
      "On an external-power start, a no start means no more start attempts. Repeated PMU aborts point to an engine problem.",
    ],
    src: "NFM 1-18, 3-4; PCL EE-3; Hollywood p.11",
  },

  "hung-start": {
    t: "Hung Start",
    what: "The engine lights off, but N1 stops accelerating before it reaches idle and just hangs there. The start has to be stopped before it turns into an overtemp or damages the engine.",
    know: [
      "Normal start: the starter and igniters drop off at approximately 50% N1, and the engine keeps accelerating to idle (60–61% N1).",
      "Manual criterion: the normal N1 increase stops. Run the Abort Start memory item.",
      "The PMU auto-aborts if the N1 acceleration rate to idle is less than 50% of normal.",
      "A weak battery, high OAT, high pre-start ITT, high density altitude or a tailwind can slow N1 and ITT enough that the PMU aborts a battery start.",
      "Afterward, do a Motoring Run. If the start was on external power, don't try again.",
    ],
    src: "NFM 1-17 to 1-19, 3-4; PCL EE-3",
  },

  "hot-start": {
    t: "Hot Start",
    what: "ITT rises too fast or stays too high during the start. Abort before you exceed the start ITT limit.",
    know: [
      "Start limit: ITT 871–1000 °C for 5 seconds max.",
      "Manual criteria: the ITT rate of rise looks like it will exceed 1000 °C, or ITT looks like it will stay at 871–1000 °C for > 5 seconds. Run the Abort Start memory item.",
      "The PMU auto-aborts if ITT exceeds 940 °C for 2 seconds, 870 °C for 4 seconds, or 840 °C for 19 seconds.",
      "Note and report to maintenance how hot and how long any overtemp was.",
      "Motor the engine afterward to lower the ITT and clear fuel. Before any start, IOAT must be below 80 °C. If it's higher, run High IOAT at Start.",
    ],
    src: "NFM 1-18, 2-14, 3-4, 5-7 (Fig 5-2); PCL EE-3; FTI §407",
  },

  "st-ready": {
    t: "Loss of ST READY Light During Start",
    what: "The green ST READY advisory means the PMU's automatic start protection is active. If it goes out during the start, the PMU will no longer stop the fuel on a hot or hung start, so you have to abort.",
    know: [
      "To get ST READY, advance the PCL to the start position. It stays lit for 3 seconds even if the PCL moves, so make sure it stays on for more than 3 seconds before selecting AUTO/RESET.",
      "If ST READY goes out (or the PCL moves) during the start, that's a manual-abort criterion. Run the Abort Start memory item. This is a FAM2102 SSR.",
      "Abort with whichever method fits the PCL position: AUTO/RESET or PCL OFF, but only PCL OFF once the PCL is past the IDLE gate.",
      "Also abort if the PCL is accidentally moved before N1 reaches 60%. Advancing the PCL past start ready is an FTI common error.",
      "Technique: once ST READY is lit, hover your hand over the PCL so it can't move and you're ready to abort. ST READY changes position on the EICAS during the start.",
    ],
    src: "NFM 1-19, 2-16, 2-17, 3-4; PCL EE-3; FTI §407; Hollywood p.11; JPPT FAM21 SSR",
  },

  "batt-bus-start": {
    t: "BATT BUS Warning During Start",
    what: "BATT BUS is the red battery-bus-inoperative warning. If it comes on during the start, you're about to lose the MFDs, and with them your ability to monitor the start.",
    know: [
      "It's a manual-abort criterion. Run the Abort Start memory item as soon as you see the red BATT BUS during the start sequence.",
      "BATT BUS can come on just before the MFDs fail at 12.88 volts. Once you lose them you can't monitor N1 or ITT.",
      "Battery start minimum is 23.5 volts. Below that, use external power. Don't connect external power if the battery is below 22.0 volts.",
      "A weak battery is one reason the PMU aborts battery starts. After an abort, connect external power if available and do a Motoring Run.",
    ],
    src: "NFM 1-18, 1-86, 2-14, 3-4, 5-2; PCL EE-3",
  },

  "fire-ground": {
    t: "Fire Warning on the Ground",
    what: "The red FIRE annunciator lights, with an aural tone, during start or ground ops. On the ground, evidence of fire means you shut the engine down and get out if needed.",
    know: [
      "Primary indication: the FIRE annunciators. Others: smoke or flames you can see, high ITT, fluctuating or high fuel flow, or a report from the ground crew, tower or another aircrew.",
      "The plane captain's engine-fire signal is a horizontal figure-eight with one hand. The lineman is your fire watch during start.",
      "Action: run Emergency Engine Shutdown on the Ground, then Emergency Ground Egress if needed.",
      "The fire detection system has two loops. FIRE 1 is on the battery bus and FIRE 2 is on the generator bus. Testing 1 lights the top half of the annunciator, and testing 2 lights the bottom half.",
      "FWOP: on any ground emergency, stop the aircraft and tell Ground your intentions when able.",
    ],
    src: "NFM 1-20, 1-21, 3-4, 8-4-1; PCL EE-5; FWOP §10.1.1",
  },

  "emer-shutdown-ground": {
    t: "Emergency Engine Shutdown on the Ground",
    what: "This is the one ground procedure for cutting off the engine fast and isolating it from fuel, hydraulic fluid and bleed air. It's three memory items, and the last one leads into ground egress.",
    know: [
      "Use it for an engine fire, prop strike, chip light, if you're likely to depart the prepared surface, or for any other serious ground emergency.",
      "PCL OFF shuts the engine down. The firewall handle (front cockpit only) then mechanically closes the firewall valves for fuel, hydraulic fluid and bleed air.",
      "Pull the handle up 2 to 2.5 inches, after lifting and rotating its guard. Pushing it back down resets the valves.",
      "Once the PCL is in cutoff, never try a relight by moving it back to IDLE. It can do serious damage to the engine.",
      "Then decide: stay in the cockpit, or run Emergency Ground Egress. The egress procedure starts only after the aircraft is stopped and the engine is shut down.",
    ],
    src: "NFM 1-17, 1-21, 2-17, 3-4, 3-5; PCL EE-5",
  },

  "ground-egress": {
    t: "Emergency Ground Egress",
    what: "Getting out quickly after a ground emergency, once the aircraft is stopped and the engine is shut down. Normally you go over the left side through the opened canopy. The CFS is the backup, for when the canopy won't open or you have to go out the right side.",
    know: [
      "Safe the seats first. ISS goes to SOLO so pulling one handle can't fire both seats, and the seat pins go in (BOTH) so jumping out doesn't set off the seat.",
      "Normal exit is over the left side. Use the CFS only if the canopy won't open (a latch failure, or damage after an off-runway landing) or you have to go out the right side.",
      "Before firing the CFS: oxygen mask on and visor down to protect against fragments. Each handle shatters only its own transparency, so both handles must be pulled to clear both.",
      "If the CFS fails and the canopy is stuck locked, ejection (0/0 capable) may be the only way out. Pull the seat pin and stay fully strapped in before pulling the handle.",
      "Releasing with the quick-release lever lets the hoses and leads pull free as you climb out. Electrical switches go off before you leave.",
      "TW-5 uses a set call-and-response for the CFS so both pilots pull together. Know it from FWOP Appendix D.",
    ],
    src: "NFM 1-48, 3-5, 3-6 (Fig 3-1); PCL EG-23; FWOP App D (D-3)",
  },

  "cfs-ejection-crm": {
    t: "CFS and Ejection CRM",
    what: "How two pilots coordinate the canopy fracturing system and ejection. The ISS setting decides who goes when, and the time available decides whether you call it or just pull.",
    know: [
      "ISS (rear cockpit, left console): BOTH means either handle ejects both seats, rear first, 0.37 seconds apart. SOLO means only the seat pulled. CMD FWD means the front ejects both and the rear ejects only itself.",
      "With the rear cockpit occupied, never fly in SOLO. You could get an unsequenced ejection, front seat first, and injure the rear occupant. Use SOLO when flying solo and for ground egress.",
      "Immediate ejection: there's no time to talk. Either pilot pulls, trying to say EJECT at the same time. The seat sequence takes 1.06 seconds (front) and .69 seconds (rear).",
      "Time-critical ejection: on the first “EJECT” of the “EJECT, EJECT, EJECT” call, get into position. On the third, both pull. If the initiator doesn't pull, the other pilot does.",
      "Controlled ejection: the PIC sets up the jet, PCL OFF, and makes the call. Recommended airspeed is 125 to 180 KIAS. Minimums are 2000 feet AGL (controlled) and 6000 feet AGL (uncontrolled).",
      "Lost ICS: three bangs on the canopy, then grab and pull (FTI). TW-5 also has its own wording for discussing an ejection versus commanding one. See FWOP Appendix D.",
    ],
    src: "NFM 1-54, 1-55, 3-40, 3-43; FTI §702; FWOP App D (D-3, D-4)",
  },

  "abort-takeoff": {
    t: "Abort Takeoff",
    what: "Rejecting the takeoff on the runway: power to IDLE and brake to a stop. The priority throughout is directional control.",
    know: [
      "Abort if you can't keep directional control, or if any emergency affecting safety of flight happens before Max Abort Speed. The decision also depends on runway length and condition, weather and traffic.",
      "Typical reasons: blown tire, streaming fuel, fire light, chip light, fluctuating oil pressure, rapidly rising ITT, a bird strike, or anything that looks abnormal or unsafe.",
      "At 60 KIAS, torque must be at or above the computed minimum power. If it's not, abort. Either pilot can call the abort: “Abort, Abort, Abort” over the ICS.",
      "Braking: use one smooth application, increasing as airspeed drops. Be very careful above 80 KIAS. If directional control problems start, release the brakes, then reapply carefully. There's no anti-skid.",
      "After a maximum-effort stop with suspected hot brakes, keep clear of congested areas and don't set the parking brake. Don't call for a raised barrier. If one is up, steer around it.",
    ],
    src: "NFM 2-29, 3-5, 3-7; PCL EF-3; FTI §505, §701; FWOP App D (D-2)",
  },

  "departs-surface": {
    t: "Aircraft Departs Prepared Surface",
    what: "You're about to run off the runway or taxiway into dirt or grass. The NFM answer is to shut the engine down before you get there.",
    know: [
      "If it looks likely you'll depart the prepared surface, run Emergency Engine Shutdown on the Ground. It's one of that procedure's listed triggers.",
      "TW-5: if you lose directional control on the takeoff roll, priority is getting airborne, without moving the gear or flaps. If you're too slow or it isn't safe, shut down as soon as you see you're departing.",
      "Consider immediate ejection for high speed, a large angle off centerline, bad terrain ahead, an imminent impact, or a possible rollover. The FTI example is above 45 knots in a 45 degree crab, about to flip.",
      "If a raised barrier is in your path, steer around it, even if that means leaving the prepared surface, or eject before you hit it.",
      "After you stop, the unprepared surface or damage may jam the canopy. Be ready to egress with the CFS.",
    ],
    src: "NFM 3-4, 3-7; PCL EE-5; FTI §702; FWOP App D (D-2)",
  },
});

Object.assign(SYL_TOPICS, {
  "efato": {
    t: "Engine Failure Immediately After Takeoff",
    what: "The engine quits right after liftoff with runway still ahead of you. It is one of the most time-critical EPs: you have little altitude, little airspeed, and seconds to decide between landing straight ahead and ejecting.",
    know: [
      "Indications: total loss of power and a fairly rapid airspeed decay. You need a positive nose-down pitch change right away to hold a safe flying airspeed.",
      "Decision: enough runway straight ahead means land on it. Not enough runway means consider immediate ejection; an early eject decision may be the best option.",
      "Memory item holds 110 KNOTS (MINIMUM). PCL choice: IDLE uses the drag of the not-yet-feathered prop; OFF reduces the sink rate.",
      "With hydraulic pressure lost, gear and flaps will not come down normally, which is why the emergency gear handle is in the procedure. Gear and flaps stay where they were when the engine quit.",
      "Never trade aircraft control for troubleshooting or emergency gear extension. Expect touchy brakes above 80 KIAS.",
      "FTI lists an engine failure right after takeoff as a case where immediate ejection may be appropriate. No time for three EJECT calls.",
    ],
    src: "NFM 3-7, 3-8; PCL EF-6, EF-7; FTI §702",
  },

  "efdf": {
    t: "Engine Failure During Flight",
    what: "The engine fails in flight and you have to decide quickly: airstart, forced landing, or eject. Your altitude when it quits sets how much time you have. Every action is about saving energy and getting the prop feathered.",
    know: [
      "Primary indications: loss of power and airspeed, with N1, torque and ITT decaying fast. N1 reads 0% within about 5 seconds (it can't display below 8%). The prop heads toward feather.",
      "Annunciators: GEN, FUEL PX and OIL PX warnings, then OBOGS FAIL. PMU FAIL and CKPT PX may also come on. Hydraulics decay as the engine spools down, so gear and flaps may not move.",
      "Zoom: above 150 KIAS, pull 2 G to a 20° climb, lead the glide speed by about 20 KIAS, then push over at 0 to +0.5 G. Below 150 KIAS, decelerate level instead.",
      "Zoom gains 603 to 915 ft from 200 KIAS and 1180 to 1576 ft from 250 KIAS. Zoom-to-eject (no pushover) adds about 200 ft more.",
      "The prop won't feather until the PCL is fully OFF, and glide is poor until it does. In the sim, the IP simulates PCL OFF by setting 4–6% torque.",
      "No airstart below 2000 ft AGL, and don't delay the eject decision there. With a failed engine, stay at or above 2000 ft AGL unless you're on profile with the runway in sight.",
    ],
    src: "NFM 3-7, 3-8, 3-14; PCL EE-25, EE-26; FTI §706",
  },

  "airstart-overview": {
    t: "Airstarts: Immediate vs PMU NORM vs PMU OFF",
    what: "The T-6B has three approved airstarts, and all of them use the starter. The PMU's status picks the procedure. Only try one if the engine didn't fail from fire or a mechanical problem.",
    know: [
      "Immediate Airstart (PMU NORM), a memory item: use it at low altitude when you need thrust now, or when there's no time for the full checklist.",
      "PMU NORM airstart is the primary method. It is less sensitive to how fast you move the PCL, and starts run cooler at lower airspeeds. Use it if PMU FAIL is not lit.",
      "PMU OFF (manual) airstart is only for a PMU malfunction (PMU FAIL lit). Workload goes up because you meter fuel by hand with the PCL.",
      "Not warranted: fire, mechanical failure, oil system malfunction, chip light or FOD. Not recommended below 2000 ft AGL. Think twice if you're on a minimum glide profile, since every attempt costs altitude.",
      "Envelope: 125-200 KIAS from sea level to 15,000 ft, and 135-200 KIAS from 15,001 to 20,000 ft. Higher and slower means a hotter ITT peak.",
      "Expect about 1200 ft lost per attempt at 125 KIAS, about 40 seconds to complete, and useful power 40 seconds after starter engagement. Afterward, the starter must go to NORM so the generator comes online.",
    ],
    src: "NFM 3-14, 3-15, 3-16; FTI §706",
  },

  "immediate-airstart": {
    t: "Immediate Airstart (PMU NORM)",
    what: "A memory airstart for when the engine quits low or you need thrust right now. You skip the setup items and go straight to PCL OFF, starter, and PCL to IDLE, then clean up the switches once it's running.",
    know: [
      "Run the Immediate Airstart memory item. PCL OFF comes first and matters most: it feathers the prop and keeps fuel from entering early. The starter, ignition, boost pump and PMU logic all depend on it.",
      "With the PMU in NORM, ignition and the boost pump come on automatically during the start. With the PMU off, the igniters must be selected manually.",
      "No N1 rise within 5 seconds of the starter means suspected mechanical failure. Stop and go to the unsuccessful branch (PCL OFF, firewall handle, forced landing or eject).",
      "Bring the PCL to IDLE above 13% N1. Don't go above IDLE until N1 stabilizes near 67%, or the extra fuel can overtemp the engine. No ITT rise within 10 seconds of fuel flow means PCL OFF.",
      "Expect more than 1200 ft lost per attempt. The prop unfeathers about 20 seconds after N1 reaches 45%, and useful power arrives 40 seconds after starter engagement.",
      "Non-memory cleanup: confirm boost pump and ignition ON, starter NORM, bleed air NORM, GEN on (above 30 amps is expected), OBOGS. Then fly the PEL.",
    ],
    src: "NFM 1-21, 3-16, 3-17, 3-18; PCL EE-21, EE-26",
  },

  "pmu-norm-airstart": {
    t: "PMU NORM Airstart",
    what: "A starter-assisted restart after the engine quits, with the PMU still working. It's the primary airstart: it's less sensitive to how fast you move the PCL, and lower airspeeds give cooler starts. This is the full, read-from-the-PCL version. The Immediate Airstart is the memory shortcut.",
    rec: [
      "The engine has failed in flight: loss of power and airspeed, with N1, torque and ITT decaying (see Engine Failure During Flight).",
      "The PMU FAIL warning is not lit. If it is, you need the PMU OFF Airstart instead.",
      "The failure wasn't caused by fire or mechanical failure, and you have the altitude. Airstarts aren't recommended below 2000 ft AGL and have only been demonstrated at 20,000 ft MSL and below.",
      "Consider not trying at all if you're on a minimum glide profile to a field. Repeated attempts cost too much altitude.",
    ],
    doRef: "PCL EE-27",
    do: [
      "PCL – OFF",
      "Confirm: START, IGN, BOOST PUMP and PMU circuit breakers (left front console) – IN; FIREWALL SHUTOFF handle – DOWN",
      "BLEED AIR INFLOW switch – OFF",
      "BOOST PUMP switch – ON",
      "IGNITION switch – ON",
      "STARTER switch – AUTO/RESET",
      "PCL – IDLE, above 13% N1",
      "Engine instruments – monitor ITT, N1 and oil pressure",
      "If unsuccessful: PCL – OFF, FIREWALL SHUTOFF handle – PULL, Forced Landing or Eject",
      "If successful: PCL as required after N1 reaches idle (about 67% N1), STARTER – NORM, GEN – verify ON (reset if necessary), BLEED AIR INFLOW – NORM, OBOGS as required, PEL – EXECUTE",
    ],
    know: [
      "Expect to lose about 1200 ft per attempt at 125 KIAS. The start takes about 40 seconds, and useful power is available 40 seconds after starter engagement.",
      "Bleed air OFF because starting with it in NORM or HI can make the ITT up to 40 °C hotter.",
      "Start limits: N1 rise within 5 seconds, nothing above IDLE until about 67% N1, PCL OFF if no ITT rise within 10 seconds.",
      "Starter to NORM is the critical after-start step. In MANUAL the generator stays offline and the battery drains in under 10 minutes. Expect more than 30 amps after the start.",
      "Caution: the boost pump left ON continuously damages the engine-driven low-pressure fuel pump. Tell maintenance how long it ran.",
    ],
    src: "NFM 3-14 to 3-16, Fig 3-6; PCL EE-26, EE-27",
  },

  "pmu-off-airstart": {
    t: "PMU OFF Airstart",
    what: "The manual airstart, for when the engine has quit and the PMU has failed too. Nothing is automatic: you turn on ignition yourself and meter fuel with the PCL while watching fuel flow, ITT and N1. Workload is higher, so it's recommended only for PMU malfunctions.",
    rec: [
      "The engine has failed in flight (loss of power and airspeed, N1, torque and ITT decaying) and an airstart is warranted.",
      "The PMU FAIL warning is lit. That's what makes this the required airstart instead of PMU NORM.",
      "Same envelope limits as any airstart: not recommended below 2000 ft AGL, and demonstrated only at 20,000 ft MSL and below.",
    ],
    doRef: "PCL EE-29",
    do: [
      "PCL – OFF",
      "PMU switch – OFF",
      "Confirm: START, IGN and BOOST PUMP circuit breakers (left front console) – IN; FIREWALL SHUTOFF handle – DOWN",
      "BLEED AIR INFLOW switch – OFF",
      "BOOST PUMP switch – ON",
      "IGNITION switch – ON",
      "STARTER switch – MANUAL",
      "PCL – at 13% N1 minimum, advance to get initial fuel flow, then slowly to IDLE",
      "Engine instruments – monitor ITT, N1 and oil pressure",
      "If unsuccessful: PCL – OFF, FIREWALL SHUTOFF handle – PULL, Forced Landing or Eject",
      "If successful: PCL as required after N1 reaches idle (about 67% N1), STARTER – NORM, GEN – verify ON (reset if necessary), BLEED AIR INFLOW – NORM, OBOGS as required, PEL – EXECUTE",
    ],
    know: [
      "The critical steps are PMU OFF and ignition ON. PCL OFF before you start matters too: out of OFF, fuel flows without ignition and you'll likely get a hot start.",
      "PCL rate is everything. Too fast gives high ITT and a possible overtemp. Too slow lets N1 roll back as ITT decreases. No ITT rise within 10 seconds of fuel flow: PCL OFF.",
      "Initial fuel flow is about 75 to 80 pph. Same 5-second N1 rule, and nothing above IDLE before about 67% N1.",
      "Starter to NORM after the start, or the generator stays offline and the battery drains in under 10 minutes.",
      "Afterward you're flying PMU OFF: no automatic torque, ITT or N1 limiting, no ground idle, and higher IDLE N1 on rollout.",
    ],
    src: "NFM 3-14, 3-16, 3-17, 3-23, 3-24; PCL EE-28, EE-29",
  },

  "uncommanded-power": {
    t: "Uncommanded Power Changes / Loss of Power",
    what: "The engine isn't giving you the power the PCL asks for: rollback, surges, a stuck-high setting, or a prop going toward feather. The EP tries to recover thrust before you give up and shut the engine down.",
    know: [
      "Causes: PMU scheduling rollback (real or bad inputs), contaminated oil, engine or fuel, a feather dump solenoid failure, or a prop-sleeve touchdown that briefly cuts prop oil pressure.",
      "Rollback looks like lost thrust with lower-than-expected fuel flow and N1 sagging. Contamination can also cause surges or uncontrollable high power.",
      "Mid-range PCL gives the engine its best chance to recover and limits overtorque/overtemp when the PMU goes OFF. Caution: turning the PMU OFF with ITT ≥820 °C can exceed ITT limits.",
      "Pull PROP SYS only if NP is stable below 40%, meaning no upward change for 3 seconds at constant airspeed and torque. The prop should unfeather in 15-20 seconds.",
      "Power check at 125 KIAS clean: if 4-6% torque gives more than 1500 ft/min, add torque (up to 131%) for about 1350-1500 ft/min. If you can't beat 1500 ft/min, set the PCL OFF.",
      "If power is too low for a PEL but limits are OK, consider leaving the engine running at mid range for OBOGS, hydraulics and pressurization. Reset PROP SYS before shutdown, or the prop feathers slowly and the glide suffers.",
    ],
    src: "NFM 3-18, 3-19, 3-20; PCL EE-6, EE-7",
  },

  "prop-feather": {
    t: "Uncommanded Prop Feather",
    what: "A loss of thrust because the propeller feathers by itself while the engine keeps running. It's in the same EP as uncommanded power changes, but the cue is a healthy N1 with NP falling away.",
    know: [
      "Signature: NP drops fast while torque runs high, the prop gets louder, thrust drops noticeably, and the engine or airframe may vibrate.",
      "Cause: usually a bad electrical signal to the feather dump solenoid, which bleeds off oil pressure to the prop pitch mechanism. Pulling PROP SYS removes its power; the prop comes out of feather in 15-20 seconds.",
      "Versus engine failure: N1 drops to 0% within about 5 seconds and ITT decays. Versus compressor stall: bangs, sputtering, and rising ITT.",
      "TW-5 guidance: start with N1 and ITT. If N1 is about 50% or more and ITT isn't falling, use NP, torque and engine noise to sort out a prop feather or stall.",
      "Prop-sleeve touchdown: NP fluctuates, torque rises, thrust drops, vibration. Usually lasts less than 20 seconds, sometimes with a CHIP warning. PMU OFF sends more oil to the prop and may restore control.",
      "Red X's on NP/torque: if caused by a too-fast NP change, cycling the PMU switch NORM then OFF should restore them. A failed sensor won't clear.",
    ],
    src: "NFM 3-8, 3-19, 3-20; PCL EE-6, EE-7; FWOP D-2",
  },

  "pmu-failure": {
    t: "PMU Failure (PMU FAIL / PMU STATUS)",
    what: "The power management unit drops offline and the engine reverts to manual fuel control. You become the torque, ITT and N1 limiter. The mechanical overspeed governor takes over prop governing, including overspeed protection. The checklist lets you try a reset.",
    rec: [
      "PMU FAIL warning and PMU STATUS caution together.",
      "Possibly a step change in power as the fuel management unit reverts to its manual setting.",
      "If power changes on its own beyond that step change, it isn't just a PMU failure. Don't reset; go to Uncommanded Power Changes/Loss of Power.",
      "PMU STATUS alone (no PMU FAIL) is a PMU fault, not a failure. The PMU stays online.",
    ],
    doRef: "PCL EE-13",
    do: [
      "PCL – minimum practical for flight",
      "PMU switch – OFF",
      "To reset: IGN, START and PMU circuit breakers (left front console) – check and reset if necessary",
      "PMU switch – NORM (attempt a second reset if necessary)",
      "If the reset is unsuccessful: PMU switch – OFF",
      "Land as soon as practical",
    ],
    know: [
      "Set the lowest practical power before resetting or switching the PMU OFF, to keep the power shift small. Consider moving the PCL through its full range to see what power you have.",
      "With the PMU off there's no ground idle. Plan for a longer landing distance because of the higher IDLE N1.",
      "PMU fault (PMU STATUS only, PCL EE-15): on the ground, PMU switch OFF then NORM, and find the cause before flight. In flight it means a weight-on-wheels discrepancy, and no reset is possible.",
    ],
    src: "NFM 3-22, 3-23; PCL EE-12 to EE-15",
  },

  "chip": {
    t: "Chip Detector Warning",
    what: "The red CHIP warning means the chip detector has found possible metal in the engine oil, which can mean something is coming apart inside. If the contamination is bad, the engine can quit with little or no further warning.",
    know: [
      "Run the Chip Detector memory item: set the minimum power needed to reach the ELP, leave the PCL alone, and fly a PEL. Higher power can make the problem worse.",
      "Treat it as an impending engine failure; time is your enemy. The longer it runs, the more likely it quits, so expedite to high key with power.",
      "In the PEL, don't turn the boost pump and ignition ON for a chip light. It could relight a damaged engine when you don't want it to.",
      "If the engine then fails, an airstart is not warranted. Go to the forced landing or eject.",
      "A CHIP warning can also come with a prop-sleeve touchdown, or after power-on or inverted departures that load the engine. Land as soon as conditions permit and get the engine inspected.",
    ],
    src: "NFM 3-19, 3-21, 3-23, 3-51; PCL EE-17; FTI §704, §706",
  },

  "oil": {
    t: "Oil System Malfunction / Low Oil Pressure",
    what: "The engine's oil supply isn't right: low or fluctuating pressure, temperature out of limits, or oil visibly leaking. Without oil the engine will fail, so most cases end in a PEL with minimal power changes.",
    know: [
      "Red OIL PX: 40 psi or below above IDLE, 15 psi or below at IDLE, or 15-40 psi at IDLE for 5 seconds or more (both red and amber light).",
      "Amber OIL PX: 15-40 psi at IDLE, or 40-90 psi for 10 seconds above IDLE. Normal steady-state pressure is 90 to 120 psi; less than 90 psi at flight idle or above means an oil system malfunction.",
      "Amber alone while maneuvering: stop the maneuver and check pressure. Normal pressure means press on, because a single momentary blink can be SCU sensitivity.",
      "Red light, amber lasting 5 seconds, fluctuating pressure, or oil temperature out of limits (10 to 105 °C in flight): minimum PCL to make the ELP, no unneeded PCL movement, fly the PEL.",
      "OIL PX with pressure under 5 psi: check the OIL TRX breaker, which may be reset. Red and amber with a normal gauge reading means the SCU failed, not the oil system.",
      "No airstart if the engine quits from an oil problem, and no boost pump or ignition ON in the PEL. Avoid side-slipping, since leaking oil can coat the windshield.",
    ],
    src: "NFM 1-6, 1-14, 3-23, 3-24, 3-50, 3-51, 5-7; PCL EE-18, EE-19; FTI §706",
  },

  "low-fuel-pressure": {
    t: "Low Fuel Pressure",
    what: "Fuel pressure to the engine is low. The red FUEL PX warning means the boost pump didn't catch it automatically. Fuel starvation can quit the engine, so you head for a PEL and turn the boost pump on.",
    know: [
      "FUEL PX comes on when feed pressure is below 10 psi and the boost pump fails to engage automatically. If pressure fluctuates at or below 10 psi, the BOOST PUMP advisory cycles on and off.",
      "The boost pump engages automatically on low pressure only with the PCL above IDLE. It also comes on whenever the starter runs or you select it ON.",
      "Causes: blocked fuel line, failed low-pressure pump, fuel leak, failed low-pressure switch, or a failed oil scavenge pump.",
      "Run the Low Fuel Pressure memory item (PEL, then boost pump ON). If FUEL PX stays on, the high-pressure pump is suction feeding, which is limited to 10 hours.",
      "Don't reset a popped BOOST PUMP breaker unless a bigger emergency demands it.",
      "FUEL PX plus boost pump during inverted flight: stop the inverted maneuvers and write it up after the flight.",
    ],
    src: "NFM 1-21, 1-24, 3-30; PCL EC-2, EC-3",
  },

  "fuel-system-failures": {
    t: "Fuel System Failures",
    what: "This covers the NFM Section III fuel EPs: low fuel pressure, high fuel flow, fuel imbalance, low fuel level, a leaking wing, and a fuel probe malfunction. Only low fuel pressure and high fuel flow have memory items.",
    know: [
      "High fuel flow (800 PPH or greater): fuel system malfunction, possible engine failure, fly the PEL. High power with high ITT may worsen it; cutting power with ITT in limits could flame out.",
      "FUEL BAL: autobalance keeps the wings within 20 pounds. The caution means more than 30 pounds difference for over 2 minutes, or an autobalance fault (probe/EDM).",
      "Manual balance (non-memory): verify the imbalance, look for leaks, one FUEL BAL breaker reset, then MAN/RESET and MANUAL FUEL BAL toward the low tank. If it won't balance, count that fuel as trapped.",
      "Never manually balance with FP FAIL lit: the gauge can be wrong and you may cause an imbalance. A failed probe can read low or drop suddenly. Land as soon as practical if you can't verify fuel.",
      "L/R FUEL LO: about 110 pounds (16 gallons) usable left in that wing. These use optical sensors, independent of the probes.",
      "Leaking wing: select the non-leaking tank so you burn the leaking side first, switch over once it's empty, and land as soon as possible. A full one-sided imbalance is still controllable, with heavier stick forces.",
    ],
    src: "NFM 1-21, 1-23, 1-24, 3-30, 3-31; PCL EC-5, EC-7, EC-9, EC-11",
  },
});

// Group C topics: fire/smoke, systems, landing EPs, ejection (FAM2104–FAM2105).
// Every number traces to the src line of its topic.
Object.assign(SYL_TOPICS, {
  "fire-in-flight": {
    t: "Fire Warning in Flight",
    what: "A red FIRE light means the engine-compartment sensors detected high heat. It means a fire is possible. Your first job is to decide whether the fire is confirmed.",
    know: [
      "Confirmed = FIRE light plus any of: smoke, flames, engine vibration, unusual sounds, high ITT, or fluctuating oil pressure, oil temperature or hydraulic pressure.",
      "A FIRE light by itself is unconfirmed. Never shut down an engine for an unconfirmed fire. Fly a PEL and keep looking for secondary indications.",
      "A bleed air leak can trigger the light. Pulling the PCL toward IDLE may put it out, but you may still need power to reach the ELP.",
      "Only one loop lit (top or bottom half) while the other loop tests good may be a false warning. Test the system when conditions permit.",
      "Confirmed: PCL OFF, then the firewall handle (cuts fuel, hydraulic fluid and bleed air). Fire out: Forced Landing. Still burning or landing impractical: eject.",
      "Technique: don't ask the IP for secondaries. Say what you are checking (outside, EICAS, N1/ITT/TQ/oil/hyd) and call it confirmed or unconfirmed.",
    ],
    src: "NFM 3-21, 1-20/1-21; PCL EE-11; VT-6 Standards p. 53 (technique)",
  },

  "smoke-fume": {
    t: "Smoke and Fume Elimination / Electrical Fire",
    what: "Use this for smoke or fumes from an electrical fire or from ECS contamination. It protects your breathing first, then removes the source (bleed air, then electrical power).",
    know: [
      "The OBOGS check (the CAMI) gives you oxygen under pressure so fumes stay out of the mask. Then descend below 10,000 ft MSL as required, so you can depressurize.",
      "RAM/DUMP doesn't shut off bleed air (it also turns defog off). That's why BLEED AIR INFLOW goes OFF next, which kills an ECS smoke source.",
      "If smoke/fire persists, turn BAT and GEN off. OBOGS dies once the main battery is depleted. Use the CFS only with mask on and visor down.",
      "If you can identify the faulty item, turn it off or pull its circuit breaker. You can't reach the hot battery bus circuit breakers in flight.",
      "If it stops, restore power only as required. NFM prefers recovering without electrical power. In IMC, the AUX BAT powers BFI, FIRE 1 and VHF for about 30 minutes.",
      "No power means emergency gear extension and no gear/flap indicators. Land as soon as possible. If smoke threatens aircraft control, the CFS or ejection is your option.",
    ],
    src: "NFM 3-21/3-22; PCL ED-19",
  },

  "hydraulic": {
    t: "Hydraulic System Malfunctions",
    what: "One engine-driven pump pressurizes the main system and the emergency accumulator to 3000 ±120 psi. The gear, gear doors, flaps, speed brake and nosewheel steering need more than 1800 psi. The checklist gets you slow, gets the gear down while you still can, and gets you on the ground.",
    rec: [
      "HYD FL LO caution: reservoir below about 1 quart. Combined with pressure below 1800 psi, or pressure falling toward 0 psi, treat the normal gear, flaps, speed brake and nosewheel steering as unavailable.",
      "EHYD PX LO caution: emergency accumulator at or below 2400 ±150 psi. Treat the emergency gear and flap extension as inoperative.",
      "Pressure out of limits or falling toward 0 psi with neither caution lit: engine-driven pump failure, or partial failure.",
      "Pressure reads 0 psi or another abnormal value but everything works: suspect the pressure transmitter.",
    ],
    doRef: "PCL EA-3",
    do: [
      "Hydraulic pressure – CHECK",
      "Airspeed – 150 KIAS or below",
      "Landing gear handle – DOWN",
      "Flaps – EXTEND (as required)",
      "Land as soon as practical",
    ],
    know: [
      "Below 1800 psi you'll need the Landing Gear Emergency Extension. Once the gear is extended that way, the gear and flaps can't retract.",
      "HYD FL LO with 0 psi: check the HYD SYS breaker on the battery bus panel (left front console). If it's open, you may reset it.",
      "A slow leak on the emergency side can drain both systems and force a gear-up landing. Unless fuel range is a factor, lower the gear before the fluid runs out.",
    ],
    src: "NFM 1-29, 3-31, 3-32; PCL EA-3",
  },

  "gear-emer-ext": {
    t: "Landing Gear Emergency Extension",
    what: "Pulling the EMER LDG GR handle isolates the main hydraulic system. The emergency accumulator then extends the gear and lets you lower the flaps. It's a one-way trip: nothing retracts afterward.",
    rec: [
      "You don't start here from an indication. Another checklist sends you: Landing Gear Malfunction, Hydraulic System Malfunctions, Battery Bus Inoperative, or Battery and Generator Failure.",
      "Typical triggers: hydraulic pressure below 1800 psi, gear that won't indicate fully down with the handle down, or a battery bus failure.",
      "Safe indications afterward (with electrical power): two green main gear lights, two red main gear door lights, a green nose gear light and a red light in the gear handle.",
    ],
    doRef: "PCL EA-11 to EA-13",
    do: [
      "Airspeed – reduce to 150 KIAS or below",
      "Gear handle – DOWN",
      "EMER LDG GR handle – PULL",
      "Landing gear down indicator lights – CHECK",
      "Flaps – as required",
      "If indications are unsafe: Landing with Unsafe Gear Indications checklist – EXECUTE",
    ],
    know: [
      "The handle takes about .75 inches of pull at more than 80 lbs. It works even if the gear handle won't go DOWN.",
      "As accumulator pressure drops, gear and flap movement may be slow and EHYD PX LO may come on.",
      "After an engine-compartment fire, extending the gear may cause the nose gear to fail on touchdown.",
      "Once stopped, if any gear light shows unsafe, don't taxi or tow until the gear pins are in. Don't land or taxi across raised arresting cables with the main gear doors open.",
    ],
    src: "NFM 1-29, 3-52.1; PCL EA-11 to EA-13",
  },

  "obogs": {
    t: "OBOGS Fail / OBOGS Failure–Overtemp–Physiological Symptoms",
    what: "OBOGS FAIL means the oxygen system has failed: heat exchanger, concentrator, bleed air supply, electrical interface, or a big leak. Bad breathing gas leads to hypoxia. Fix it or switch to the bottle.",
    know: [
      "OBOGS FAIL also comes on if both supply levers are OFF with the engine running. OBOGS fails if the engine isn't running or the battery fails.",
      "OBOGS FAIL (ED-3) isn't memory. If the levers were off or you find a leak and it goes out, continue. Otherwise, run the physiological checklist.",
      "OBOGS TEMP means a heat exchanger failure, which is a system failure. A failure can also show only as symptoms: confusion, lethargy, tingling, euphoria, headache, impaired vision.",
      "Green ring: about 10 minutes of oxygen, can't be shut off, takes up to 40 lbs of pull. It's required above 10,000 ft cockpit altitude and optional at or below.",
      "Reach 10,000 ft MSL before the bottle runs out. From 23,500 ft and lower, 1350 ft/min gets you there in 10 minutes. Zeolite dust (coughing, white dust) also means failure.",
      "Mask must be on before using the CFS or ejecting. If symptoms persist and you feel unsafe to land, stay below 10,000 ft MSL as long as practical before ejecting.",
    ],
    src: "NFM 3-35/3-36; PCL ED-3, ED-5",
  },

  "trim": {
    t: "Trim System Malfunctions / Runaway Trim",
    what: "Three cases: runaway trim (a trim motor drives on its own), stuck or failed trim (it won't move when you command it), and TAD failure (no automatic rudder trim). None is memory, but stop a runaway fast and keep the control forces manageable.",
    rec: [
      "Runaway: control forces build that you didn't command, because a trim axis keeps driving.",
      "Stuck or failed: the trim doesn't respond to the trim switch.",
      "TAD FAIL caution: the trim aid device has failed. Automatic rudder trim corrections for power and configuration changes are gone. It adds workload but has no other effect on the mission.",
      "TRIM OFF message: shows with a battery bus failure. Trim is also off while you hold the trim interrupt button or have TRIM DISCONNECT selected.",
    ],
    doRef: "PCL EG-9; NFM 3-37",
    do: [
      "Runaway trim (EG-9): trim interrupt button – depress and hold; airspeed as required to reduce control forces; TRIM DISCONNECT switch – TRIM DISCONNECT; trim interrupt button – release; AIL/EL TRIM or RUD TRIM breaker(s) – pull as required; TRIM DISCONNECT switch – NORM (restores the good axes); controllability check as required.",
      "Stuck/failed trim: TRIM DISCONNECT switch – NORM; AIL/EL TRIM or RUD TRIM breaker(s) – check, reset if open.",
      "TAD failure: TAD breaker (right front console) – check in, or pull and reset (wait at least 15 seconds); TRIM AID switch – engage once TAD FAIL goes out; tell maintenance after landing, even if it reset.",
    ],
    know: [
      "Except at full nose-down trim, 110 to 150 KIAS reduces control forces. Adding power pitches up and yaws left; reducing power pitches down and yaws right. With full nose-down trim, fly as fast as practical.",
      "For an aileron runaway, leave AIL/EL TRIM in. Aileron forces stay light at approach speeds, and you keep pitch trim.",
      "Pulling RUD TRIM also removes the TAD's automatic corrections.",
      "Elevator trim stuck from high speed means about 10 lbs of stick force when you slow for landing. Maximum aileron and rudder trim forces are about 5 and 20 lbs.",
    ],
    src: "NFM 3-37, 3-38; PCL EG-9, EG-10",
  },

  "bfi": {
    t: "Backup Flight Instrument (BFI)",
    what: "A standalone display at the upper right of each instrument panel. It shows attitude, altitude, airspeed, heading and vertical velocity if the electronic displays or aircraft electrical system fail.",
    know: [
      "It normally runs on the battery bus. If the battery bus fails, the AUX BAT (front cockpit) powers it for about 30 minutes, at fixed lighting.",
      "Breakers: STBY INST (front BFI) and AFT STBY (rear BFI), both on the front cockpit battery bus panel, STANDBY section.",
      "The IAC, IRS, MFD/avionics-bus and ADC failure checklists all say to reference the BFI. With ADC FAIL, it's your airspeed/altimeter/VSI along with AOA.",
      "Display failure: fly straight and level, check/reset both breakers, and land as soon as practical if it doesn't return.",
      "Baro knob: push for STD (29.92). FAST ERECT and FAST ALIGN need straight-and-level, unaccelerated flight. The slip/skid mark looks like a short pitch-ladder line.",
    ],
    src: "NFM 1-64/1-65, 1-28 (aux battery), 3-27 to 3-29; PCL EB-11",
  },

  "electrical-failures": {
    t: "Electrical Failures",
    what: "Five PCL checklists: generator inoperative, generator bus inoperative, battery bus inoperative, bus tie inoperative, and battery plus generator failure. The goal is to keep the systems you need to land and to stretch battery power.",
    rec: [
      "GEN warning: generator offline, battery no longer charging. Confirmed dead if voltage is below 25 volts and the ammeter shows a discharge.",
      "GEN BUS warning: the generator bus (and its avionics buses) is actually lost.",
      "BAT BUS warning together with TRIM OFF, OIL PX, HYD FL LO and PMU STATUS messages. The most obvious sign is the UFCP and the center and right MFDs going dark.",
      "BUS TIE caution: the bus tie is open.",
      "Battery and generator failure: the displays, ICS, OBOGS and PMU are gone. Only the BFI, FIRE 1, the IRU and the standby VHF still run, on the aux battery.",
    ],
    doRef: "PCL EB-21 to EB-35",
    do: [
      "Generator inoperative (EB-21): STARTER switch – NORM (BOTH); GEN switch – ON; GEN RESET – hold at least 1 second. Still dead: descend below 10,000 ft MSL as required, GEN switch – OFF (BOTH), BUS TIE – OPEN, land as soon as practical.",
      "Generator bus inoperative (EB-23): BUS TIE switch – NORM; land as soon as practical.",
      "Battery bus inoperative (EB-27): descend below 10,000 ft MSL as required; BUS TIE – OPEN; AUX BAT – ON; standby VHF – ON; Landing Gear Emergency Extension before landing.",
      "Bus tie inoperative (EB-33): BUS TIE switch – NORM. If the caution stays on, land as soon as practical.",
      "Battery and generator failure (EB-35): descend below 10,000 ft MSL as required; AUX BAT – ON; land as soon as possible.",
    ],
    know: [
      "Always check the starter first on a GEN warning. Out of NORM, the generator won't come online, and MANUAL drains the battery in under 10 minutes.",
      "The descent is because losing the battery bus depressurizes the cockpit, and OBOGS dies once the main battery is depleted.",
      "The aux battery powers the BFI and standby VHF tuning for about 30 minutes.",
      "With the battery dead, emergency flaps won't work, normal flaps retract when the battery bus goes, and gear and flap indicators lose power. Plan on the emergency gear extension.",
    ],
    src: "NFM 1-28, 3-24 to 3-27; PCL EB-21 to EB-35",
  },

  "avionics-failures": {
    t: "Avionics Failures",
    what: "Failures of the IAC, IRS, UFCP, BFI display, EDM, ADC, AOA computer, ICS and transponder/ADS-B. Most follow the same pattern: confirm in both cockpits, use backups, check breakers, and land as soon as practical if it doesn't come back.",
    rec: [
      "IAC: blank or erratic MFDs, or synchronization errors. Front-cockpit trouble points to IAC1, rear-cockpit trouble to IAC2.",
      "EDM FAIL warning, or EDM A/B INOP advisory: engine data is partly or fully missing from the EICAS page.",
      "ADC FAIL warning, or ADC A/B INOP advisory: primary airspeed, altimeter and VSI are bad or missing.",
      "Loss of ICS/audio: you can't hear the other cockpit or the radios.",
      "AOA computer failure, UFCP failure (blank entry windows) and IRS failure (lost attitude or heading) each have their own PCL page.",
    ],
    doRef: "PCL EB-1 to EB-19",
    do: [
      "Every display failure: confirm indications in both cockpits, use alternate sources or the BFI, and check the applicable circuit breakers.",
      "IAC failure (EB-3): BFI as required; NORM/REPEAT switch – NORM (both cockpits); IAC1 and IAC2 breakers – check, reset if open. Still failed: pull the failed IAC breaker and reset it after 5 seconds. Still failed: land as soon as practical.",
      "EDM fail (EB-13): EDM breakers – check, reset if open. Engine displays don't return: land as soon as practical.",
      "ADC failure (EB-15): BFI as required; ADC breaker – check, reset if open.",
      "Loss of ICS/audio (EB-17): COMM lead to the auxiliary cord (affected cockpit); AUDIO breakers – check, reset if open. No audio: EMR/NRM switch – EMR (both).",
      "AOA computer failure (EB-19): AOA breaker – check, reset if open; land as soon as practical.",
    ],
    know: [
      "“Reset” means resetting a breaker that's already open. Think about what you'd lose before you open or reset any breaker.",
      "Never select REPEAT in a cockpit with working MFDs. You may lose all MFD information in both cockpits.",
      "With ADC FAIL, the TAD, aural gear warning and Mode C are lost too. Expect PMU STATUS after landing.",
      "With EDM FAIL, the engine, fuel, electrical, hydraulic and pressurization CAS messages are no longer valid.",
      "EMR gives unamplified VHF and no UHF audio, so think about losing UHF before you select it.",
    ],
    src: "NFM 3-27 to 3-30; PCL EB-1 to EB-19",
  },

  "pel": {
    t: "Precautionary Emergency Landing (PEL)",
    what: "An ELP to a hard-surface runway while the engine still makes power but may fail. Get to high key fast, using power to fix low energy. In FAM21 the EP ends when you say “PEL – Execute.”",
    know: [
      "Use it for signs of possible engine failure or when a checklist directs: chip, oil, unconfirmed fire, vibration, fuel/prop problems. Every minute the engine runs, failure gets likelier.",
      "High key: 2500–3000 ft AGL (recommended), about the one-third point of the runway, gear down. Low key: 1500 ft AGL abeam touchdown. Base key: 600–800 ft AGL.",
      "Plan to intercept at or below high key at 120 KIAS minimum. Fly 120 KIAS minimum until final and 110 KIAS minimum on final. Practice PELs use 4–6% torque.",
      "Check the VSI clean at 125 KIAS with 4–6% torque. If it's over 1500 ft/min, add torque (up to 131%). If you still can't get under 1500 ft/min, PCL OFF.",
      "Boost pump and ignition: don't turn them ON for oil, chip, fire or FOD, since an instant relight is unwanted. If the engine quits on the PEL, go to Forced Landing.",
      "Don't delay configuration to fix low energy. Add power instead. Flaps TO no sooner than low key, LDG only when landing is assured.",
    ],
    src: "NFM 3-46 to 3-51; PCL EE-23; FTI §703–704; JPPT FAM21 Syllabus Note 2e",
  },

  "forced-landing": {
    t: "Forced Landing",
    what: "An ELP flown with no engine: it failed and an airstart wasn't tried or didn't work. It looks like a PEL, but you fix low energy by delaying gear/flaps or shortcutting the pattern, not with power. In FAM21 it ends at “Forced Landing – Execute.”",
    know: [
      "PEL = power available. Forced landing = no or insufficient power. Clean glide ~125 KIAS gives ~2 NM per 1000 ft. Gear down: ~105 KIAS, ~1.6 NM.",
      "Eject if no suitable landing area is in reach. Landing on an unprepared surface or ditching is only for when ejection isn't possible, and then gear stays up.",
      "ORM 3-2-1: don't go below 2000 ft AGL unless on profile, runway in sight and able to maneuver. Decide at 300 ft, gear down by 200 ft, centerline by 100 ft.",
      "Consider ejecting if you can't hold 120 KIAS minimum until final and 110 KIAS minimum on final. Flaps need the emergency gear extension, and LDG flaps add a lot of drag.",
      "A feathered prop floats more than 4–6% practice torque, so expect a longer flare and rollout. No nosewheel steering. The canopy may ice or fog.",
    ],
    src: "NFM 3-46/3-47; PCL EE-32/EE-33; FTI §703, §706; JPPT FAM21 Syllabus Note 2e",
  },

  "controlled-ejection": {
    t: "Controlled Ejection",
    what: "A planned ejection when you have time but landing isn't an option. You and the IP control when and where it happens, so there's time to prepare yourselves and the aircraft. The checklist isn't memory and is done as time and conditions permit.",
    rec: [
      "There's no warning light for this. It's a decision that the aircraft can't be landed safely, but you still have time.",
      "Examples from the FTI: landing with unsafe gear where only the nose gear is down and locked, or damage that leaves you too fast to land safely.",
      "A high-altitude engine failure (for example, above 10,000 ft AGL) with no chance of a relight can also be run with this checklist.",
      "If time runs out, it becomes a time-critical or immediate ejection. Don't let the checklist delay the handle.",
    ],
    doRef: "PCL EG-25",
    do: [
      "Notify crewmember of decision to eject (BOTH)",
      "Altitude – 2000 ft AGL minimum (recommended)",
      "Airspeed – 125–180 KIAS (recommended)",
      "Distress call – TRANSMIT; transponder – 7700",
      "Loose equipment – STOW; visor – DOWN; oxygen mask and helmet – fastened and tight, chin strap fastened (BOTH)",
      "Leg restraint garters – CHECK; harness – LOCKED; ADU mode selector valve – as required (BOTH)",
      "Turn the aircraft toward an uninhabited area",
      "PCL – OFF",
      "Assume proper position: head back against the headpad, shoulders and back against the seat, elbows in, legs flat on the seat pad and extended but not rigid",
      "Execute EJECT",
    ],
    know: [
      "Avoid ejecting with a sink rate. At low altitude, trade airspeed for altitude if you can.",
      "Use the engine-off glide distance to judge where the aircraft will come down, and point it at an unpopulated area.",
      "TW-5 has its own crew-coordination wording and designated controlled-ejection areas (one over water, one over land) with routing and altitude limits. Know them from FWOP §10.11 and Appendix D for the brief.",
    ],
    src: "NFM 3-43; PCL EG-25; FTI §702; FWOP §10.11, App D",
  },

  "immediate-ejection": {
    t: "Immediate Ejection (EJECT)",
    what: "Ejecting right now, because impact is seconds away or the aircraft can't be controlled. The single CAMI is the handle. The decision and the timing are what save you.",
    know: [
      "If the aircraft isn't controllable, eject at any speed, altitude or attitude. The seat is zero/zero and handles sink rates to 10,000 ft/min, but decide early anyway.",
      "Recommended minimums: 6000 ft AGL for uncontrolled ejection (OCF) and 2000 ft AGL for controlled ejection.",
      "Immediate: either pilot says EJECT while pulling. A full EJECT x3 call takes longer than the seat sequence (1.06 s front, 0.69 s rear). The #1 seat failure is not pulling.",
      "Time critical: on the first EJECT, get into position. On the third, both pull. Without ICS: three bangs on the canopy, then grab and pull. If the other pilot doesn't pull in time, pull it yourself.",
      "Examples: OCF at low altitude, engine failure right after takeoff, or a runway departure above 45 knots in a 45° crab about to flip.",
      "Pull sharply toward the abdomen with elbows in. Mask on, visor down, skin covered, because CFS shards may be hot. Over terrain above 8000 ft MSL, use the MOR handle.",
    ],
    src: "NFM 3-20, 3-39 to 3-44; PCL EG-27; FTI §702; FWOP App D",
  },
});

const SYL_TOPIC_OF = {
  // discuss items (JPPT wording)
  "Checklist challenge-action response format": "checklist-car",
  "Dual concurrence/response CRM": "dual-concurrence",
  "Memorized checklists": "memorized-checklists",
  "Ground Handling signals": "ground-signals",
  "Safety check/call prior to cockpit entry and departing aircraft": "safety-check",
  "Blindfold cockpit check": "blindfold",
  "No start": "no-start",
  "Hung start": "hung-start",
  "Hot start": "hot-start",
  "Loss of start ready light during start sequence": "st-ready",
  "Battery bus light during start": "batt-bus-start",
  "Fire warning on ground": "fire-ground",
  "Emergency engine shutdown on the ground": "emer-shutdown-ground",
  "Emergency ground egress": "ground-egress",
  "CFS and ejection CRM": "cfs-ejection-crm",
  "Abort takeoff": "abort-takeoff",
  "Aircraft departs prepared surface": "departs-surface",
  "Engine failure immediately after takeoff": "efato",
  "Engine failure during flight": "efdf",
  "Immediate air-start": ["immediate-airstart", "airstart-overview"],
  "PMU NORM air-start": "pmu-norm-airstart",
  "PMU OFF air-start": "pmu-off-airstart",
  "Un-commanded power changes/loss of power": "uncommanded-power",
  "Un-commanded prop feather": "prop-feather",
  "Chip detector warning": "chip",
  "Oil system malfunction or low oil pressure": "oil",
  "Low fuel pressure": "low-fuel-pressure",
  "Hydraulic system malfunctions": "hydraulic",
  "Landing gear emergency extension": "gear-emer-ext",
  "OBOGS fail message": "obogs",
  "Runaway trim": "trim",
  "Precautionary emergency landing (PEL)": "pel",
  "BFI": "bfi",
  "Smoke and fume elimination": "smoke-fume",
  "Fire warning in flight": "fire-in-flight",
  "Forced landing": "forced-landing",
  "Controlled ejection": "controlled-ejection",
  "Immediate ejection": "immediate-ejection",
  // block MIF items (JPPT wording)
  "Abort Start": ["abort-start", "no-start", "hung-start", "hot-start", "st-ready", "batt-bus-start"],
  "Fire Warning on Ground (Fire Annunciator Illuminated)": "fire-ground",
  "Emergency Engine Shutdown on the Ground": "emer-shutdown-ground",
  "Emergency Ground Egress": "ground-egress",
  "Abort Takeoff": "abort-takeoff",
  "Engine Failure Immediately After Takeoff": "efato",
  "Engine Failure During Flight": "efdf",
  "PMU NORM Airstart": ["pmu-norm-airstart", "airstart-overview"],
  "PMU OFF Airstart": "pmu-off-airstart",
  "Uncommanded Prop Feather": "prop-feather",
  "Immediate Airstart": ["immediate-airstart", "airstart-overview"],
  "Uncommanded Power Changes/LOP": "uncommanded-power",
  "Fire Warning in Flight (Fire Annunciator Illuminated)": "fire-in-flight",
  "Smoke and Fume Elimination": "smoke-fume",
  "PMU Failure": "pmu-failure",
  "Chip Detector Warning": "chip",
  "Oil System Malfunction or Low Oil Press": "oil",
  "Electrical Failures": "electrical-failures",
  "Avionics Failures": "avionics-failures",
  "Fuel System Failures": ["fuel-system-failures", "low-fuel-pressure"],
  "Hydraulic System Failures": "hydraulic",
  "OBOGS System Fail": "obogs",
  "Trim System Malfunctions": "trim",
  "Controlled Ejection": "controlled-ejection",
  "Immediate Ejection": "immediate-ejection",
  "Precautionary Emergency Landing": "pel",
  "Landing Gear Emergency Extension": "gear-emer-ext",
  "Forced Landing": "forced-landing",
  "Special Syllabus Requirements": "ssr",
};

const SYL_TOPIC_EP = {
  "abort-start": "abort-start", "no-start": "abort-start", "hung-start": "abort-start", "hot-start": "abort-start",
  "st-ready": "abort-start", "batt-bus-start": "abort-start",
  "fire-ground": "emer-shutdown-ground", "emer-shutdown-ground": "emer-shutdown-ground", "departs-surface": "emer-shutdown-ground",
  "ground-egress": "emer-ground-egress",
  "abort-takeoff": "abort",
  "efato": "eng-fail-after-takeoff", "efdf": "eng-fail-flight",
  "immediate-airstart": "immediate-airstart",
  "uncommanded-power": "uncommanded-power", "prop-feather": "uncommanded-power",
  "chip": "chip-detector", "oil": "low-oil-pressure", "low-fuel-pressure": "low-fuel-pressure",
  "obogs": "obogs-failure", "pel": "pel", "forced-landing": "forced-landing",
  "fire-in-flight": "fire-in-flight", "smoke-fume": "smoke-fume", "immediate-ejection": "eject",
};

// ---------- extra brief topics named in the VT-6 sim briefing guides ----------
Object.assign(SYL_TOPICS, {
  "checklist-study": {
    t: "Quad-fold & TW-5 Checklist Study Guide",
    what: "The quad-fold is the checklist you actually use in the cockpit. The TW-5 Checklist Study Guide adds the challenge–response wording and local calls, and it is for study only. Chair-fly with it until you can run everything from the quad-fold alone.",
    know: [
      "The study guide is never used during a graded sim or flight. Its job is to get you to the point where the quad-fold is all you need.",
      "Challenges match NATOPS wording. You may say the full name for an acronym, such as “Battery” for BAT switch or “Generator” for GEN switch.",
      "You are expected to memorize the required crew and radio calls for the Contact sims. Anything not in quotes in the guide is a silent check or action.",
      "Not covered by the guide: Before Exterior Inspection, Exterior Inspection, High IOAT at Start and Before Leaving Aircraft. Run those from the PCL or quad-fold.",
      "Before Leaving Aircraft is skipped in the sim because of time. Still stow your fittings and cords, take every piece of gear, and do the pins check before you climb out.",
      "Bring to every Contact event: gloves, kneeboard, NATOPS, PCL, Contact FTI, IFG, quad-fold and your EKB. SNAs also bring harness, G-suit, helmet and mask. Full strap-in is required only in the 2100 block.",
    ],
    src: "TW-5 Checklist Study Guide (COMTRAWINGFIVEINST 3710.17D), Encl. (1); FTI §401",
  },

  "start-notes": {
    t: "Other Engine-Start Items (NFM Section II)",
    what: "Beyond the abort criteria in Section III, the normal Engine Start procedure has its own warnings and notes. These are the details the IP will ask about once you know the start EPs.",
    know: [
      "Abort the start if anything abnormal happens, if the PCL is moved before N1 reaches 60%, or if ST READY goes out after the starter is set to AUTO/RESET.",
      "To terminate a start: PCL to OFF, or reselect AUTO/RESET. If the start began with the PCL in OFF, reselecting AUTO/RESET aborts it.",
      "If the PCL is moved to cutoff after the engine has started and it's spooling down, don't try a relight by moving the PCL back to idle.",
      "Compressor-instability noises during the start are acceptable as long as the PMU lets the start continue. Aural tones are silent until N1 passes 50%.",
      "After any aborted start, PMU or manual, run the Motoring Run Procedure in Section III.",
      "High IOAT at start (above 80 °C): motor the engine with the PMU OFF to cool it before starting. Maximum IOAT for a start is 80 °C.",
    ],
    src: "NFM 2-14, 2-17, 3-4",
  },

  "abort-braking": {
    t: "Maximum Braking, Abort Speed & Brake Energy",
    what: "Every takeoff has a speed above which you can't abort and still stop on the remaining runway, and a braking speed above which the brakes can't absorb the energy. You compute both before takeoff from NFM Appendix A, and you need to know how they fit together.",
    know: [
      "Maximum Abort Speed: the highest speed at which you can start an abort and stop in the remaining runway. It assumes 3 seconds to decide and select idle and 3 more to get on the brakes. Speed can grow by up to 20 knots in those 6 seconds.",
      "Maximum Braking Speed (VB): the highest speed you can stop from without exceeding the brakes' design energy absorption (3.96 million ft-lb).",
      "If Max Abort Speed is higher than VB minus 20 knots, then VB minus 20 knots becomes your abort speed. If the abort speed is above rotation speed, VR becomes the abort speed.",
      "Charts: Figure A3-2 (brake energy limits / max braking speed) and Figures A3-3 to A3-5 (max abort speed, flaps UP, TO and LDG). Runway condition matters, so a wet runway (RCR 12) gives a lower abort speed than a dry one.",
      "Maximum braking: one smooth, steady application that increases as you slow. Be very careful above 80 KIAS. There's no anti-skid, so don't brake until the weight is fully on the wheels.",
      "Stop braking at the first sign of directional-control trouble, then reapply carefully. Most blown tires happen before spin-up or below 40 knots. Heavy pressure below 20 knots can lock the brakes.",
      "After a max-effort stop with hot brakes, stay out of congested areas and don't set the parking brake.",
    ],
    src: "NFM 2-29, A3-2, Figs A3-2 to A3-5; NFM 3-5",
  },

  "ejection-mindset": {
    t: "Ejection Mindset & Culture",
    what: "In peacetime, pilots have died staying with an aircraft to fix a mistake or a malfunction. The FTI's point: when ejection is warranted, don't spend the rest of your life trying to recover. Know which of the three ejection situations you are in, based on how much time you have.",
    know: [
      "Immediate: seconds from impact or from a badly hampered ground egress. Say EJECT if you can while you pull. There's no time for the three calls.",
      "Time critical: the most likely case, and the preferred one. You have a moment to diagnose, point the jet at an unpopulated area, slow to 125–180 KIAS and get into position. First EJECT: position. Third: both pull.",
      "Controlled (planned): rare. Examples are landing with only the nose gear down, or damage that makes it too fast to land. There's time for the full checklist, coordination with chase, SDO/RDO and ATC, and choosing the area.",
      "Loss of ICS: an immediate ejection works the same. For time-critical and controlled ejections, three bangs on the canopy, then grab and pull. The other pilot grabs the handle and stands by.",
      "If the initiator doesn't pull in a reasonable time, the other pilot does. You have no duty to save the aircraft beyond what NATOPS and your training require.",
      "ORM 3-2-1 (see Forced Landing) sets the altitude gates for continuing an ELP below 2000 ft AGL instead of ejecting.",
    ],
    src: "FTI §702–703; NFM 3-43",
  },
});
