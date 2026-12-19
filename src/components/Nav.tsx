import { Moon, SoundOff, SoundOn, Sun } from "./Icons";
import { setSound, soundOn } from "./Cursor";
import { useEffect, useState } from "react";

export function Nav() {
  const [dark, setDark] = useState(false);
  const [sound, setSoundState] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setSoundState(soundOn());
  }, []);

  const toggle = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  // No navigation bar: just the two switches, floating in the corner.
  const btn = "grid h-10 w-10 place-items-center rounded-full border border-line bg-paper/80 text-muted shadow-sm backdrop-blur-md transition hover:text-ink active:scale-95";
  return (
    <div className="fixed bottom-5 right-5 z-40 flex gap-2">
      <button onClick={() => (setSound(!sound), setSoundState(!sound))} className={btn} aria-label={sound ? "Turn sound off" : "Turn sound on"} aria-pressed={sound}>
        {sound ? <SoundOn size={18} /> : <SoundOff size={18} />}
      </button>
      <button onClick={toggle} className={btn} aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}>
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
    </div>
  );
}
