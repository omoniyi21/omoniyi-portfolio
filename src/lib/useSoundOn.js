import { useEffect, useState } from "react";
import { isSoundOn, onSoundPreferenceChange } from "./soundPreference";

export default function useSoundOn() {
  const [on, setOn] = useState(() => isSoundOn());
  useEffect(() => onSoundPreferenceChange(() => setOn(isSoundOn())), []);
  return on;
}
