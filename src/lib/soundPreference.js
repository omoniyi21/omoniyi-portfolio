// One source of truth for "should the site make sound?". Sound is on by
// default, plays only in answer to a click (never on hover or on its own),
// and the on-site switch turns it off and is remembered, the same way the
// motion switch works (see motionPreference.js).
const KEY = "omoniyi-sound";
const EVENT = "soundpreferencechange";

export function isSoundOn() {
  if (typeof window === "undefined") return false;
  try { return localStorage.getItem(KEY) !== "off"; } catch { return true; }
}

export function setSoundOn(on) {
  try { localStorage.setItem(KEY, on ? "on" : "off"); } catch { /* private mode: session only */ }
  window.dispatchEvent(new Event(EVENT));
}

export function onSoundPreferenceChange(callback) {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
}
