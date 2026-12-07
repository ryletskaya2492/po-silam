import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/ibm-plex-mono/100.css";
import "@fontsource/ibm-plex-mono/300.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/400-italic.css";
import "@fontsource/inter/400.css";
import "./styles.css";
import { Hero } from "./sections/Hero";
import { About } from "./sections/About";
import { Benefits } from "./sections/Benefits";
import { Steps } from "./sections/Steps";
import { Stories } from "./sections/Stories";
import { FAQ } from "./sections/FAQ";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { Points } from "./interactions/Points";
import "./mobile.css";

function App() {
  return (
    <Points>
      <main>
        <Hero />
        <About />
        <Benefits />
        <Steps />
        <Stories />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </Points>
  );
}

createRoot(document.getElementById("root")!).render(<StrictMode><App /></StrictMode>);
