import useSoundOn from "../../lib/useSoundOn";
import { setSoundOn } from "../../lib/soundPreference";

// Sits beside the motion switch and uses its look (.motion-toggle).
export default function SoundToggle({ className = "" }) {
  const on = useSoundOn();
  return (
    <button
      type="button"
      className={`motion-toggle ${className}`.trim()}
      aria-pressed={!on}
      onClick={() => setSoundOn(!on)}
    >
      {on ? "mute sounds" : "sound: off"}
    </button>
  );
}
