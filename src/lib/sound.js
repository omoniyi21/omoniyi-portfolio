import { isSoundOn } from "./soundPreference";

// The site's sounds, made in the browser with the Web Audio API so there
// is nothing to download. Browsers only allow sound after someone clicks,
// which suits us: every sound here answers a click.
//
// snap: a short, muted click, the paper clip closing on a slip of paper.
// It is a placeholder until a real recording replaces it; swapping it
// means changing only this file.
let context;

function audio() {
  if (typeof window === "undefined") return null;
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return null;
  context = context || new Context();
  if (context.state === "suspended") context.resume();
  return context;
}

export function playSnap() {
  if (!isSoundOn()) return;
  try {
    const ac = audio();
    if (!ac) return;
    // 30ms of noise that dies away fast, narrowed to a mid "tick" band.
    const length = Math.floor(ac.sampleRate * 0.03);
    const buffer = ac.createBuffer(1, length, ac.sampleRate);
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < length; i++) samples[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 5);
    const source = ac.createBufferSource();
    source.buffer = buffer;
    const band = ac.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 2200;
    band.Q.value = 1.1;
    const volume = ac.createGain();
    volume.gain.value = 0.28;
    source.connect(band);
    band.connect(volume);
    volume.connect(ac.destination);
    source.start();
  } catch {
    // Sound is a nicety: if the browser refuses, the click still works.
  }
}
