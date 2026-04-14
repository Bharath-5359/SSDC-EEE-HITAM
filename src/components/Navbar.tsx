import { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Download, ChevronDown } from "lucide-react";
import logoImg from "@/assets/hitam-logo.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  {
    label: "Courses",
    path: "/courses",
    dropdown: [
      { label: "Arduino and Sensor Interfacing", path: "/courses?tab=arduino" },
      { label: "Industrial Automation with PLC", path: "/courses?tab=plc" },
      { label: "Python Programming", path: "/courses?tab=python" },
    ],
  },
  { label: "Projects", path: "/projects" },
  { label: "Achievements", path: "/achievements" },
  { label: "Research", path: "/research" },
  { label: "Events", path: "/events" },
  { label: "Gallery", path: "/gallery" },
  { label: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-background border-b">
      <div className="container flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <img src={logoImg} alt="HITAM Logo" width={36} height={36} className="h-9 w-9 object-contain" />
          <span className="text-lg font-bold text-foreground">SSDC <span className="text-primary">EEE</span></span>
        </Link>

        <div className="hidden lg:flex items-center gap-0">
          {navLinks.map((link) =>
            link.dropdown ? (
              <div key={link.path} className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className={`relative px-3 py-4 text-sm font-medium transition-colors flex items-center gap-1 ${
                    location.pathname === link.path
                      ? "text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                  <ChevronDown className="h-3 w-3" />
                  {location.pathname === link.path && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary" />
                  )}
                </button>
                {dropdownOpen && (
                  <div className="absolute top-full left-0 bg-background border rounded-sm shadow-sm min-w-[260px] z-50">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={() => setDropdownOpen(false)}
                        className="block px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors border-b last:border-b-0"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-3 py-4 text-sm font-medium transition-colors flex items-center gap-1 ${
                  location.pathname === link.path
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {link.label}
                {location.pathname === link.path && (
                  <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-primary" />
                )}
              </Link>
            )
          )}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="/ssdc_report.pdf"
            download
            className="hidden md:inline-flex items-center gap-1.5 rounded-sm bg-primary px-4 py-2 text-xs font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <Download className="h-3.5 w-3.5" />
            Download Report
          </a>
          <button className="lg:hidden p-2" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t bg-background">
          <div className="container py-2">
            {navLinks.map((link) => (
              <div key={link.path}>
                <Link
                  to={link.path}
                  onClick={() => { if (!link.dropdown) setOpen(false); }}
                  className={`block px-2 py-2.5 text-sm font-medium border-l-2 transition-colors ${
                    location.pathname === link.path
                      ? "text-primary border-primary bg-secondary"
                      : "text-muted-foreground border-transparent hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
                {link.dropdown && link.dropdown.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setOpen(false)}
                    className="block pl-6 py-2 text-xs text-muted-foreground hover:text-foreground border-l-2 border-transparent"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            ))}
            <a
              href="/ssdc_report.pdf"
              download
              className="block px-2 py-2.5 text-sm font-medium text-primary border-l-2 border-transparent"
            >
              Download Report
            </a>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
