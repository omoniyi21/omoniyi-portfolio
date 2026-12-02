import { useMemo, useState } from "react";
import { PersonaContext } from "../../lib/personaContext";

export default function PersonaProvider({ children }) {
  const [persona, setPersona] = useState("hiring");
  const value = useMemo(() => ({ persona, setPersona }), [persona]);
  return <PersonaContext.Provider value={value}>{children}</PersonaContext.Provider>;
}
