import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import { Contact, Credentials } from "./components/Contact";
import { Experience, Robotics, Skills } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Checklist, Process, Services } from "./components/Sell";
import { Game } from "./components/Game";
import { Nav } from "./components/Nav";
import { Work } from "./components/Work";
import { ScrollProgress } from "./components/fx";
import { Cursor } from "./components/Cursor";

export default function App() {
  return (
    <>
      <div className="loader" aria-hidden>
        <div className="loader-title">
          <span className="loader-name">Prabin Bhattarai</span>
          <span className="loader-line" />
        </div>
      </div>
      <Cursor />
      <a href="#work" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">
        Skip to work
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Checklist />
        <Work />
        <Experience />
        <Skills />
        <Services />
        <Process />
        <Robotics />
        <Credentials />
        <Game />
      </main>
      <Contact />
    </>
  );
}
