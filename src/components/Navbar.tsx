import { useState } from "react";
import logo from "@/assets/tarie-logo.png";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { label: "About", href: "#about" },
    { label: "For Citizens", href: "#citizens" },
    { label: "For Officials", href: "#officials" },
    { label: "App Features", href: "#features" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container mx-auto flex items-center justify-between h-16 px-4 md:px-8">
        <a href="#" className="flex items-center gap-2">
          <img src={logo} alt="Tarie" className="h-8" />
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-medium text-foreground/70 hover:text-primary transition-colors">
              {l.label}
            </a>
          ))}
          <a href="#waitlist" className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-2 text-sm font-bold text-primary-foreground hover:bg-forest-dark transition-colors">
            Join Waitlist
          </a>
        </div>

        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden p-2 text-foreground" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-background border-b border-border px-4 pb-4">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block py-3 text-sm font-medium text-foreground/70 hover:text-primary border-b border-border/50">
              {l.label}
            </a>
          ))}
          <a href="#waitlist" onClick={() => setOpen(false)} className="mt-3 block text-center rounded-lg bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground">
            Join Waitlist
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
