import { END, type Phase, type Role, type Scene } from "./types";

export const PHASES: Phase[] = ["prepare", "respond", "recover"];

export const PHASE_INFO: Record<
  Phase,
  { name: string; idea: string; tagline: string; intro: string }
> = {
  prepare: {
    name: "Prepare",
    idea: "The roots",
    tagline: "Before: kit, contacts, roles, plan.",
    intro: "A normal week at the farm. The best time to get ready is when nothing is wrong.",
  },
  respond: {
    name: "Respond",
    idea: "The emergency lamp",
    tagline: "During: calm, safety, the right reflexes.",
    intro: "The power is out. Breathe. You know what to do, and you're not alone.",
  },
  recover: {
    name: "Recover",
    idea: "The calm after",
    tagline: "After: restart in order, debrief, take care.",
    intro: "The lights are back. Now we restart slowly, and we look after each other.",
  },
};

export const ROLES: Record<Role, { name: string; where: string }> = {
  grower: { name: "Grower", where: "Grow floors, Vaise farm" },
  lab: { name: "Lab technician", where: "Extraction lab, ground floor" },
  shop: { name: "Shop advisor", where: "Verdana shop, Lyon centre" },
};

export const STORY: Scene[] = [
  // ───────────── PREPARE ─────────────
  {
    id: "p-kit",
    phase: "prepare",
    icon: "flashlight",
    kicker: "Monday, 8:40",
    title: "build your blackout kit",
    text: "At the morning huddle, your team lead asks everyone to keep a small blackout kit at their workstation. What goes in first?",
    choices: [
      {
        id: "torch",
        label: "A flashlight, spare batteries and a charged power bank",
        outcome: "good",
        points: 3,
        feedback: "Light you can trust, and a way to keep your phone alive. That's the heart of a good kit.",
      },
      {
        id: "candles",
        label: "Candles and a box of matches",
        outcome: "risky",
        points: 0,
        danger: true,
        feedback: "Candles feel cosy, but an open flame in the dark is a real fire risk, especially near dry plants and lab solvents. A flashlight does the job safely.",
      },
      {
        id: "nothing",
        label: "Nothing. The farm surely has backup power",
        outcome: "ok",
        points: 1,
        feedback: "The site has some backup, but it powers safety systems, not your desk. A small personal kit means you're never stuck in the dark.",
      },
    ],
    next: "p-contacts",
  },
  {
    id: "p-contacts",
    phase: "prepare",
    icon: "phone",
    kicker: "Monday, 11:15",
    title: "save the numbers that matter",
    text: "HR shares the key contacts: your floor lead, the site safety line and emergency numbers. Where do you keep them?",
    choices: [
      {
        id: "both",
        label: "In my phone and on a small paper card in my kit",
        outcome: "good",
        points: 3,
        feedback: "Phones run out of battery and networks can drop. A paper card always works.",
      },
      {
        id: "phone",
        label: "In my phone only",
        outcome: "ok",
        points: 1,
        feedback: "A good start. Add a paper copy too: in a long outage, your battery is precious.",
      },
      {
        id: "later",
        label: "I'll look them up if something happens",
        outcome: "risky",
        points: 0,
        feedback: "In a blackout, the intranet and the internet may both be down. Saving them now takes two minutes.",
      },
    ],
    next: "p-role",
  },
  {
    id: "p-role",
    phase: "prepare",
    icon: "assembly",
    kicker: "Wednesday, 14:00",
    title: "know your role",
    text: "The safety plan gives everyone a role and an assembly point.",
    roleText: {
      grower:
        "The safety plan gives everyone a role. On the grow floors, you're the one who checks that nobody is left between the shelves of floor 6.",
      lab: "The safety plan gives everyone a role. In the lab, you're the one who makes sure the extraction area is left safe and closed.",
      shop: "The safety plan gives everyone a role. In the shop, you're the one who guides customers calmly to the exit.",
    },
    choices: [
      {
        id: "learn",
        label: "Read my role and walk to the assembly point once",
        outcome: "good",
        points: 3,
        feedback: "Walking the route once in daylight makes it easy to find in the dark. Your body will remember.",
      },
      {
        id: "ask-later",
        label: "Ask my floor lead when it happens",
        outcome: "ok",
        points: 1,
        feedback: "Your floor lead will help, but they'll have a lot to handle. Knowing your role frees them up.",
      },
      {
        id: "someone-else",
        label: "Someone else will handle it",
        outcome: "risky",
        points: 0,
        feedback: "Everyone has a small part. If each person counts on someone else, gaps appear. Your part matters.",
      },
    ],
    next: "p-radio",
  },
  {
    id: "p-radio",
    phase: "prepare",
    icon: "radio",
    kicker: "Friday, 16:30",
    title: "plan how you'll get news",
    text: "A colleague asks: if the mobile network goes down too, how would we know what's going on?",
    choices: [
      {
        id: "radio",
        label: "A battery or hand-crank radio in the team kit",
        outcome: "good",
        points: 3,
        feedback: "Radio keeps working when networks don't. Authorities share official updates there.",
      },
      {
        id: "social",
        label: "Social media on my phone",
        outcome: "ok",
        points: 1,
        feedback: "It can help while it works, but rumours spread fast and the network may drop. Keep a radio as backup.",
      },
      {
        id: "wait",
        label: "We'll just wait and see",
        outcome: "risky",
        points: 0,
        feedback: "Not knowing makes waiting harder. A simple radio brings calm and real information.",
      },
    ],
    next: "r-dark",
  },

  // ───────────── RESPOND ─────────────
  {
    id: "r-dark",
    phase: "respond",
    icon: "flashlight",
    kicker: "Tuesday, 10:12",
    title: "the lights go out",
    text: "The LEDs cut all at once. The fans stop. For a second, everything is quiet and dark.",
    roleText: {
      grower: "On floor 6, the LEDs cut all at once. The fans stop. The rows of plants disappear into the dark.",
      lab: "In the lab, the screens go black and the extractor fans stop. For a second, everything is quiet.",
      shop: "In the shop, the lights and the till go off. A few customers look at you.",
    },
    choices: [
      {
        id: "stop",
        label: "Stop, stay where I am and switch on my flashlight",
        outcome: "good",
        points: 3,
        feedback: "Stopping first is the best reflex. Moving fast in the dark is how people get hurt.",
      },
      {
        id: "run",
        label: "Head for the stairs straight away, in the dark",
        outcome: "risky",
        points: 0,
        feedback: "It's natural to want to move, but you could trip or bump into someone. Light first, then move calmly.",
      },
      {
        id: "post",
        label: "Grab my phone to see if it's on the news",
        outcome: "ok",
        points: 1,
        feedback: "Curious is normal, but save your battery. Get light and stay safe first, the news can wait.",
      },
    ],
    next: "r-water",
  },
  {
    id: "r-water",
    phase: "respond",
    icon: "water",
    kicker: "10:18",
    title: "the greenhouses can wait",
    text: "The irrigation pumps are off. A colleague kneels on the wet floor and reaches for the pump's plug to restart it by hand.",
    choices: [
      {
        id: "step-back",
        label: "Ask them calmly to step back and wait for the floor lead",
        outcome: "good",
        points: 3,
        danger: true,
        feedback: "Water and electricity never mix, and power can come back at any second. The plants can wait. You both come first.",
      },
      {
        id: "help",
        label: "Help them, the plants need water",
        outcome: "risky",
        points: 0,
        danger: true,
        feedback: "That's a real electrocution risk. Plants can be replanted, people can't. Never touch plugs or equipment in the wet.",
      },
      {
        id: "ignore",
        label: "Leave them to it and go",
        outcome: "risky",
        points: 0,
        feedback: "Looking out for each other is part of the plan. A calm word can prevent an accident.",
      },
    ],
    next: "r-assembly",
  },
  {
    id: "r-assembly",
    phase: "respond",
    icon: "assembly",
    kicker: "10:25",
    title: "meet at the assembly point",
    text: "Your floor lead's voice: \"Everyone, meet at the assembly point in the courtyard. Take your time.\"",
    choices: [
      {
        id: "stairs",
        label: "Take the stairs with my flashlight and check on the person next to me",
        outcome: "good",
        points: 3,
        feedback: "Calm steps, light on the floor, and a colleague by your side. Exactly that.",
      },
      {
        id: "lift",
        label: "Take the lift, it's quicker",
        outcome: "risky",
        points: 0,
        danger: true,
        feedback: "Lifts can stop between floors when the power drops or returns. Always take the stairs.",
      },
      {
        id: "bag",
        label: "Go back for my bag and coat first",
        outcome: "ok",
        points: 1,
        feedback: "Your things will still be here. If they're right next to you, take them. Otherwise, go now.",
      },
    ],
    next: "r-generator",
  },
  {
    id: "r-generator",
    phase: "respond",
    icon: "fuel",
    kicker: "11:40",
    title: "the generator idea",
    text: "The outage is lasting. Someone suggests bringing the small petrol generator inside the lab to keep the extracts cool.",
    choices: [
      {
        id: "outside",
        label: "Say no: generators only run outside, set up by trained staff",
        outcome: "good",
        points: 3,
        danger: true,
        feedback: "Right. A generator indoors fills the room with carbon monoxide, which you can't see or smell. It can kill within minutes.",
      },
      {
        id: "window",
        label: "Fine, if we open a window",
        outcome: "risky",
        points: 0,
        danger: true,
        feedback: "An open window isn't enough. Carbon monoxide builds up fast. Generators only run outdoors, far from openings.",
      },
      {
        id: "lead",
        label: "Not my call, I'll mention it to the floor lead",
        outcome: "ok",
        points: 2,
        feedback: "Raising it is good. Even better: say clearly that it must never run indoors.",
      },
    ],
    next: "r-colleague",
  },
  {
    id: "r-colleague",
    phase: "respond",
    icon: "users",
    kicker: "12:05",
    title: "check on each other",
    text: "At the assembly point, a new colleague is pale and quiet. It's their second week.",
    roleText: {
      shop: "Outside the shop, an older customer is pale and quiet. They say they don't know how to get home.",
    },
    choices: [
      {
        id: "stay",
        label: "Stay with them and explain calmly what happens next",
        outcome: "good",
        points: 3,
        feedback: "Knowing what comes next is calming. A few kind words make a big difference.",
      },
      {
        id: "calm-down",
        label: "Tell them to calm down, it's just a power cut",
        outcome: "ok",
        points: 1,
        feedback: "You mean well, but \"calm down\" rarely works. Try: \"It might last a few hours. We're ready for that.\"",
      },
      {
        id: "busy",
        label: "Leave them be, everyone deals with it their own way",
        outcome: "risky",
        points: 0,
        feedback: "Some people need space, but checking in costs nothing. Ask: \"Do you want me to stay with you?\"",
      },
    ],
    next: "c-restart",
  },

  // ───────────── RECOVER ─────────────
  {
    id: "c-restart",
    phase: "recover",
    icon: "power",
    kicker: "13:30",
    title: "the power is back",
    text: "After three hours, the lights flicker back on. Everyone wants to restart their machines right away.",
    choices: [
      {
        id: "order",
        label: "Wait for the restart order: safety, climate, water, lights, lab, e-shop",
        outcome: "good",
        points: 3,
        feedback: "Restarting in order avoids overloads and a second outage. Slow is smooth.",
      },
      {
        id: "all",
        label: "Switch everything on at once to save time",
        outcome: "risky",
        points: 0,
        danger: true,
        feedback: "Everything at once can cause a surge and trip the power again, or damage equipment. Follow the order.",
      },
      {
        id: "home",
        label: "Head home, the day is over anyway",
        outcome: "ok",
        points: 1,
        feedback: "If your floor lead says so, great. Otherwise, check in first: your part in the restart matters.",
      },
    ],
    next: "c-plants",
  },
  {
    id: "c-plants",
    phase: "recover",
    icon: "sprout",
    kicker: "14:15",
    title: "some trays didn't make it",
    text: "Without water and air, some young plants have wilted.",
    roleText: {
      lab: "Back in the lab, one batch of extract has to be thrown away. On the grow floors, some young plants have wilted.",
      shop: "The shop's fridge was off for three hours. A few products have to be checked or thrown away.",
    },
    choices: [
      {
        id: "report",
        label: "Note the losses calmly and tell the team, no blame",
        outcome: "good",
        points: 3,
        feedback: "Clear notes help us improve and make insurance simple. Plants regrow. The team did the right thing.",
      },
      {
        id: "bin",
        label: "Throw it all away quickly and move on",
        outcome: "ok",
        points: 1,
        feedback: "Moving on is fine, but write it down first. It helps the team plan better next time.",
      },
      {
        id: "hide",
        label: "Say nothing, it might look bad",
        outcome: "risky",
        points: 0,
        feedback: "Transparency is one of our values. Nobody will blame you for a power cut.",
      },
    ],
    next: "c-debrief",
  },
  {
    id: "c-debrief",
    phase: "recover",
    icon: "chat",
    kicker: "Wednesday, 9:00",
    title: "the debrief",
    text: "The next morning, the team meets to talk about the blackout. What do you bring?",
    choices: [
      {
        id: "share",
        label: "What went well, what was hard, and one idea to improve",
        outcome: "good",
        points: 3,
        feedback: "That's a perfect debrief. Each small idea makes the plan stronger.",
      },
      {
        id: "chat",
        label: "Nothing in the meeting, but I'll vent on the group chat later",
        outcome: "ok",
        points: 1,
        feedback: "Your feelings are valid. Share them in the debrief too, where they can change something.",
      },
      {
        id: "skip",
        label: "Skip it, it's over",
        outcome: "risky",
        points: 0,
        feedback: "Your view counts. The next blackout will go better because of what we learn today.",
      },
    ],
    next: "c-care",
  },
  {
    id: "c-care",
    phase: "recover",
    icon: "care",
    kicker: "Wednesday evening",
    title: "take care of you",
    text: "At home, you feel tired and a little shaky. The day was more stressful than you thought.",
    choices: [
      {
        id: "talk",
        label: "Rest, and talk about it with someone I trust",
        outcome: "good",
        points: 3,
        feedback: "Stress after an event is normal. Talking and resting help it pass. The support line is there too.",
      },
      {
        id: "push",
        label: "Push through, it'll pass",
        outcome: "ok",
        points: 1,
        feedback: "It often does, but you don't have to carry it alone. Be gentle with yourself.",
      },
      {
        id: "hide",
        label: "Keep it to myself, others had it worse",
        outcome: "ok",
        points: 1,
        feedback: "Your feelings count too. Checking in with someone is a strength, not a weakness.",
      },
    ],
    next: END,
  },
];

export const FIRST_SCENE = STORY[0].id;

export const SCENES: Record<string, Scene> = Object.fromEntries(
  STORY.map((s) => [s.id, s]),
);

export function firstSceneOf(phase: Phase): Scene {
  const scene = STORY.find((s) => s.phase === phase);
  if (!scene) throw new Error(`No scene for phase ${phase}`);
  return scene;
}
