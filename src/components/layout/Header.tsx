import { SiGithub as GithubIcon } from "@icons-pack/react-simple-icons";
import { LogoLockup } from "@omnidotdev/thornberry/logo-lockup";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState } from "react";

import CanMark from "@/components/brand/CanMark";
import ThemeToggle from "@/components/layout/ThemeToggle";
import app from "@/lib/config/app.config";

const navLinks = [
  { label: "How it works", href: "/#how-it-works" },
  { label: "The wall", href: "/#the-wall" },
  { label: "Output", href: "/#output" },
  { label: "Responsible use", href: "/#responsible-use" },
];

const linkClass =
  "rounded-md px-3 py-2 text-muted-foreground text-sm transition-colors hover:text-foreground";

/**
 * Layout header with anchor nav and a mobile menu.
 */
const Header = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 md:px-6">
        <div className="flex items-center gap-6">
          <Link to="/" aria-label={`${app.name} home`}>
            <LogoLockup
              logo={<CanMark small className="size-7 text-primary" />}
              name={app.name}
            />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </a>
            ))}
            {app.launched && (
              <a href={app.docsUrl} className={linkClass}>
                Docs
              </a>
            )}
          </nav>
        </div>

        <div className="flex items-center gap-1">
          {app.launched && (
            <a
              href={app.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Can Opener on GitHub"
              className="hidden rounded-md p-2 text-muted-foreground transition-colors hover:text-foreground md:inline-flex"
            >
              <GithubIcon className="size-5" />
            </a>
          )}

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="rounded-md p-2 text-muted-foreground hover:text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t px-4 pt-2 pb-4 md:hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={linkClass}
            >
              {link.label}
            </a>
          ))}
          {app.launched && (
            <>
              <a href={app.docsUrl} className={linkClass}>
                Docs
              </a>
              <a
                href={app.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={linkClass}
              >
                GitHub
              </a>
            </>
          )}
        </nav>
      )}
    </header>
  );
};

export default Header;
