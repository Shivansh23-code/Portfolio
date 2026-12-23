import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon, Monitor } from "lucide-react";
import { profile } from "../data/content";
import { useTheme } from "../theme/ThemeProvider";

const THEME_OPTIONS = [
  { value: "light", label: "Light", Icon: Sun },
  { value: "dark", label: "Dark", Icon: Moon },
  { value: "system", label: "System", Icon: Monitor },
] as const;

const LINKS = [
  { id: "experience", label: "Experience" },
  { id: "work", label: "Case studies" },
  { id: "projects", label: "Projects" },
  { id: "expertise", label: "Expertise" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { preference, setPreference } = useTheme();
  useEffect(() => {
    const close = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <header className="header">
      <div className="nav-wrap">
        <a href="#top" className="brand" aria-label={`${profile.name}, home`}>
          <span className="brand-mark">ST</span><span>Shivansh Tiwari</span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          {LINKS.map((item) => <a key={item.id} href={`#${item.id}`}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <div className="theme-selector" role="group" aria-label="Color theme">
            {THEME_OPTIONS.map(({ value, label, Icon }) => (
              <button key={value} type="button" className="theme-option" aria-label={`${label} theme`} aria-pressed={preference === value} title={`${label} theme`} onClick={() => setPreference(value)}>
                <Icon size={15} aria-hidden="true" />
              </button>
            ))}
          </div>
          <a className="nav-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          <button type="button" className="menu-toggle" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className={`mobile-menu${open ? " is-open" : ""}`} aria-label="Mobile navigation" hidden={!open}>
        {LINKS.map((item) => <a key={item.id} href={`#${item.id}`} onClick={() => setOpen(false)}>{item.label}</a>)}
        <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
        <div className="mobile-theme">
          <span>Appearance</span>
          <div className="theme-selector" role="group" aria-label="Color theme">
            {THEME_OPTIONS.map(({ value, label, Icon }) => (
              <button key={value} type="button" className="theme-option" aria-label={`${label} theme`} aria-pressed={preference === value} onClick={() => setPreference(value)}>
                <Icon size={16} aria-hidden="true" /><span>{label}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
