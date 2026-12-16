import type { IconName, Phase } from "./types";

export interface CheckItem {
  id: string;
  text: string;
  danger?: boolean;
}

export const CHECKLIST: { phase: Phase; icon: IconName; items: CheckItem[] }[] = [
  {
    phase: "prepare",
    icon: "firstaid",
    items: [
      { id: "kit", text: "Keep a kit at your workstation: flashlight, spare batteries, charged power bank, water, a small first-aid pouch." },
      { id: "contacts", text: "Save the key contacts in your phone and on a paper card in your kit." },
      { id: "role", text: "Know your role in the safety plan." },
      { id: "route", text: "Walk the route to the assembly point once, in daylight." },
      { id: "radio", text: "Check where the team's battery or hand-crank radio is kept." },
      { id: "nocandles", text: "No candles in the kit: open flames near plants and solvents are a fire risk.", danger: true },
    ],
  },
  {
    phase: "respond",
    icon: "flashlight",
    items: [
      { id: "stop", text: "Stop. Stay where you are. Switch on your flashlight." },
      { id: "plugs", text: "Don't touch plugs, pumps or equipment, especially near water. Power can come back at any second.", danger: true },
      { id: "stairs", text: "Take the stairs, never the lift." },
      { id: "assembly", text: "Meet at the assembly point and let your floor lead know you're there." },
      { id: "generator", text: "Generators only run outside, set up by trained staff. Indoors, carbon monoxide can kill.", danger: true },
      { id: "checkon", text: "Check on the people around you. Plants can wait, you come first." },
      { id: "battery", text: "Save your phone battery: calls for what matters, radio for news." },
    ],
  },
  {
    phase: "recover",
    icon: "power",
    items: [
      { id: "order", text: "Wait for the restart order: safety, climate, water, lights, lab, e-shop." },
      { id: "losses", text: "Note any losses calmly and share them with the team, no blame." },
      { id: "debrief", text: "Join the debrief: what went well, what was hard, one idea to improve." },
      { id: "care", text: "Rest, talk about it, and reach out to the support line if you need to." },
      { id: "refill", text: "Refill your kit: batteries, power bank, water." },
    ],
  },
];

const KEY = "verdana-stay-rooted-checklist-v1";

export function loadChecked(): Record<string, boolean> {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") ?? {};
  } catch {
    return {};
  }
}

export function saveChecked(v: Record<string, boolean>): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* ignore */
  }
}
