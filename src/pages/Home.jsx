import { useRef } from "react";
import useSectionReveal from "../lib/useSectionReveal";
import "../lib/reveal.css";

import ObservationsNotebook from "../components/observations/ObservationsNotebook";
import PersonalEffects from "../components/personal-effects/PersonalEffects";
import Hero from "../components/hero/Hero";
import ShowYourWork from "../components/show-your-work/ShowYourWork";
import VouchedFor from "../components/vouched-for/VouchedFor";
import WriteMe from "../components/contact/WriteMe";
import LaunchKitPopup from "../components/popup/LaunchKitPopup";
import { usePersona } from "../lib/personaContext";


function Home() {
  const homeRef = useRef(null);
  useSectionReveal(homeRef);
  // The reading-mode toggle lives in the header; the page follows it.
  const { persona } = usePersona();
  return (
    <main ref={homeRef} className="section home-journal">
      <div
        className="container stack"
        style={{
          alignItems: "flex-start",
          gap: "2rem",
        }}
      >
        <div className="home-journal__opening">
          <Hero persona={persona} />
        </div>
        <ShowYourWork />
        <VouchedFor />
      <PersonalEffects>
      </PersonalEffects>
      <ObservationsNotebook />
      <WriteMe />
      </div>
      {/* Someone hiring never sees the LaunchKit popup. */}
      <LaunchKitPopup enabled={persona === "building"} />
    </main>
  );
}

export default Home;
