import { isSoundOn } from "./soundPreference";
import pageTurnWebm from "../assets/sounds/page-turn.webm";
import pageTurnMp3 from "../assets/sounds/page-turn.mp3";
import dashWebm from "../assets/sounds/dash.webm";
import dashMp3 from "../assets/sounds/dash.mp3";
import blinkWebm from "../assets/sounds/blink.webm";
import blinkMp3 from "../assets/sounds/blink.mp3";

// The site's sounds. Each one answers a click (never a hover, a page load or
// anything that happens on its own) and the footer switch turns them all off
// (see soundPreference.js).
//
// page turn: a quick flick of paper, opening an Observation.
// dash:      a short whoosh of air, switching hiring <-> building.
// blink:     a soft blip, Dio's eye blinking on the Studio curtain.
//
// They are tiny recordings (2 to 7 KB each, made with earshot from its
// flick/paper, dash/air and blip/soft designs), in Opus (webm) with an mp3
// fallback for browsers that can't play it. They load on the first click
// anywhere, so the first sound isn't late. To swap one, replace its two files.
const SOUNDS = {
  pageTurn: { webm: pageTurnWebm, mp3: pageTurnMp3, volume: 0.45 },
  dash: { webm: dashWebm, mp3: dashMp3, volume: 0.4 },
  blink: { webm: blinkWebm, mp3: blinkMp3, volume: 0.5 },
};

let context;
let format;
const buffers = {};
const loading = {};

function audio() {
  if (typeof window === "undefined") return null;
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  context = context || new Context();
  if (context.state === "suspended") context.resume();
  return context;
}

function pickFormat() {
  if (format) return format;
  const probe = typeof document !== "undefined" ? document.createElement("audio") : null;
  format = probe?.canPlayType('audio/webm; codecs="opus"') ? "webm" : "mp3";
  return format;
}

function load(name) {
  if (buffers[name]) return Promise.resolve(buffers[name]);
  if (loading[name]) return loading[name];
  const ac = audio();
  if (!ac) return Promise.resolve(null);
  loading[name] = fetch(SOUNDS[name][pickFormat()])
    .then((response) => response.arrayBuffer())
    .then((data) => new Promise((resolve, reject) => ac.decodeAudioData(data, resolve, reject)))
    .then((buffer) => { buffers[name] = buffer; return buffer; })
    .catch(() => null)
    .finally(() => { delete loading[name]; });
  return loading[name];
}

// Fetch every sound once, on the first click anywhere, while sound is on.
export function primeSounds() {
  if (!isSoundOn()) return;
  Object.keys(SOUNDS).forEach(load);
}

if (typeof window !== "undefined") {
  window.addEventListener("pointerdown", primeSounds, { once: true, capture: true });
}

function play(name, delay = 0) {
  if (!isSoundOn()) return;
  try {
    const ac = audio(); // called inside the click, so the browser allows it
    if (!ac) return;
    const clicked = ac.currentTime;
    load(name).then((buffer) => {
      if (!buffer || !isSoundOn()) return;
      const source = ac.createBufferSource();
      source.buffer = buffer;
      const volume = ac.createGain();
      volume.gain.value = SOUNDS[name].volume;
      source.connect(volume);
      volume.connect(ac.destination);
      // Timed from the click; if loading took longer, play right away.
      source.start(Math.max(ac.currentTime, clicked + delay / 1000));
    });
  } catch {
    // Sound is a nicety: if the browser refuses, the click still works.
  }
}

export const playPageTurn = () => play("pageTurn");
export const playDash = () => play("dash");
// `delay` (ms) lines the blip up with the eye's blink on the curtain.
export const playBlink = (delay = 0) => play("blink", delay);
