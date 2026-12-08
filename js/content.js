/* All the words. Kept separate so jokes can be added without touching logic. */
window.TT = window.TT || {};

TT.facts = [
  "Sahur is the meal eaten before dawn during Ramadan. In parts of Indonesia, people walk the streets drumming to wake everyone up for it. Tung Tung is that tradition with a promotion.",
  "The wooden drum he's named after is a kentongan, a hollow slit drum. 'Tung' is roughly the sound it makes. So technically his name is a sound effect.",
  "The meme blew up in early 2025 as part of the 'Italian brainrot' wave, alongside Tralalero Tralala and Bombardiro Crocodilo.",
  "Scientists estimate the average person hits snooze 3 times. Tung Tung estimates he knocks 3 times. Coincidence? Yes.",
  "He has never once been late. Mostly because he is the reason everyone else is on time.",
  "Fact: the word 'Sahur' is shouted at roughly the same volume as a fire alarm, but with more love.",
  "Tung Tung does not own an alarm clock. Alarm clocks own a poster of Tung Tung.",
  "If you hear three knocks and nobody's there, that's just your conscience telling you to drink water.",
  "His bat has never been used for baseball. It refuses to talk about its past.",
  "Rumour: he once woke up a rooster. The rooster has not crowed since out of respect.",
  "Number of times he has said 'five more minutes': zero. Number of times he has heard it: infinite.",
  "Tung Tung's favourite food is whatever you were about to eat for sahur. He's there first.",
  "He knocks in triplets because two knocks is a delivery driver and four knocks is a police officer.",
  "Noise-cancelling headphones were invented in 2025. (They were not. But they should have been.)"
];

TT.trending = [
  ["Tung Tung vs Monday", 9821],
  ["'Sahur' but it's a lo-fi beat to study to", 7412],
  ["Tung Tung joins the group chat at 3:01 AM", 6890],
  ["POV: you said 'one more episode'", 5530],
  ["Tung Tung tries to knock on a revolving door", 4108]
];

TT.timeline = [
  { tag: "Long ago", real: true, title: "The Original Night Shift",
    text: "Long before memes, communities across Indonesia woke neighbours for sahur by walking the streets with drums, pans and kentongan. Loud, rhythmic, and impossible to sleep through. This part is real, and honestly very wholesome." },
  { tag: "Early 2025", real: true, title: "The Clip Drops",
    text: "A short AI-made video of a wooden figure with a bat and a chant of 'Tung tung tung tung tung tung tung tung tung sahur' starts spreading on TikTok. The internet does what the internet does." },
  { tag: "Spring 2025", real: true, title: "Brainrot Cinematic Universe",
    text: "Tung Tung becomes a core member of the 'Italian brainrot' cast. Fan games, edits, plushies, Roblox experiences and drawing tutorials arrive faster than anyone can explain them to their parents." },
  { tag: "Lore (fake)", real: false, title: "The Great Snooze War",
    text: "Legend says a man pressed snooze 47 times. Tung Tung knocked 48. The man is now a morning person and runs marathons. He doesn't want to talk about it." },
  { tag: "Lore (fake)", real: false, title: "The Revolving Door Incident",
    text: "He tried to knock on a revolving door. He has been spinning since Tuesday. Please do not push him; he's almost done." },
  { tag: "Lore (fake)", real: false, title: "Retirement Rumours",
    text: "Tung Tung announced his retirement at 3:00 AM. Nobody was awake to hear it, so it didn't count. He's still working." },
  { tag: "Now", real: false, title: "You Are Here",
    text: "You opened a fan site about a wooden drum man. He knows. He's outside. Three knocks." }
];

TT.captions = [
  ["ME: I'LL WAKE UP ON MY OWN", "TUNG TUNG: SURE YOU WILL"],
  ["NOBODY:", "TUNG TUNG AT 2:59 AM: *STRETCHES*"],
  ["WHEN THE ALARM IS SILENT", "BUT THE NEIGHBOURHOOD IS NOT"],
  ["\"5 MORE MINUTES\"", "TUNG TUNG: I DON'T KNOW HER"],
  ["MY SLEEP SCHEDULE", "TUNG TUNG'S SCHEDULE"],
  ["DOOR: EXISTS", "TUNG TUNG: TUNG TUNG TUNG"],
  ["WHEN YOU HEAR 3 KNOCKS", "AND YOU LIVE ALONE"],
  ["TEACHER: NO PHONES IN CLASS", "MY PHONE AT 3 AM: TUNG TUNG TUNG"]
];

TT.topMemes = [
  { id: "m1", text: "Tung Tung doesn't knock. Doors just open out of fear.", votes: 312 },
  { id: "m2", text: "My mom: 'Who's at the door at 3 AM?' Me: 'You don't want to know.'", votes: 276 },
  { id: "m3", text: "He knocked once. The echo did the other two.", votes: 241 },
  { id: "m4", text: "Ringing the doorbell is for amateurs. Tung Tung brought percussion.", votes: 188 },
  { id: "m5", text: "Sleep paralysis demon saw Tung Tung and asked for a later shift.", votes: 165 }
];

TT.hallOfFame = [
  ["Pak Kentong", "Woke an entire apartment block with 3 knocks. Building now has a fan club."],
  ["The Rooster", "Retired after losing the 2025 Who-Wakes-Who championship."],
  ["Snooze Button", "Pressed 4,000 times. Still undefeated at being ignored."],
  ["You, probably", "Read this far. Honourable mention."]
];

TT.knockQuips = [
  "Someone two streets away just sat up in bed.",
  "A cat has filed a noise complaint.",
  "That one woke the snooze button.",
  "Perfect rhythm. Grandma approves.",
  "The moon flinched.",
  "Three more houses awake. Two pretending not to be.",
  "Your neighbour's Wi-Fi rebooted out of respect."
];

/* Text adventure. Each node: text, choices [label, next]. Endings have `end` key. */
TT.adventure = {
  start: { tag: "Chapter 1 · 2:58 AM", text: "You are Tung Tung. Your bat is polished, your voice is warmed up, and the whole street is asleep. A cat watches you from a wall, judging.",
    choices: [["Start at house #1 like a professional", "house1"], ["Ask the cat for advice", "cat"], ["Practise your 'SAHUR' at full volume first", "practise"]] },
  cat: { tag: "The Consultant", text: "The cat blinks slowly. You take this as: 'Go to the house with the light on. Someone's lying about being asleep.'",
    choices: [["Trust the cat", "light"], ["Never trust a cat", "house1"]] },
  practise: { tag: "Warm-Up", text: "You shout 'SAHUR' once. Every light on the street flicks on. A dog starts howling in harmony. Technically, job done.",
    choices: [["Take a bow", "endChoir"], ["Pretend that wasn't you", "house1"]] },
  house1: { tag: "House #1", text: "A sign on the door reads 'DO NOT KNOCK. WE ARE AWAKE.' You hear snoring. Loud snoring.",
    choices: [["Knock three times (classic)", "classic"], ["Knock in morse code", "morse"], ["Slide a note under the door", "note"]] },
  classic: { tag: "House #1", text: "TUNG. TUNG. TUNG. The snoring stops. A voice says 'five more minutes.' You have heard this sentence 10,000 times. You know what to do.",
    choices: [["Knock a fourth time (forbidden)", "endForbidden"], ["Wait exactly five minutes, then come back", "endPatient"]] },
  morse: { tag: "House #1", text: "You knock out ... --- ... (SOS). The family wakes up, panics, and calls a neighbour, who also wakes up. Efficiency +200%.",
    choices: [["Do the same to the whole street", "endMorse"]] },
  note: { tag: "House #1", text: "The note says 'SAHUR'. They'll read it at 9 AM. You have failed in the most polite way possible.",
    choices: [["Accept defeat", "endPolite"], ["Knock anyway", "classic"]] },
  light: { tag: "The House With the Light", text: "A teenager is wide awake, playing a game. They look at you through the window. You look at them. Neither of you says anything for a long time.",
    choices: [["Knock to remind them about sahur", "endGamer"], ["Ask if you can play one round", "endSquad"]] },
  endChoir: { end: "The Dawn Choir", text: "The dog, the cat and three uncles form a band. They tour Southeast Asia. You are their drummer. ENDING: The Dawn Choir." },
  endForbidden: { end: "The Fourth Knock", text: "The fourth knock echoes across dimensions. Somewhere, an alarm clock becomes self-aware. ENDING: The Fourth Knock." },
  endPatient: { end: "The Patient One", text: "You come back. They're up, eating, and offer you a plate. Best sahur of your life. ENDING: The Patient One." },
  endMorse: { end: "Signal Boost", text: "The whole street wakes up in 40 seconds. A local newspaper calls you 'concerningly efficient'. ENDING: Signal Boost." },
  endPolite: { end: "Too Polite", text: "You go home. You lie awake. For the first time ever, YOU are the one who can't sleep. ENDING: Too Polite." },
  endGamer: { end: "Respawn", text: "They pause the game, wake the family, and say thanks. You gain +1 respect and an achievement nobody can see. ENDING: Respawn." },
  endSquad: { end: "Squad Up", text: "You join the lobby. You carry the team with a bat. Nobody on the street wakes up, but you're on the leaderboard. ENDING: Squad Up." }
};

TT.achievements = [
  { id: "first", name: "First Knock", desc: "Press the big KNOCK button." },
  { id: "k100", name: "Neighbourhood Watch", desc: "Reach 100 knocks in the clicker." },
  { id: "k10k", name: "City-Wide Alarm", desc: "Reach 10,000 knocks in the clicker." },
  { id: "rush20", name: "Perfect Rhythm", desc: "Score 20+ in Wake-Up Rush." },
  { id: "end1", name: "Storyteller", desc: "Find any adventure ending." },
  { id: "endAll", name: "Completionist", desc: "Find every adventure ending." },
  { id: "meme", name: "Meme Lord", desc: "Download a meme." },
  { id: "pads", name: "Percussionist", desc: "Play every soundboard pad." },
  { id: "egg", name: "Who Typed That?", desc: "Find a hidden easter egg." },
  { id: "facts", name: "Fact Machine", desc: "See every random fact." }
];
