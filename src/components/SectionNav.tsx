import { NavLink } from "react-router-dom";

const TABS = [
  { to: "/", label: "Master", end: true },
  { to: "/hook", label: "Hook" },
  { to: "/story", label: "Story" },
  { to: "/offer", label: "Offer" },
  { to: "/emails", label: "Emails" },
] as const;

export function SectionNav() {
  const tabClass = ({ isActive }: { isActive: boolean }) =>
    "topnav__tab" + (isActive ? " topnav__tab--active" : "");
  return (
    <nav className="topnav" aria-label="Funnel surfaces">
      <div className="topnav__inner">
        <span className="topnav__brand">FUNNEL ENGINE · URBAN BANK</span>
        <div className="topnav__tabs">
          {TABS.map((t) => (
            <NavLink key={t.to} to={t.to} end={"end" in t && t.end} className={tabClass}>
              {t.label}
            </NavLink>
          ))}
          <span className="topnav__divider" aria-hidden="true" />
          <NavLink to="/mobile" className={tabClass}>
            Mobile
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
