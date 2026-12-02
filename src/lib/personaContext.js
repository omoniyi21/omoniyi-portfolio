import { createContext, useContext } from "react";

// Who the homepage is reading for: "hiring" or "building". It lives above
// the routes because the toggle sits in the header while the hero copy,
// the work pile and the LaunchKit popup on the homepage follow it.
export const PersonaContext = createContext({ persona: "hiring", setPersona: () => {} });

export function usePersona() {
  return useContext(PersonaContext);
}
